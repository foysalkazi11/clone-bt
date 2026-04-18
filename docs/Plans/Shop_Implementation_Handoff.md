# BigTopa — Shop Extension: Implementation Handoff
**Date:** 2026-04-02
**Branch:** `feature/shop-extension`
**Author:** Architecture session with product owner
**Prerequisite reading:** `CLAUDE.md`, `docs/Shop_Extension_Handoff.md` (product DNA + data model)

---

## 0. Read This First

The original handoff doc (`docs/Shop_Extension_Handoff.md`) covers product DNA, data models, and GraphQL schema. This document is the **implementation handoff** — what to build, in what order, with exact file paths and patterns to follow. Read the original doc first for the WHY. This doc is the HOW.

---

## 1. Architecture — Corrected From Design Session

The original handoff assumed shop lived only on the event landing page. The corrected architecture:

---

### Fit Architecture — Full Model

Fit has three components. Priority order:

```
Fit Architecture
  ├── Core and Extension Modules  ← CRITICAL — subscription entitlements
  │     ├── Core (true baseline, always available): Spaces, Streams,
  │     │                            Participants, Access & Security
  │     │   (Meetups, Marketing, Monetization are modules — NOT guaranteed core)
  │     └── Extensions (subscription-gated): Ticketing, Shop, Blog, Podcast,
  │                           Gamification, Booking, Course, Social, Voting, ...
  ├── Business Rules and Workflows
  └── Nomenclature               ← SMALL — label overrides per tenant
```

**All features are registered — nothing is hard-coded as "always available."** The Feature Registry is the single source of truth. Every module and capability is a database record. Plans reference features via `plan_features`. A chat-only tenant's plan simply doesn't include `mod_meetups`, `mod_marketing`, or `mod_monetization` — these are NOT guaranteed core. The true always-on baseline is only: Spaces, Streams, Participants, Access & Security.

**Module hierarchy in the registry:**
```
module     → top-level product area (controls nav + route access)
  feature  → specific capability within a module
    capability → fine-grained sub-feature
```
Access cascade: if `mod_shop` is NOT in the plan, all child features are automatically blocked. No need to gate each child individually.

**Extension Modules** are subscription-gated. Shop key hierarchy:
```
mod_shop                   [module, boolean]       → is shop available for this tenant
├── shop_products_quota    [feature, metered/quota] → max ACTIVE products in hub catalog
│                                                     quota = MongoDB count(products,
│                                                       tenantId=X AND status='active')
│                                                     hub-level count — not per-space
├── shop_campaigns_quota   [feature, metered/quota] → max campaigns
├── shop_pod_enabled       [capability, boolean]   → Printify/POD products
└── shop_digital_enabled   [capability, boolean]   → digital download products
```

**Marketing module child features** (relevant to shop campaign publishing):
```
mod_marketing              [module, boolean]
├── marketing_email        [feature, boolean]   → email announcements (lowest tier)
├── marketing_forms        [feature, boolean]   → form builder
├── marketing_landing_pages [feature, boolean]  → Doerfy landing page builder
└── marketing_campaigns    [feature, boolean]   → full CampaignManager (highest tier)
```

**Shop → Marketing integration point:** `ShopCampaign.isPublished = true` unlocks distribution via Marketing module:
- `marketing_email` → campaign sent as email blast
- `marketing_landing_pages` → campaign embedded in landing page
- `marketing_campaigns` → campaign flows into full CampaignManager
- **MVP:** publish button pins to stream only. Email/landing page distribution is Phase 2 (requires Marketing module).

**Database integration (Phase 2):** BigTopa gets its own MongoDB collections mirroring the Doerfy plan schema: `features`, `plans`, `plan_features`, `subscriptions`, `subscription_overrides`, `feature_usage`. The `EntitlementService` is adapted to query MongoDB instead of Prisma — only `getQuotaCount` and `featureKeys.ts` require BigTopa-specific values.

**Two Plan Layers — important for shop:**

| Layer | Subscriber | Controls |
|-------|-----------|---------|
| **BigTopa SaaS Plan** | Tenant subscribes to BigTopa | Which modules tenant's platform has (`mod_shop`, `mod_meetups`, etc.) |
| **Tenant Connect Plan** | Member subscribes to a tenant | What that member can access/buy within the tenant's space |

BigTopa SaaS plan = gates whether shop EXISTS for the tenant at all.  
Tenant Connect plan = gates which products/campaigns a member can SEE or PURCHASE within that shop.  
Phase 2+: tenant creates their own Connect plans with shop product visibility tiers.

**Section Gating — design in from day 1:**
Features can have three behaviors, not just on/off:
- `"show"` — accessible, render normally
- `"lock"` — inaccessible on this plan, show feature with upgrade prompt (upsell)
- `"hide"` — inaccessible, do not render at all

This matters for shop UI: a tenant on a plan without `mod_shop` should see `"lock"` (upgrade prompt), not just `"hide"`, if BigTopa wants to surface upsell opportunities. Plan defines which behavior applies per feature.

**Metering enforcement** — schema properties exist in FitContext (`limits`), no enforcement built in BigTopa frontend for MVP. The Doerfy Feature Registry (with `EntitlementService`, `checkAccess`, `trackUsage`) is the enforcement engine. BigTopa will adopt it wholesale when the Doerfy integration happens — only `getQuotaCount` and `featureKeys.ts` need BigTopa-specific values.

**Nomenclature** is a small label layer — tenant overrides domain defaults (e.g., "students"→"cadets"). MVP: default labels only, no admin UI.

**Markets** (Tenant Domain templates):
- Creator — Creator/Influencer, Culinary, Fitness, Wellness, Gaming, Family, Membership, Developer, Marketplace, Fan, Event
- Membership — same domain list but different Extension bundles
- Market determines which Extensions are available and what default Nomenclature is used

---

### Shop Surfaces

```
Hub Level
  └── /[tenant]/shop                     → Public storefront (optional, togglable)
  └── settings/(hub)/shop/               → Catalog admin (products, collections, orders)

Space Level (Event, Community, Provider, Work)
  └── Left panel nav item "Shop"         → Opens right panel
  └── Right panel
        Admin: campaigns list + manage
        User:  active products grid only (no campaign labels)
  └── Expanded view                      → Covers center panel (same pattern as Shelves)
  └── Stream integration
        • Pinned product/collection card → Like RSVP card pinned to stream
        • Rich link in chat              → Inline product preview with Add to Cart
  └── Event landing page tab            → Swag Shop tab (stub already exists)
```

### Space Feature Lifecycle
```
Space Setup   → Admin enables "Shop" feature → Space saved with shopEnabled: true
Facilitator   → Activates shop when ready (makes it visible to members)
Members       → See "Shop" in left panel nav, browse and purchase
```

### Three-Panel Layout Pattern (mirrors Shelves)
```
Left panel:   "Shop" label in nav list (same style as Photo Gallery / Gift Registry)
Right panel:  Admin → collections they've built for this space
              User  → active products only
Expanded:     Covers center panel (triggered by expand button, same as shelves)
```

### Collections — Promotions/Campaign Tool
Collections are **not just grouping** — they are marketing/promotion campaigns:
- Admin adds products to the space shop (base catalog for that space)
- Admin creates campaigns = named promotional offers from those products
  - Apply discount group-wide or per individual product within
  - Set visibility window (start date / end date — e.g., "5 day offer")
  - Publish: pin to stream, rich link in chat, future: email campaign via Doerfy CampaignManager
- Example: facilitator adds 25 products (20 active), builds 5 campaigns from varying combos, each with its own visibility window and discounts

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
  // Phase 2+ (requires Marketing module):
  orderCount?: number;     // attributed orders from this deployment
  revenue?: number;        // attributed revenue (cents)
}

export interface ShopCampaign {
  _id: string;
  tenantId: string;
  spaceId: string | null;             // null = hub-wide / tenant-wide campaign
  sourceContext?: CampaignSourceContext; // where campaign was created
  deployments?: CampaignDeployment[];    // MVP: record channel+deployedAt only
  name: string;
  description?: string;
  productIds: string[];
  discounts: CampaignDiscount[];      // per-product or group-level
  startDate?: string;                 // ISO — undefined = always visible
  endDate?: string;                   // ISO — undefined = always visible
  isActive: boolean;
  isPublished: boolean;               // true = pinnable to stream / shareable as rich link
  createdAt: string;
  updatedAt: string;
}

// Campaign URL: /[tenant]/shop/campaign/[id]  (tenant-scoped, works in all contexts)
// Attribution:  /[tenant]/shop/campaign/[id]?ref=[deploymentId]
//   ?ref stored in PaymentIntent metadata → enables order→deployment attribution in Orders tab

export interface CampaignDiscount {
  scope: 'group' | 'product';
  productId?: string;            // required when scope = 'product'
  type: 'percent' | 'fixed';
  value: number;                 // percent: 0-100, fixed: cents
}
```

### FitProvider Placement
- `FitProvider` lives at the **Space layout level** — `app/[tenant]/[space]/layout.tsx`
- Space is provisioned at Hub level. After creation, the Space and ALL children (Room, Meetup, Breakout) are managed from the Space. So Fit context must be available across all of them.
- This naturally cascades: Space → Room → Meetup → Breakout all inherit the same FitContext
- Check `app/[tenant]/[space]/layout.tsx` for existing providers before adding — may need to find the correct layout file for this level
- Rooms do NOT have their own shop toggles — shop is enabled at the Space level
- Tenant storefront (Phase 5) adds its own minimal FitProvider since it has no room context

### Checkout Flow (MVP)
- Ticket registration and shop purchase are **separate flows**
- Ticket: existing form → Stripe payment (unchanged for MVP)
- Shop: Add to Cart from any surface → BigTopaCheckout modal → attendee info + shipping + payment
- Mixed cart (ticket + product in one checkout) is **Phase 2**

### Stripe Webhook — Frontend Owns It
- `app/api/webhooks/stripe/route.ts` is owned by the frontend and is fully stubbed (TODOs)
- **Agent implements** `payment_intent.succeeded` and `payment_intent.payment_failed` handlers
- Order is **pre-created as `pending`** in the REST route — webhook only calls `updateOrderStatus`, never `createOrder`
- Tenant notification on new order = **stream post** (not email) — uses same mutation as shop stream pins
- See Step 11 for the complete implementation spec with all `// BACKEND NEEDED:` comments

---

## 2. What Already Exists — Verified in Codebase

### ✅ Exists
| Item | File |
|------|------|
| Stripe Connect (tenant payment infra) | `hooks/api/useStripeConnect.ts` |
| EventCheckout component | `partials/organism/EventCheckout/` |
| useEventCheckout hook | `hooks/api/useEventCheckout.ts` |
| create-payment-intent route (server-side price validation + Connect) | `app/api/stripe/create-payment-intent/route.ts` |
| Stripe webhook handler (exists, fully stubbed) | `app/api/webhooks/stripe/route.ts` |
| Swag Shop tab stub (alert() on Add to Cart) | `partials/pages/event-landing/partials/EventShop.tsx` |
| ShopItem type | `data/events/types.ts` |
| shopItems in EventData + mapper | `utils/events/mapSpaceEvent.ts` |
| Hub settings nav pattern | `app/[tenant]/[space]/[room]/settings/(hub)/` |
| Shelves (3-panel pattern to mirror) | `app/[tenant]/[space]/[room]/shelves/` |
| RSVP card (stream pin pattern) | `partials/pages/event-interior/RSVPCard.tsx` |
| RSVP detail panel (right panel expand pattern) | `partials/pages/event-interior/RSVPDetailPanel.tsx` |

### ❌ Missing — Must Build
| Item | Blocks |
|------|--------|
| `constants/featureKeys.ts` | FitContext, all gating |
| `context/Fit.context.tsx` | **BLOCKING** — all shop UI |
| `types/order.types.ts` | Checkout, webhook |
| `types/product.types.ts` | All product UI |
| `utils/stripe/resolveConnectedAccount.ts` | Both checkout hooks |
| `context/Cart.context.tsx` + `hooks/api/useCart.ts` | All shop UI |
| `hooks/api/useShopCheckout.ts` | Checkout (sibling to useEventCheckout — do NOT modify that file) |
| `hooks/api/useShop.ts` | Hub admin, space shop |
| `hooks/api/useOrders.ts` | Order management |
| `graphql/shop.graphql.ts` | All hooks |
| Hub shop settings route | Product management |
| Space shop (left/right panel) | Space surface |
| BigTopaCheckout | Purchase flow |

---

## 3. Build Order

Build sequentially — each phase unblocks the next.

---

### Phase 1 — Foundation (no UI yet)

**Step 1: `types/order.types.ts`**
Use exact interfaces from `docs/Shop_Extension_Handoff.md` section 3A. No deviation.

**Step 2: `types/product.types.ts`**
```typescript
export type ProductFulfillmentType = 'self' | 'printify' | 'digital';
export type ProductStatus = 'draft' | 'active' | 'archived';

export interface ProductVariant {
  id: string;
  label: string;             // "Large / Black"
  sku?: string;
  price: number;             // cents
  inventory?: number;        // undefined = unlimited (POD or digital)
  printifyVariantId?: number;
  isAvailable: boolean;
}

export interface Product {
  _id: string;
  tenantId: string;
  name: string;
  description?: string;
  images: string[];
  basePrice: number;         // cents
  fulfillmentType: ProductFulfillmentType;
  status: ProductStatus;
  variants: ProductVariant[];
  category?: string;
  tags?: string[];
  totalInventory?: number;   // physical only
  printifyProductId?: string;
  printifyShopId?: string;
  assignedSpaces: string[];
  createdAt: string;
  updatedAt: string;
}

export interface CampaignDiscount {
  scope: 'group' | 'product';
  productId?: string;        // required when scope = 'product'
  type: 'percent' | 'fixed';
  value: number;             // percent: 0-100, fixed: cents
}

export type CampaignContextLevel = 'hub' | 'space' | 'room' | 'meetup';
export type CampaignDeploymentChannel = 'stream' | 'email' | 'landing_page' | 'room' | 'meetup' | 'external';

export interface CampaignSourceContext {
  level: CampaignContextLevel;
  contextId: string;      // spaceId | roomId | meetupId
  contextLabel?: string;  // "Family Reunion Space"
}

export interface CampaignDeployment {
  _id: string;
  channel: CampaignDeploymentChannel;
  channelId?: string;      // emailId, landingPageId, roomId, meetupId
  channelLabel?: string;   // "Welcome Email", "Hub Stream"
  deployedAt: string;
  // Phase 2+ (requires Marketing module):
  orderCount?: number;     // attributed orders from this deployment
  revenue?: number;        // attributed revenue (cents)
}

export interface ShopCampaign {
  _id: string;
  tenantId: string;
  spaceId: string | null;                // null = hub-wide campaign (all spaces)
  sourceContext?: CampaignSourceContext; // where campaign was created
  deployments?: CampaignDeployment[];   // channels deployed to; MVP: record channel+deployedAt
  name: string;
  description?: string;
  productIds: string[];
  discounts: CampaignDiscount[];
  startDate?: string;        // ISO — undefined = always visible
  endDate?: string;          // ISO — undefined = always visible
  isActive: boolean;
  isPublished: boolean;      // true = can be pinned to stream / shared as rich link
  // Campaign URL: /[tenant]/shop/campaign/[id]
  // Attribution:  /[tenant]/shop/campaign/[id]?ref=[deploymentId]
  createdAt: string;
  updatedAt: string;
}
```

**Step 3a: `constants/featureKeys.ts`** — BigTopa feature key constants

Create now so all shop gating uses typed constants, not string literals. This is also the adapter surface when Doerfy's EntitlementService is integrated — only this file and `getQuotaCount` change.

```typescript
export const FEATURE_KEYS = {
  // Shop module
  MOD_SHOP:               'mod_shop',
  SHOP_PRODUCTS_QUOTA:    'shop_products_quota',
  SHOP_CAMPAIGNS_QUOTA:   'shop_campaigns_quota',
  SHOP_POD_ENABLED:       'shop_pod_enabled',
  SHOP_DIGITAL_ENABLED:   'shop_digital_enabled',

  // Other modules (add as features are built)
  MOD_MEETUPS:            'mod_meetups',
  MOD_MARKETING:          'mod_marketing',
  MOD_MONETIZATION:       'mod_monetization',
  MOD_TICKETING:          'mod_ticketing',
} as const;

export type FeatureKey = (typeof FEATURE_KEYS)[keyof typeof FEATURE_KEYS];
```

**Step 3b: `context/Fit.context.tsx`** — BLOCKING ALL SHOP UI

Place `<FitProvider>` at the Space layout level (`app/[tenant]/[space]/layout.tsx`), not inside the room layout. Check what providers already exist there first.

**Phase 2 migration path:** The MVP FitContext stubs all entitlements as hardcoded `true`. When Doerfy's EntitlementService is integrated, replace the hardcoded values with `useFeature(FEATURE_KEYS.MOD_SHOP)` calls from an `EntitlementContext`. The component API (`useFitContext().shopEnabled`) stays identical — zero component changes needed at migration time.

```typescript
'use client';
import React, { createContext, useContext } from 'react';
import { useSpace } from 'context/Space.context';
import { useUserRoleAccess } from 'context/UserRoleAccess.context';

// Tenant domain market — determines which Extension Modules are available
type Market = 'creator' | 'membership' | 'enterprise';

// Nomenclature labels — tenant-customizable, defaulted from market template
interface FitLabels {
  member: string;   // e.g., 'Member' | 'Student' | 'Cadet' | 'Fan'
  admin: string;    // e.g., 'Admin' | 'Teacher' | 'Coach'
  space: string;    // e.g., 'Space' | 'Class' | 'Community'
}

// Metering schema properties — stored, not enforced in MVP
// Enforcement delegated to Doerfy Feature Registry integration (Phase 2+)
interface FitLimits {
  maxProducts?: number;    // undefined = unlimited
  maxCampaigns?: number;
  digitalEnabled: boolean; // digital product type allowed
  podEnabled: boolean;     // print-on-demand (Printify) allowed
}

interface FitContextValue {
  // Identity
  spaceType: 'work' | 'community' | 'provider' | 'event' | null; // null at hub/tenant level
  market: Market;          // MVP: derive from space/tenant; Phase 2: from subscription record
  userRole: string;
  subscriptionTier: 'tier1' | 'tier2' | 'tier3'; // MVP: hardcoded tier3

  // Extension Module availability — convenience booleans (derived from getFeatureAccess)
  shopEnabled: boolean;        // true when getFeatureAccess(MOD_SHOP) === 'show'
  marketingEnabled: boolean;
  monetizationEnabled: boolean;
  ticketingEnabled: boolean;

  // Section gating — 3-state access check (replaces boolean gating in components)
  // MVP: always returns 'show'. Phase 2: reads from subscription section_gating JSON.
  // Components MUST use this, not shopEnabled directly, for nav items and tab rendering.
  getFeatureAccess: (key: FeatureKey) => 'show' | 'lock' | 'hide';

  // Nomenclature — label overrides per tenant (small, stub for MVP)
  labels: FitLabels;

  // Metering — schema properties only, no enforcement in MVP
  limits: FitLimits;

  // Meetup solutions
  availableMeetups: {
    broadCast: boolean;
    meet: boolean;
    meetings: boolean;
    webinars: boolean;
  };
}

const DEFAULT_LABELS: FitLabels = {
  member: 'Member',
  admin: 'Admin',
  space: 'Space',
};

const DEFAULT_LIMITS: FitLimits = {
  maxProducts: undefined,
  maxCampaigns: undefined,
  digitalEnabled: false,
  podEnabled: false,
};

const FitContext = createContext<FitContextValue | null>(null);

export const FitProvider = ({ children }: React.PropsWithChildren): React.ReactElement => {
  const { space } = useSpace();
  const { userRole } = useUserRoleAccess();

  const value: FitContextValue = {
    spaceType: (space?.spaceType as FitContextValue['spaceType']) ?? 'work',
    market: 'membership', // MVP: hardcoded. Phase 2: from tenant subscription record
    userRole: userRole ?? '',
    subscriptionTier: 'tier3', // MVP: hardcoded. Phase 2: real tier check

    // Section gating — MVP: always 'show'. Phase 2: read from subscription section_gating
    getFeatureAccess: (_key: FeatureKey) => 'show' as const,

    // Extension Modules — derived from getFeatureAccess for convenience
    shopEnabled: true,        // Phase 2: getFeatureAccess(MOD_SHOP) === 'show'
    marketingEnabled: true,
    monetizationEnabled: true,
    ticketingEnabled: true,

    // Nomenclature — MVP: defaults. Phase 2: read from tenant settings
    labels: DEFAULT_LABELS,

    // Metering — MVP: no limits enforced. Phase 2: read from subscription record
    limits: DEFAULT_LIMITS,

    availableMeetups: {
      broadCast: space?.meetupSolutions?.broadCast ?? false,
      meet: space?.meetupSolutions?.meet ?? false,
      meetings: space?.meetupSolutions?.meetings ?? false,
      webinars: space?.meetupSolutions?.webinars ?? false,
    },
  };

  return <FitContext.Provider value={value}>{children}</FitContext.Provider>;
};

export const useFitContext = (): FitContextValue => {
  const ctx = useContext(FitContext);
  if (!ctx) throw new Error('useFitContext must be used within a FitProvider');
  return ctx;
};

export default FitProvider;
```

Add `<FitProvider>` in `app/[tenant]/[space]/layout.tsx`. Read that file first — check what providers exist at that level and where to inject FitProvider in the chain.

**Step 4: `graphql/shop.graphql.ts`**
Use operations from `docs/Shop_Extension_Handoff.md` sections 4B and 6B. Add collection operations:
- `GET_HUB_PRODUCTS`, `GET_SPACE_PRODUCTS`
- `CREATE_PRODUCT`, `UPDATE_PRODUCT`, `ARCHIVE_PRODUCT`, `ASSIGN_PRODUCT_TO_SPACES`
- `GET_SPACE_CAMPAIGNS`, `GET_HUB_CAMPAIGNS`, `CREATE_CAMPAIGN`, `UPDATE_CAMPAIGN`, `DELETE_CAMPAIGN`, `PUBLISH_CAMPAIGN`
- `CREATE_ORDER` (pre-create pending — called from REST route Step 10, not from frontend directly)
- `UPDATE_ORDER_STATUS` (called from Stripe webhook Step 11 to set confirmed/failed/refunded)
- `CONFIRM_ORDER_GLOBAL` (called from `useShopCheckout` Step 6 after payment — returns orderId + fulfillment status)
- `GET_HUB_ORDERS`, `GET_ORDER_DETAIL`
- Printify: `CONNECT_PRINTIFY`, `GET_PRINTIFY_SHOPS`, `GET_PRINTIFY_CATALOG`, `IMPORT_PRINTIFY_PRODUCTS`

**Step 5a: `utils/stripe/resolveConnectedAccount.ts`** — shared Stripe utility

Extract from `useEventCheckout.ts` so both checkout hooks share the same logic without duplication:
```typescript
// Reads stripeAccountId from tenant record.
// Handles both authenticated pages (real tenantId) and public event pages
// (URL segment is space slug — server resolves via AppSync, this returns undefined gracefully).
export async function resolveConnectedAccount(tenantIdHint: string): Promise<string | undefined>
```

**Step 5b: `context/Cart.context.tsx`** — REQUIRED before any shop UI

Cart state must be shared between ProductCard (Add to Cart) and BigTopaCheckout (reads cart). A hook alone gives isolated state per component — useless for a cart.

```typescript
// context/Cart.context.tsx
// Wraps useReducer cart state, exposes useCart()
// Place <CartProvider> in the space shop layout (and event landing page)
// Cart resets on page reload — intentional for MVP

interface CartItem {
  productId: string;
  variantId: string;
  name: string;
  variantLabel: string;
  price: number;           // cents, validated server-side on checkout
  fulfillmentType: ProductFulfillmentType;
  quantity: number;
  image?: string;
}

interface CartState {
  items: CartItem[];
  // Derived — never stored as state:
  //   total: items.reduce((sum, i) => sum + i.price * i.quantity, 0)
  //   requiresShipping: items.some(i => i.fulfillmentType === 'self' || 'printify')
  //   itemCount: items.reduce((sum, i) => sum + i.quantity, 0)
}
```

**Step 5c: `hooks/api/useCart.ts`** — context consumer (not standalone)
```typescript
// Thin wrapper: calls useContext(CartContext)
// Exposes: items, addItem, removeItem, updateQuantity, clearCart, total, requiresShipping, itemCount
// Use useReducer inside CartProvider, not multiple useState
// See docs/Shop_Extension_Handoff.md section 7 for full CartState interface
```

**Step 6: `hooks/api/useShopCheckout.ts`** — sibling to useEventCheckout, NOT a replacement

```typescript
// useEventCheckout.ts handles tickets + donations — DO NOT MODIFY
// useShopCheckout.ts handles product purchases — new file
// Both call utils/stripe/resolveConnectedAccount (Step 5a)
// Both call /api/stripe/create-payment-intent (same REST route, different body)
// Confirmation: useShopCheckout calls confirmOrderGlobal (not confirmEventAccessGlobal)
//
// Phase 2 (post-checkout upsell): OrderConfirmation step accepts optional relatedProducts[]
// from GET_SPACE_PRODUCTS — rendered as "While you're here..." section below confirmation.
// User can add items → CartProvider pre-populates → fresh useShopCheckout transaction starts.
// This is sequential transactions, NOT a mixed PaymentIntent.
//
// Phase 3 (mixed cart): Merge both hooks into useCheckout.ts with discriminated union input.
```

**Step 7: `hooks/api/useShop.ts`**
Wraps product + campaign operations from `graphql/shop.graphql.ts`.

**Step 8: `hooks/api/useOrders.ts`**
Wraps `GET_HUB_ORDERS`, `GET_ORDER_DETAIL`.

---

### Phase 2 — Checkout Extension

**Step 9: BigTopaCheckout**

New directory — do NOT modify `EventCheckout` in place. Create, then migrate callers.

```
partials/organism/BigTopaCheckout/
  BigTopaCheckout.component.tsx      → Main modal, up to 6 steps
  BigTopaCheckout.module.scss
  partials/
    CartSummary.component.tsx        → Step 1: items, quantities, subtotal, discounts
    AttendeeForm.component.tsx       → Step 2: name, email (reuse from EventCheckout)
    ShippingForm.component.tsx       → Step 3: ONLY if requiresShipping
    PaymentStep.component.tsx        → Step 4: Stripe PaymentElement
    OrderConfirmation.component.tsx  → Step 5: confirmation + optional upsell
    UpsellStep.component.tsx         → Step 6: "While you're here..." related products
```

**Order state machine — explicit transitions:**
```
Order status:    pending → confirmed → failed | refunded
Fulfillment:     unfulfilled → partial → fulfilled
```
- `pending` created in REST route alongside PaymentIntent (returns `orderId` + `clientSecret`)
- `confirmed` set by `payment_intent.succeeded` webhook via `updateOrderStatus` mutation
- `failed` set by `payment_intent.payment_failed` webhook
- `refunded` set manually or via `charge.refunded` webhook

**Post-checkout upsell flow (Phase 2 feature, architect into structure now):**

`OrderConfirmation` accepts an optional `relatedProducts?: Product[]` prop. When provided, renders a "While you're here..." section below the order summary. User adds items → `CartProvider` pre-populates → BigTopaCheckout cycles back to `CartSummary` (Step 1) → fresh `useShopCheckout` transaction. Sequential transactions, never a mixed PaymentIntent.

```typescript
// BigTopaCheckout.component.tsx
interface BigTopaCheckoutProps {
  // ...
  relatedProducts?: Product[]; // Phase 2: passed from GET_SPACE_PRODUCTS on confirmation
}
// MVP: omit relatedProducts prop — UpsellStep never renders
// Phase 2: event landing page and space shop pass related products after ticket purchase
```

Shipping trigger:
```typescript
const requiresShipping = cart.items.some(
  item => item.fulfillmentType === 'self' || item.fulfillmentType === 'printify'
);
// Digital-only or ticket-only → skip shipping form
// Physical or POD (even mixed with digital) → show shipping form
```

**Step 10: Extend `app/api/stripe/create-payment-intent/route.ts`**
- Accept `items[]` in body alongside existing single-item params
- Backward compat: if `items` present → use new items path; if absent → existing path
- Items path: fetch each product from DB, validate prices server-side, sum total
- Never trust client-sent prices

**Step 11: Implement Stripe webhook stubs**

File: `app/api/webhooks/stripe/route.ts` — implement the existing TODOs.

**Order was pre-created as `pending` in the REST route. Webhook only updates status — never creates.**

For `payment_intent.succeeded`:
```typescript
// 1. Determine order type from metadata (type, orderId, deploymentRef)
// 2. If type === 'ticket' || type === 'donation':
//    Call registerForEventGlobal or donateToEventGlobal mutation
//    // BACKEND NEEDED: registerForEventGlobal resolver must write to MongoDB eventattendees
//    // BACKEND NEEDED: donateToEventGlobal resolver must write to MongoDB eventdonors
// 3. If type === 'product':
//    Call updateOrderStatus(orderId, 'confirmed') — NOT createOrder (order already exists)
//    // BACKEND NEEDED: updateOrderStatus resolver must update MongoDB orders collection
//    If metadata.deploymentRef: attribute order to campaign deployment
//    // BACKEND NEEDED: increment CampaignDeployment.orderCount for deploymentRef
//    If fulfillmentType === 'printify': stub triggerPrintifyOrder (Phase 6c)
//    If fulfillmentType === 'self':
//      Post stream notification to space: "New order: [buyer] — [items]"
//      Uses same stream post mutation as other stream content — no email infrastructure needed
//      // BACKEND NEEDED: stream post mutation must accept system/notification post type
// 4. Inventory: decrement variant.inventory, set isAvailable=false if inventory reaches 0
//    // BACKEND NEEDED: inventory update resolver
```

For `payment_intent.payment_failed`:
```typescript
// Call updateOrderStatus(orderId, 'failed')
```

---

### Phase 3 — Hub Shop Admin

**Step 12: Hub shop settings route**

Pattern: `app/[tenant]/[space]/[room]/settings/(hub)/dashboard/` exactly.

```
app/[tenant]/[space]/[room]/settings/(hub)/shop/
  page.tsx                           → Tabs: Products | Campaigns | Orders | Printify
  partials/
    products/
      ProductList.component.tsx      → Table: draft/active/archived, sortable
      ProductForm.component.tsx      → Create/edit: name, desc, images, variants, fulfillment type
      ProductVariants.component.tsx  → Per-variant: size/color label, price, inventory
    campaigns/
      CampaignList.component.tsx     → All campaigns (hub-wide + space-level)
      CampaignForm.component.tsx     → Name, products picker, discounts, date window, publish toggle
                                        scope selector: "Hub-wide" or specific space(s)
    printify/
      PrintifyConnect.component.tsx  → API key entry + shop selector
      PrintifyImport.component.tsx   → Browse catalog, select products/variants, set retail price
    orders/
      OrderList.component.tsx        → All orders, filter by status/fulfillment
      OrderDetail.component.tsx      → Items, fulfillment status, tracking info
```

**Hub-level campaigns — MVP scope:**
Hub admin can create tenant-wide campaigns that appear across:
- All space shops (any space with shop enabled)
- Hub stream (tenant activity feed)
- Tenant landing page
- Entire tenant mailing list (via Doerfy CampaignManager integration — stub for MVP)

Nav item: add "Shop" to hub settings sidebar, gated by `useFitContext().getFeatureAccess(FEATURE_KEYS.MOD_SHOP) !== 'hide'`.

---

### Phase 4 — Space Shop Extension

**Step 13: Space feature toggle**

Add `shopEnabled: boolean` to the space settings form (same as other space features). Persisted on the Space record.

**Step 14: Left panel nav item**

```typescript
const { getFeatureAccess } = useFitContext();
const spaceShopEnabled = space?.shopEnabled ?? false;
const shopAccess = getFeatureAccess(FEATURE_KEYS.MOD_SHOP);

if (shopAccess === 'hide' || !spaceShopEnabled) return null;
if (shopAccess === 'lock') return <NavItem href="shop" label="Shop" icon={faStore} badge="Upgrade" />;
return <NavItem href="shop" label="Shop" icon={faStore} />;
```

**Step 15: Space shop panel**

```
app/[tenant]/[space]/[room]/shop/
  page.tsx                          → Role-based: AdminShopView or UserShopView
  @sidemenu/shop/page.tsx           → Left panel nav item
  partials/
    AdminShopView.component.tsx     → Campaigns list for this space + manage
    UserShopView.component.tsx      → Active products grid, no campaign labels
    ShopExpandedView.component.tsx  → Full-width overlay (same as shelves expanded)
```

- **Admin view:** List of campaigns for this space. Each campaign shows name, product count, visibility window, discount summary, active/inactive toggle, publish button.
- **User view:** Active products only. No campaign names visible. Add to Cart → BigTopaCheckout.
- **Expanded view:** Triggered by expand button. Covers center panel. Same breakpoint + animation as shelves.

**Step 16: Stream integration**

Two modes — follow `RSVPCard.tsx` pattern exactly:

*Pinned card:* Admin pins a product or campaign (if `isPublished: true`) to the stream. Renders as a non-message card in the feed. Shows: image, name, price (or discount price), Add to Cart / View Campaign button.

*Rich link:* When admin pastes a product/campaign URL in chat, renders inline preview card with image, name, price, CTA.

---

### Phase 5 — Landing Page + Tenant Storefront

**Step 17: Wire EventShop tab**

`partials/pages/event-landing/partials/EventShop.tsx` — replace the `alert()` stub:
- `useCart()` for cart state
- BigTopaCheckout modal for checkout
- Products from `GET_SPACE_PRODUCTS(spaceId, eventId)` — only active products assigned to this event

**Step 18: Public tenant storefront + TenantFitProvider**

Create `app/[tenant]/shop/layout.tsx` with a `TenantFitProvider`. This route has no `SpaceProvider`, so the standard `FitProvider` (which calls `useSpace()`) cannot be used here.

```typescript
// app/[tenant]/shop/layout.tsx
'use client';
import { useTenant } from 'context/Tenant.context';
import { FitContext } from 'context/Fit.context';
import { FEATURE_KEYS } from 'constants/featureKeys';
import type { FeatureKey } from 'constants/featureKeys';

// Reuses the same FitContextValue interface — spaceType is null at hub level
export default function ShopLayout({ children }: React.PropsWithChildren) {
  const { id: tenantId } = useTenant();  // available from parent app/[tenant]/layout.tsx

  const value: FitContextValue = {
    spaceType: null,             // hub storefront — no space context
    market: 'membership',        // MVP: hardcoded. Phase 2: from tenant subscription record
    userRole: '',                // no room-level role at storefront level
    subscriptionTier: 'tier3',

    getFeatureAccess: (_key: FeatureKey) => 'show' as const,  // MVP: all show

    shopEnabled: true,
    marketingEnabled: true,
    monetizationEnabled: true,
    ticketingEnabled: true,

    labels: DEFAULT_LABELS,
    limits: DEFAULT_LIMITS,

    availableMeetups: { broadCast: false, meet: false, meetings: false, webinars: false },
  };

  return (
    <FitContext.Provider value={value}>
      {children}
    </FitContext.Provider>
  );
}
```

`app/[tenant]/shop/page.tsx` — public route, API_KEY auth, no login required.
- `GET_HUB_PRODUCTS(tenantId, status: ACTIVE)`
- Toggle in hub shop settings (`storefrontEnabled: boolean` on hub shop config)
- Uses `<CartProvider>` for Add to Cart → BigTopaCheckout flow

---

### Phase 6 — Printify (Day 1 Architecture, Phased Delivery)

Data model and checkout already support `fulfillmentType: 'printify'` and shipping from day 1. The API integration phases in separately:

| Phase | What | When |
|-------|------|------|
| 6a | `PrintifyConnect` + `connectPrintify` resolver | After foundation solid |
| 6b | `getPrintifyCatalog` + `PrintifyImport` component | After 6a |
| 6c | `triggerPrintifyOrder` in Stripe webhook | After 6b |
| 6d | Printify webhook for order status (nice to have) | Post-MVP |

---

## 4. Architectural Rules (Non-Negotiable)

1. **FitContext gate on everything** — `useFitContext().shopEnabled` before any shop UI renders. No hardcoded flags.
2. **Section gating — three states, not two** — shop nav items and tabs must handle `"show" | "lock" | "hide"`. `"lock"` = show the item/tab with an upgrade prompt (upsell). Never reduce gating to a boolean. MVP can start with show/hide; `"lock"` must be designed into the component from the start.
3. **Feature key constants** — always use `FEATURE_KEYS.MOD_SHOP` etc. from `constants/featureKeys.ts`. Never use raw strings.
4. **Atomic Design** — ShopWidget/panels → `organism/`, ProductCard/CampaignCard → `molecules/`, PriceTag/VariantPicker/DiscountBadge → `atoms/`
3. **GraphQL operations** → `graphql/shop.graphql.ts` only. Never inline.
4. **Hooks** → `hooks/api/useShop.ts`, `hooks/api/useCart.ts`, `hooks/api/useOrders.ts`, `hooks/api/usePrintify.ts`
5. **Never trust client prices** — route always fetches and validates prices from DB
6. **Printify API key** — encrypted at rest, never logged, never returned to frontend, never in GraphQL response
7. **Inline checkout** — BigTopaCheckout is a drawer/modal, never page navigation
8. **Flow-aware assignment** — products assigned to spaces explicitly. Never auto-inherit full hub catalog.
9. **SCSS modules + Tailwind hybrid** — `.module.scss` for component-scoped styles
10. **TypeScript strict** — zero `any`, explicit return types on exported functions
11. **Mirror Shelves** — space shop three-panel follows `app/[tenant]/[space]/[room]/shelves/` exactly
12. **Mirror RSVP** — stream pin card follows `RSVPCard.tsx` exactly
13. **Backend dependency comments** — any mutation that needs a resolver wired gets a `// BACKEND NEEDED:` comment explaining what the resolver must do

---

## 5. Key Files to Read Before Starting

| File | Why |
|------|-----|
| `app/[tenant]/[space]/[room]/shelves/` | Three-panel pattern to mirror |
| `partials/pages/event-interior/RSVPCard.tsx` | Stream pin card pattern |
| `partials/pages/event-interior/RSVPDetailPanel.tsx` | Right panel expand pattern |
| `partials/organism/EventCheckout/EventCheckout.component.tsx` | What BigTopaCheckout replaces |
| `hooks/api/useEventCheckout.ts` | Pattern to mirror for `useShopCheckout` — **DO NOT MODIFY** |
| `app/api/webhooks/stripe/route.ts` | Webhook stubs to implement |
| `app/api/stripe/create-payment-intent/route.ts` | Payment route to extend for items[] |
| `app/[tenant]/[space]/[room]/settings/(hub)/dashboard/` | Hub settings page pattern |
| `context/Space.context.tsx` | Space data for FitContext |
| `context/UserRoleAccess.context.tsx` | Role data for FitContext |
| `partials/pages/event-landing/partials/EventShop.tsx` | Stub to wire (Phase 5) |
| `data/events/types.ts` | ShopItem type already defined |
| `docs/Shop_Extension_Handoff.md` | Product DNA, full data models, GraphQL schema |

---

## 6. Decisions Made

| Question | Decision |
|----------|----------|
| Single or separate checkout? | **BigTopaCheckout** replaces EventCheckout — one unified component |
| Shop checkout vs registration? | **Separate flows for MVP** — shop is independent from ticket registration |
| Collections or Campaigns? | **Campaigns** — promotional offers with discounts, visibility windows, publish/share |
| FitProvider placement? | **Space layout level** — `app/[tenant]/[space]/layout.tsx`. Cascades to all children (Room, Meetup, Breakout). Not room layout. |
| Shop is what in Fit? | **Extension Module** — unlocked by subscription. Core Modules always available. |
| Nomenclature (schema dimension)? | **Label overrides only** — tenant customizes domain defaults (e.g., "students"→"cadets"). MVP: default labels, no admin UI. |
| Metering enforcement? | **Schema properties only for MVP** — include `limits` in FitContext but no gating. Enforcement delegates to Doerfy Feature Registry (Phase 2+). |
| Are Marketing/Monetization/Meetups always core? | **No** — all modules are registered features, any can be excluded. Chat-only community = no monetization needed but may have Marketing (email/forms). FitContext stubs all as `true` for MVP. |
| BigTopa SaaS plan tiers (beta)? | **Starter** (Free): Work spaces, basic meetups, no Monetization. **Pro** ($1/yr): +Provider/Community, Monetization, Email Marketing. **Team** ($2/yr): +Event, Tickets, Broadcast. Future: market-adapted tiers. |
| Shop quota definition? | Hub total active catalog count — `products` where `tenantId=X AND status='active'`. One product counted once regardless of how many spaces it's assigned to. |
| Phase 2 DB integration method? | BigTopa gets own MongoDB collections mirroring Doerfy plan schema (features, plans, plan_features, subscriptions, overrides, usage). EntitlementService adapted for MongoDB. |
| Plan layers? | **Two layers**: BigTopa SaaS plan (tenant↔BigTopa, gates which modules exist) + Tenant Connect plan (member↔tenant, gates what members can buy/see). Member gating is Phase 2+. |
| Section gating? | **Three states from day 1** — `"show" \| "lock" \| "hide"`. "lock" = upgrade prompt. Components must be built to handle all three. |
| FitContext migration path? | **MVP stubs all flags as `true`**. Phase 2: replace with `useFeature(FEATURE_KEYS.*)` from EntitlementContext. Component API unchanged — zero component rewrites. |
| Checkout hooks — merge or separate? | **Two siblings**: `useEventCheckout` (tickets/donations, untouched) + `useShopCheckout` (products). Shared Stripe Connect logic extracted to `utils/stripe/resolveConnectedAccount.ts`. Merge into `useCheckout.ts` at Phase 3 (mixed cart). |
| Post-checkout upsell? | **Phase 2**: After ticket confirmation, `OrderConfirmation` shows related products. User adds → CartProvider → fresh `useShopCheckout` transaction. Sequential, NOT mixed PaymentIntent. |
| Campaign attribution? | `CampaignDeployment[]` tracks channel + deployedAt. `?ref=[deploymentId]` in URL stored in PaymentIntent metadata. Phase 2+: orderCount + revenue per deployment. |
| Order notification (tenant)? | **Stream post MVP** (not email) — "New order: [buyer] — [items]" pinned to space stream. Same infrastructure as shop pins. Email is Phase 2. |
| Tenant storefront context? | Minimal `TenantFitProvider` in `app/[tenant]/shop/layout.tsx` reading from `useTenant()`. |
| Hub-level campaigns? | **MVP scope** — `spaceId: null` = tenant-wide. Appears in all space shops, hub stream, tenant landing. |
| Printify day 1? | **Architecture day 1, API delivery phased** — types + checkout support it, integration follows |
| Space-level enable? | Admin enables at space setup, facilitator activates when ready |
| Public storefront? | Both options — toggled via hub shop settings |
| Stream integration? | Pinned card (like RSVP) OR rich link in chat |
| Webhook ownership? | **Frontend owns it** — agent implements stubs, documents backend resolver dependencies |

---

## 7. MVP Definition

Shop MVP is live when:
1. `FitContext` exists and `shopEnabled: true`
2. Hub admin can create a manual product (physical T-shirt with size variants) in hub shop settings
3. Product assigned to the reunion Event Space
4. Swag Shop tab on event landing page shows real product with working Add to Cart
5. BigTopaCheckout handles: cart → attendee info → shipping form (physical items) → Stripe payment
6. Stripe webhook `payment_intent.succeeded` updates order to `confirmed` and posts stream notification to space
7. Order visible in hub shop Orders tab
