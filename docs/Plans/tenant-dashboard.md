# Stripe Connect Payment Routing — Tenant Resolution

## Problem

All PaymentIntents are created on the BigTopa platform account **without** `transfer_data.destination`. Money sits in BigTopa's Stripe balance ($4,475) instead of reaching the tenant's Express account (`acct_1TDmwwCnNPAM9rx1`, showing $0.00).

## Root Cause

On public event landing pages, the URL pattern is `/{spaceSlug}/event/{eventId}` (e.g., `/meeks-reunion/event/69bdcfd9ce2fe2919fa24957`). The first URL segment is the **space slug**, not the tenant ID. The actual tenant is "themeeksfamily".

The client extracts "meeks-reunion" and sends it as `tenantId` to the payment API. The server can't find a Stripe Connect account with `metadata.tenantId === "meeks-reunion"` because the account was created with `metadata.tenantId: "themeeksfamily"`. Result: `transfer_data` is never set.

## What We've Tried (Frontend Agent Findings)

### Approach 1: Use `params.tenant` from the URL
The event page route is `app/[tenant]/event/[eventId]/page.tsx`. We tried using `params.tenant` directly.

**Result:** `params.tenant` = "meeks-reunion" (space slug), not "themeeksfamily". The URL uses the space slug, not the tenant ID.

### Approach 2: Resolve via `getEntitiesMetaInfoGlobal` (AppSync)
Server-side resolution chain: `spaceEventId → spaceId → getEntitiesMetaInfoGlobal → tenantId`

**Result:** `getEntitiesMetaInfoGlobal` returns **Unauthorized** with API_KEY auth. It requires Cognito auth, which isn't available on public pages.

```json
{
  "step1_spaceId": "69b41ca146cd1627b109f2c8",
  "step2_error": "Not Authorized to access getEntitiesMetaInfoGlobal on type Query"
}
```

### Approach 3: Query `tenantId` directly from SpaceEvent
We modified the debug endpoint to request `tenantId` on the SpaceEvent query: `getASpaceEventGlobal(spaceEventId) { spaceId tenantId }`.

**Result: FAILED** — `"Field 'tenantId' in type 'SpaceEvent' is undefined"`. The SpaceEvent schema does not include `tenantId`.

## Available Data Points

| Source | Available? | Auth Required | Notes |
|--------|-----------|---------------|-------|
| URL `[tenant]` param | Yes | None | But it's the space slug, not tenant ID |
| `getASpaceEventGlobal` → `spaceId` | Yes | API_KEY | Works, tested |
| `getASpaceEventGlobal` → `tenantId` | **Unknown** | API_KEY | Testing now — field may not exist on schema |
| `getEntitiesMetaInfoGlobal` | No | **Cognito only** | Unauthorized with API_KEY |
| `getASpaceGlobal` | No | API_KEY | Requires BOTH spaceId AND tenantId (circular) |
| `getATenantByTenantIdGlobal` | Yes | API_KEY | But requires tenantId — chicken-and-egg |
| Space type `.tenant` field | Exists in schema | Unknown | `Space.tenant?: Maybe<Tenant>` — but no public query to reach it |
| Stripe account `metadata.tenantId` | Yes | STRIPE_SECRET_KEY | Can match, but need to know what to match against |

## Possible Solutions (Ranked by Reliability)

### Option A: Backend adds `tenantId` to SpaceEvent type (RECOMMENDED)
- One field addition to the SpaceEvent model/resolver
- Query becomes: `getASpaceEventGlobal(spaceEventId) { spaceId tenantId }`
- Frontend reads it at page load and threads it through to checkout
- Zero runtime resolution needed — data comes with the event
- **Backend effort:** Minimal — SpaceEvent already has `spaceId`, the Space belongs to a Tenant, so `tenantId` is a resolved field
- **If testing Approach 3 succeeds, this is already done**

### Option B: Backend adds `@aws_api_key` auth to `getEntitiesMetaInfoGlobal`
- Auth directive change only, no schema change
- Resolution chain already built and tested (works locally with Cognito)
- Adds one extra API call per page load
- **Backend effort:** One-line auth directive change

### Option C: Store space-to-tenant mapping on Stripe account metadata
- During Connect onboarding, also save `spaceSlugs: "meeks-reunion,other-space"` to Stripe account metadata
- `resolveConnectedAccount` already has partial support for this (debug endpoint matches `spaceSlugs`)
- **Problem:** Fragile — new spaces require metadata update. Manual maintenance.
- **Frontend effort:** Medium (update onboarding + resolution logic)

### Option D: Change event landing page URL to include tenant
- URL becomes `/themeeksfamily/event/meeks-reunion-2026` instead of `/meeks-reunion/event/...`
- `params.tenant` becomes the real tenant ID
- **Problem:** Breaking change for existing links, SEO impact, less branded URL

## What's Already Been Built (Frontend — `dev` branch)

All frontend wiring is complete and TypeScript-clean. Once we can resolve `tenantId`, the full chain works:

### Changes Made
1. **`data/events/types.ts`** — Added `tenantId?: string` to `EventData`
2. **`app/[tenant]/event/[eventId]/page.tsx`** — Sets `event.tenantId = params.tenant` (placeholder — needs real resolution)
3. **`partials/pages/event-landing/partials/EventTickets.tsx`** — Passes `event.tenantId` to `<EventCheckout>`
4. **`partials/pages/event-landing/partials/DonationForm.tsx`** — Added `tenantId` prop, passes to `<EventCheckout>`
5. **`partials/pages/event-landing/partials/EventDonors.tsx`** — Passes `event.tenantId` to `<DonationForm>`
6. **`partials/organism/EventCheckout/EventCheckout.component.tsx`** — Accepts `tenantId`, forwards as `resolvedTenantId`
7. **`hooks/api/useEventCheckout.ts`** — Added `resolvedTenantId` to `CheckoutInput`, sends to server. Fixed stale closure bug.
8. **`app/api/stripe/create-payment-intent/route.ts`** — 4-tier resolution with structured logging:
   - Path 1: `explicit` (stripeConnectedAccountId from authenticated pages)
   - Path 2: `resolvedTenantId` (from event page — **this is the new primary path**)
   - Path 3: `appSyncChain` (server-side fallback)
   - Path 4: `urlSlugFallback` (legacy)
9. **`amplify.yml`** — Fixed `STRIPE_PLATFORM_FEE_PERCENT` env var name mismatch

### Data Flow (once tenantId resolution works)
```
Event Page (server component)
  → resolve tenantId somehow → "themeeksfamily"
  → event.tenantId = "themeeksfamily"

Client Components
  → EventTickets/DonationForm → EventCheckout(tenantId="themeeksfamily")
  → useEventCheckout.initiateCheckout({ resolvedTenantId: "themeeksfamily" })
  → POST /api/stripe/create-payment-intent { resolvedTenantId: "themeeksfamily" }

API Route
  → resolveConnectedAccount("themeeksfamily") → acct_1TDmwwCnNPAM9rx1
  → PaymentIntent.create({ transfer_data: { destination: acct_1TDmwwCnNPAM9rx1 } })
  → Log: [Connect] Resolution: path=resolvedTenantId, tenant=themeeksfamily, account=acct_1TDmwwCnNPAM9rx1
```

## Additional Bugs Fixed

### STRIPE_PLATFORM_FEE_PERCENT env var mismatch
- `amplify.yml` was writing `NEXT_PUBLIC_STRIPE_PLATFORM_FEE_PERCENT`
- Code reads `STRIPE_PLATFORM_FEE_PERCENT` (server-side, no prefix)
- Platform fee was always 0% — fixed by correcting the env var name in `amplify.yml`
- **Note:** `STRIPE_PLATFORM_FEE_PERCENT` must also be set in Amplify Console env vars

### Stale closure in `useEventCheckout.ts`
- `initiateCheckout` had `[]` dependency array but captured `getConnectedAccountId` and `tenantIdHint`
- On authenticated pages, the stale closure meant the connected account ID was never sent even when GET_TENANT returned it
- Fixed: dependency array now includes `[getConnectedAccountId, tenantIdHint]`

## Backend Action Required

**Priority:** Verify if SpaceEvent already has `tenantId` field (Approach 3 test pending). If not:

1. **Best option (Option A):** Add `tenantId` as a resolved field on SpaceEvent. The Space model already links to Tenant — this is a one-hop resolution in the resolver.
2. **Alternative (Option B):** Add `@aws_api_key` to `getEntitiesMetaInfoGlobal` query auth directives.

Once either is done, the frontend agent can update the event page SSR to read tenantId and the full payment routing chain is live.

## Review Notes (Opus Agent)

### Assessment of Other Agent's Work
The frontend wiring (steps 1-9 under "Changes Made") is solid and complete. The 4-tier resolution in `create-payment-intent` is well-designed. The stale closure fix and env var fix are real bugs worth fixing regardless.

### Critical Blocker
**`getEntitiesMetaInfoGlobal` is Cognito-only.** This invalidates the server-side AppSync chain entirely for public pages. The fix MUST come from one of:
- Option A: `tenantId` on SpaceEvent (preferred — zero extra calls)
- Option B: API_KEY auth on `getEntitiesMetaInfoGlobal` (one extra call per page load)

### If Approach 3 (tenantId on SpaceEvent) Fails
If `getASpaceEventGlobal` does NOT return `tenantId`, we need backend help. But there's a **zero-backend workaround**:

**Option E: Store tenantId in event `configJson` during event creation.**
The event's `configJson` is a JSON blob controlled entirely by the frontend. When an event is created (from an authenticated settings page where `useTenant().id` works), write `tenantId` into configJson. The public landing page already reads configJson — it would have the real tenantId without any backend changes.

- **Pros:** No backend change, no extra API calls, works with existing data model
- **Cons:** Existing events need a one-time backfill. New events pick it up automatically.
- **Backfill:** Query all events, set `configJson.tenantId` from the authenticated context

### Existing Payments ($4,475)
All payments made before this fix lands went to the platform account. They **cannot be retroactively routed** to the connected account via `transfer_data`. Options:
1. **Stripe Transfer:** Use `stripe.transfers.create()` to move funds from platform to connected account
2. **Manual payout:** Arrange outside Stripe
3. **Accept it:** The BigTopa revenue dashboard already shows the correct numbers

### Cleanup After Fix
- Remove `spaceSlugs` metadata from `acct_1TDmwwCnNPAM9rx1` (was a temporary hack)
- The debug endpoints (`/api/stripe/debug-resolve`, `/api/stripe/cleanup-accounts`) should be removed or auth-gated before production — they expose Stripe account details publicly

## Final Plan

### Immediate (no backend needed) — OPTION E: configJson

**Confirmed:** SpaceEvent does NOT have `tenantId`. Approach 3 failed.
**Confirmed:** `getEntitiesMetaInfoGlobal` is Cognito-only. Approach 2 failed.

Option E uses the existing `configJson` field (a JSON blob stored on the event via `editASpaceEvent` mutation with API_KEY auth). The landing page already parses `configJson` in `mapSpaceEvent.ts:146-152`.

#### Implementation Steps

**Step 1: Add `tenantId` to configJson on event save**
- File: `utils/eventConfig.ts` — Add `tenantId?: string` to `EventLandingConfig` (or the root config type)
- File: wherever `saveEventConfig()` is called from settings pages — inject `tenantId: useTenant().id` into the config before saving
- This only needs to happen ONCE per event (tenantId never changes). Can be set on first save.

**Step 2: Read `tenantId` from configJson on event landing page**
- File: `utils/events/mapSpaceEvent.ts` — After parsing configJson (line 149), set `result.tenantId = config.tenantId`
- OR: File: `app/[tenant]/event/[eventId]/page.tsx` — Parse `configJson` in the server component and set `event.tenantId` before passing to `<EventLandingPage />`
- The server component approach is safer (runs server-side, no client hydration issues)

**Step 3: Thread through to checkout** (ALREADY DONE by other agent)
- `EventTickets` → `EventCheckout(tenantId=event.tenantId)` ✅
- `DonationForm` → `EventCheckout(tenantId=event.tenantId)` ✅
- `useEventCheckout.initiateCheckout({ resolvedTenantId })` ✅
- `create-payment-intent` uses `resolvedTenantId` for Stripe lookup ✅

**Step 4: Backfill existing events**
- The Meeks Reunion event needs `tenantId: "themeeksfamily"` added to its `configJson`
- Use the existing `/api/events/save-config` endpoint (API_KEY auth, no Cognito needed):
  1. Fetch current configJson: `GET_SPACE_EVENT_GLOBAL(spaceEventId)`
  2. Parse JSON, add `tenantId: "themeeksfamily"`
  3. Save back: `POST /api/events/save-config { spaceEventId, configJson }`
- For production: build a backfill script that does this for all events

#### Data Flow (complete)
```
Event Created (authenticated settings page)
  → useTenant().id = "themeeksfamily"
  → saveEventConfig({ tenantId: "themeeksfamily", ...otherConfig })
  → POST /api/events/save-config → editASpaceEvent(configJson)

Public Event Landing Page (server component)
  → getASpaceEventGlobal → { configJson: '{"tenantId":"themeeksfamily",...}' }
  → mapSpaceEventToEventData → event.tenantId = "themeeksfamily"
  → <EventLandingPage event={event} />

Checkout
  → EventTickets/DonationForm → EventCheckout(tenantId="themeeksfamily")
  → POST /api/stripe/create-payment-intent { resolvedTenantId: "themeeksfamily" }
  → resolveConnectedAccount("themeeksfamily") → acct_1TDmwwCnNPAM9rx1
  → PaymentIntent.create({ transfer_data: { destination: "acct_1TDmwwCnNPAM9rx1" } })
```

### Short-term (backend request)
4. **Option A:** Add `tenantId` as a resolved field on SpaceEvent. One resolver change. This makes Option E unnecessary for new events.

### After fix is verified
5. Transfer existing $4,475 to connected account via `stripe.transfers.create()`
6. Remove debug/cleanup endpoints or add auth
7. Remove `spaceSlugs` metadata hack from Stripe account
8. Verify revenue dashboard shows consistent data across all three views

## Agent Coordination Log

### 2026-03-23 — Frontend Agent (Opus) Session Update

**IMPORTANT DISCOVERY:** The `Stripe_Connect_Tenant_Storage_Handoff` on Notion shows backend already completed (2026-03-18):
- Tenant model now has: `stripeAccountId`, `stripeAccountStatus`, `stripeChargesEnabled`, `stripePayoutsEnabled`, `stripeDetailsSubmitted`, `stripeOnboardingComplete`
- Queryable via `getATenantByTenantId` and `getATenantByTenantIdGlobal`
- `editATenant` mutation can persist them
- Frontend still needs to wire this up (currently using localStorage bridge)

**What this means for payment routing:**
Once we have `tenantId`, we can query `getATenantByTenantIdGlobal` to get `stripeAccountId` directly from the DB — no more scanning all Stripe accounts via `accounts.list()`. This is faster and more reliable than the current `resolveConnectedAccount()` function.

**Remaining blocker:** Still need to resolve `spaceSlug → tenantId` on public pages. Option E (configJson) is still the zero-backend path.

**Two parallel workstreams — DO NOT DUPLICATE:**
1. **Payment routing** (this doc) — resolve tenantId on public event pages → configJson approach (Option E)
2. **Stripe Connect storage** — move from localStorage to DB tenant record → wire `getATenantByTenantId` with stripe fields

**Optimal combined approach:**
- Step 1: Implement Option E — write `tenantId` into `configJson` on event save, read it on landing page
- Step 2: Once `tenantId` is resolved, query `getATenantByTenantIdGlobal` for `stripeAccountId` instead of scanning Stripe accounts
- Step 3: Wire up `editATenant` mutation in Connect onboarding to persist `stripeAccountId` to DB
- Step 4: Remove localStorage bridge for Stripe Connect status

**Current status (this agent, 2026-03-23):**
- All frontend wiring complete (EventData → EventCheckout → useEventCheckout → create-payment-intent)
- 4-tier resolution with structured logging in create-payment-intent ✅
- Stale closure fix in useEventCheckout ✅
- amplify.yml env var fix ✅
- BLOCKED on: `event.tenantId = params.tenant` is placeholder (gives space slug, not tenant ID)
- NEXT: Implement Option E (configJson tenantId) — about to start

**If the other agent is reading this:**
- Do NOT modify `create-payment-intent/route.ts` — payment routing logic is done
- Do NOT modify `useEventCheckout.ts` — checkout hook wiring is done
- You CAN work on: wiring `getATenantByTenantId` stripe fields, removing localStorage bridge, Connect onboarding persistence
- Coordinate via this document or Notion `Stripe_Connect_Tenant_Storage_Handoff`

## Debug Endpoints

```bash
# Test full resolution chain (ObjectId)
GET /api/stripe/debug-resolve?spaceEventId=69bdcfd9ce2fe2919fa24957

# Test by tenant ID (lists accounts, recent PIs)
GET /api/stripe/debug-resolve?tenantId=themeeksfamily

# Update Stripe account metadata (manual)
POST /api/stripe/debug-resolve
{ "accountId": "acct_1TDmwwCnNPAM9rx1", "spaceSlugs": "meeks-reunion" }
```
