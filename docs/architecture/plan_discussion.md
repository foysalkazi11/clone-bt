# Shop Handoff — Architect Review & Resolutions

---

## RESOLVED — No User Input Required

### #1 BigTopaCheckout: rename vs. new directory
**Resolution:** New directory `partials/organism/BigTopaCheckout/`. EventCheckout untouched. Clarifying note added to original doc.

### #2 createOrder — Next.js route vs. AppSync GraphQL
**Resolution:** Next.js route permanently. Rationale: `useEventCheckout.ts` already uses hybrid pattern by design (REST for Stripe, AppSync for confirmation) because AppSync Lambda cold starts are incompatible with synchronous checkout UX. The agent recommendation to keep the REST route is correct and permanent.

**Order creation pattern:**
- Pre-create pending order IN the REST route (returns `orderId` + `clientSecret` together)
- Webhook updates status to `confirmed` / `failed`

### #3 Order creation timing — pre-create wins
Pre-create (pending → confirmed). Webhook says `updateOrderStatus`, not `createOrder`. Order state machine added to handoff.

### #4 ShopWidget vs. Space Shop route — reconciled
ShopWidget (`partials/organism/ShopWidget/`) = reusable product grid. Space shop route uses it. Event landing page tab uses it. One sentence links both in handoff.

### #5 CartProvider — critical gap
`context/Cart.context.tsx` added to Phase 1. `<CartProvider>` in space shop layout. BigTopaCheckout + ProductCard both consume `useCart()` from context. Cart resets on reload (MVP).

### #6 Section gating — 3 states
`getFeatureAccess(key: FeatureKey): 'show' | 'lock' | 'hide'` added to `FitContextValue`. MVP returns `'show'` for all. Phase 2 reads from subscription `section_gating`. `shopEnabled` stays as convenience: `getFeatureAccess(MOD_SHOP) === 'show'`.

### #7 Product image upload — existing pattern
`utils/image/uploadImageByPath(file, 'products/[tenantId]')`. Returns `file_url` stored in `Product.images[]`. Same infrastructure, new folder path.

### #8 Stream pin mechanism — no separate mutation needed
RSVP pin pattern: `RSVPForm.pinned: boolean` field. `EventCenterPanel` queries active forms, filters `f.pinned`, renders `<RSVPCard>`. No separate mutation.

Shop follows same pattern: `ShopCampaign.isPublished: true` IS the pin. Stream queries published campaigns, renders `<ShopCampaignCard>`. `UPDATE_CAMPAIGN` sets `isPublished`.

Two stream surfaces:
1. **Pinned card** — persistent above feed while `isPublished: true`
2. **Rich link in chat** — inline preview when campaign URL pasted in message

### #10 Inventory decrement — webhook only
Decremented in `payment_intent.succeeded` webhook. `ProductCard` shows "Out of Stock" when `variant.isAvailable === false`. Explicit `// BACKEND NEEDED:` comment in webhook step.

### Q3 — Tenant storefront context
**Agreed.** Minimal `TenantFitProvider` in `app/[tenant]/shop/layout.tsx` reads from `useTenant()` (available from parent `[tenant]` layout). `spaceType` is `null` at hub storefront level — FitProvider handles this gracefully.

### Suggestion D — Order state machine (added to handoff)
```
Order status:    pending → confirmed → failed | refunded
Fulfillment:     unfulfilled → partial → fulfilled
```

### Suggestion E — Order notification via stream post
Stream post (not email) for MVP order notification. Uses ShopCampaignCard infrastructure already being built. Email is Phase 2.

### Suggestion F + usePrintify.ts
Notes and table entries updated.

---

## Q2 — Unified useCheckout vs. Two Sibling Hooks

### What's shared between ticket and product checkout
Looking at `useEventCheckout.ts`, the shared pieces are:
- Stripe Connect account resolution (`getConnectedAccountId` — non-trivial, handles public page URL fallback)
- `GET_TENANT` query for connected account ID
- `loading` / `error` / `clearError` state
- REST fetch call structure to `/api/stripe/create-payment-intent`

### What's different
| | useEventCheckout | useShopCheckout |
|---|---|---|
| REST body | `type, amount, ticketTierId, attendees[]` | `items[], shippingAddress` |
| Confirmation mutation | `confirmEventAccessGlobal` → `ticketCode` | `confirmOrderGlobal` → `orderId + fulfillment` |
| Return type | `AccessResult { granted, ticketCode }` | `OrderResult { orderId, status }` |
| Pre-create order | No (ticket access is confirmed via webhook) | Yes — pending order created in REST route |

### Risks of merging NOW
- **Regression risk** — `useEventCheckout` is tested and live in production. Merging requires touching it.
- **Type complexity** — input type becomes `TicketInput | ProductInput`, return type becomes `AccessResult | OrderResult`. TypeScript handles this with overloads but adds cognitive overhead.
- **Different confirmation logic** — tickets confirm ACCESS (unlock a room), products confirm an ORDER (trigger fulfillment). Forcing them into one function means `confirmCheckout(type)` with branching — fragile.

### Benefits of merging NOW
- One place for Stripe Connect resolution logic
- Mixed cart (Phase 2) becomes natural — single PaymentIntent for ticket + product
- One loading/error state for unified BigTopaCheckout modal

### Benefits of merging LATER (Phase 2, at mixed cart)
- Mixed cart forces the merge anyway — no choice at that point
- By then, `confirmOrderGlobal` mutation is tested and stable
- The merge cost is low if shared logic is pre-extracted into a utility

### Recommendation: Two sibling hooks now + clean merge path

**Phase 1 MVP:**
1. Extract the Stripe Connect resolution into `utils/stripe/resolveConnectedAccount.ts` (shared utility, not a hook) — this is the non-trivial piece worth not duplicating
2. Create `hooks/api/useShopCheckout.ts` using that utility
3. `useEventCheckout.ts` stays exactly as-is

**Phase 2 (mixed cart):**
4. Create `hooks/api/useCheckout.ts` with discriminated union input
5. Both existing hooks become thin wrappers or are deprecated

**Decision needed:** Confirm this phased approach, or do you want the merge now?

---

## Q5 — Campaign URL + Attribution Model

### What you described
Campaigns can be:
- **Created** at any level (hub, space) with source context metadata
- **Deployed** to multiple channels (stream, email, landing page, room, meetup)
- Each deployment tracks **related transactions** (which orders came from which channel)

This is an **attribution model** — knowing which channel (email blast, landing page, meetup stream) drove each order.

### Proposed data model additions to ShopCampaign

```typescript
type CampaignContextLevel = 'hub' | 'space' | 'room' | 'meetup';
type CampaignDeploymentChannel = 'stream' | 'email' | 'landing_page' | 'room' | 'meetup' | 'external';

interface CampaignSourceContext {
  level: CampaignContextLevel;
  contextId: string;      // spaceId | roomId | meetupId
  contextLabel?: string;  // "Family Reunion Space"
}

interface CampaignDeployment {
  _id: string;
  channel: CampaignDeploymentChannel;
  channelId?: string;      // emailId, landingPageId, roomId, meetupId
  channelLabel?: string;   // "Welcome Email", "Hub Stream"
  deployedAt: string;
  // Phase 2+ (Marketing module required):
  orderCount?: number;     // attributed orders from this deployment
  revenue?: number;        // attributed revenue (cents)
}

// Updated ShopCampaign:
export interface ShopCampaign {
  _id: string;
  tenantId: string;
  spaceId: string | null;           // null = hub-wide
  sourceContext?: CampaignSourceContext; // where it was created
  deployments?: CampaignDeployment[];   // where it has been deployed
  // ... rest unchanged
}
```

### URL structure
- **Canonical URL:** `/[tenant]/shop/campaign/[id]` — tenant-scoped, works everywhere
- **Attribution tracking:** `/[tenant]/shop/campaign/[id]?ref=[deploymentId]` — `ref` param stored in PaymentIntent metadata, enables order → deployment attribution
- When someone buys from an email deployment vs a meetup stream, the `ref` param tells you which channel drove the sale

### MVP vs Phase 2
| | MVP | Phase 2+ |
|---|---|---|
| `sourceContext` | Store on create | Already done |
| `deployments[]` | Record channel + `deployedAt` | Add `orderCount` + `revenue` attribution |
| `?ref=` param | Pass to PaymentIntent metadata | Full attribution dashboard in hub Orders tab |
| Channel integrations | Stream pin only | Email, landing page via Marketing module |

### No decision needed — URL confirmed
`/[tenant]/shop/campaign/[id]` with optional `?ref=[deploymentId]`. Will add `sourceContext` + `deployments[]` to the `ShopCampaign` type in the handoff.

---

## ALL DECISIONS RESOLVED ✓

### Q2 Final — Two sibling hooks confirmed

**Post-checkout upsell flow (Phase 2):**
After ticket registration completes (`OrderConfirmation` step in BigTopaCheckout), show related shop products from the current space — "While you're here, grab a t-shirt." User adds items, CartProvider pre-populates, and a fresh `useShopCheckout` transaction starts. Sequential transactions, not a mixed PaymentIntent. This validates the two-sibling approach: each hook owns its own payment lifecycle cleanly.

Architecture:
```
useEventCheckout → ticket confirmed → BigTopaCheckout shows upsell step
                                         ↓ user adds items
                                      CartProvider (already built)
                                         ↓ "Complete Purchase"
                                      useShopCheckout → fresh transaction
```

Mixed cart (one PaymentIntent for ticket + product simultaneously) remains Phase 3+.

Implementation note: BigTopaCheckout `OrderConfirmation` step needs an optional `relatedProducts` prop. When provided, renders a "You might also want..." section below the confirmation. Clicking "Add to Cart" triggers CartProvider and cycles back to CartSummary step.

