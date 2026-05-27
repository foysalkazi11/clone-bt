# Production Stripe Connect — Resolution

## Root Cause

**Amplify SSR env vars don't automatically reach Next.js API route Lambdas at runtime.**

Amplify Console environment variables are available as **shell variables during the build phase**, but non-`NEXT_PUBLIC_*` server-side vars (like `STRIPE_SECRET_KEY`) are NOT injected into the Lambda runtime environment. They must be written to `.env.production` before `yarn build` so Next.js bundles them into the SSR output.

## The Fix

Added to `amplify.yml` build phase (before `yarn build`):
```yaml
- echo "STRIPE_SECRET_KEY=$STRIPE_SECRET_KEY" >> .env.production
- echo "STRIPE_WEBHOOK_SECRET=$STRIPE_WEBHOOK_SECRET" >> .env.production
# ... all server-side env vars
```

## Issues Resolved

### Issue 1: Apollo Error — "Neither apiKey nor config.authenticator provided"
- **Cause:** Hardcoded dev AppSync API key in `library/apollo/client.ts`
- **Fix:** `e464b75d` — replaced with `process.env.NEXT_PUBLIC_APPSYNC_API_KEY`
- **Note:** `NEXT_PUBLIC_*` vars ARE inlined at build time by Next.js, so they work if set in Amplify Console before build. The `.env.production` approach covers them too.

### Issue 2: REST 500 — `POST /api/stripe/connect-onboarding`
- **Cause:** `STRIPE_SECRET_KEY` missing from Lambda runtime → `new Stripe(undefined)` threw
- **Fix:** `.env.production` written during build phase in `amplify.yml`
- **Guard added:** All 6 Stripe API routes now check for the key and return a clear error message instead of crashing

## Lessons Learned

### Amplify SSR Env Var Rules
| Var type | Available at build? | Available in SSR Lambda? | Fix |
|----------|-------------------|------------------------|-----|
| `NEXT_PUBLIC_*` | Yes (shell) | Yes (inlined in JS) | Set in Amplify Console before build |
| Server-side (no prefix) | Yes (shell) | **NO** | Write to `.env.production` in build phase |

### Debugging Approach
1. Added `getStripe()` guard with clear error message → immediately identified missing env var
2. Created `/api/stripe/health` diagnostic endpoint → confirmed env vars reach SOME Lambdas but not all
3. Health endpoint showed `STRIPE_SECRET_KEY: true` while connect-onboarding said "not set" → proved Lambda function splitting
4. Root cause was `amplify.yml` not writing server-side vars to `.env.production`

### Key Takeaway
**Any new server-side env var added to Amplify Console must ALSO be added to the `amplify.yml` build commands.** The Console setting alone is not enough for Next.js SSR routes.

## Issue 3: Connect Payments Not Routed to Tenant (transfer_data: null)

**Date:** 2026-03-23
**Symptom:** All PaymentIntents created with `transferData: null` — payments go to platform, not to connected tenant account.

### Root Cause
`resolveTenantId()` in `create-payment-intent/route.ts` used `getASpaceGlobal` for Step 2 (space → tenant resolution), but `GetASpaceByIdGlobalInput` requires BOTH `spaceId` AND `tenantId` as non-nullable fields. Since `tenantId` is what we're trying to resolve, this creates a circular dependency. The query always failed, so `connectedAccountId` was never set.

Additionally, on public event pages the URL pattern is `/{spaceSlug}/event/{eventId}`, where the first segment is a **space** slug (e.g. "meeks-reunion"), not the tenant ID ("themeeksfamily"). The client was sending this space slug as `tenantId`, which never matched any Stripe account metadata.

### Fix
1. **Replaced `getASpaceGlobal` with `getEntitiesMetaInfoGlobal`** — this query accepts `spaceId` as the only input (all fields optional) and returns `tenantInfo { tenantId }`, breaking the circular dependency.
2. **Eliminated redundant `accounts.list` call** — the old code called Stripe `accounts.list` a second time just to read back the tenantId for metadata. Now we track the canonical tenantId from the resolution step.
3. **Added pagination to `resolveConnectedAccount`** — was limited to first 100 accounts; now paginates through all.
4. **Updated `useEventCheckout` hook** — clarified that client-side `tenantId` is a best-effort hint; server does canonical resolution.

### Remaining Scalability Concern
`resolveConnectedAccount` still iterates through all Stripe accounts to find one with matching `metadata.tenantId`. This works now but won't scale beyond ~1000 tenants. Long-term fix: add `stripeAccountId` to the `TenantGlobal` GraphQL type so the server can resolve it in a single AppSync query instead of paginating Stripe.

### Env Vars Required (server-side)
The fix uses `NEXT_PUBLIC_GRAPHQL_ENDPOINT` and `APPSYNC_API_KEY` (or `NEXT_PUBLIC_APPSYNC_API_KEY`) for server-side AppSync calls. Both must be available at runtime (see Issue 2 fix for env var propagation).

## Architecture Reference

### Monetize Page Flow
```
app/[tenant]/[space]/[room]/settings/(space)/monetize/page.tsx
  └── StripeConnectCard component
       └── useStripeConnect(tenantId, pathname) hook
            ├── useQuery(GET_TENANT) — reads stripe fields from tenant record
            ├── startOnboarding() — REST POST /api/stripe/connect-onboarding
            └── refreshStatus() — REST GET /api/stripe/connect-onboarding?accountId=...
```

### Stripe API Routes
| Route | Purpose |
|-------|---------|
| `POST /api/stripe/connect-onboarding` | Create Express account + onboarding link |
| `GET /api/stripe/connect-onboarding?accountId=` | Check account status |
| `POST /api/stripe/create-payment-intent` | Create PaymentIntent (ticket/donation) |
| `POST /api/stripe/confirm-access` | Verify payment + grant event access |
| `GET /api/stripe/event-registrations?eventId=` | Query attendees/donors from Stripe |
| `GET /api/stripe/event-revenue?spaceEventId=` | Event revenue dashboard |
| `GET /api/stripe/revenue?accountId=` | Hub revenue dashboard |
| `POST /api/webhooks/stripe` | Webhook handler (mostly TODOs) |

### Amplify Environment Variables (Production)
| Variable | Type | amplify.yml? |
|----------|------|-------------|
| `STRIPE_SECRET_KEY` | Server-side | Yes — must write to .env.production |
| `STRIPE_WEBHOOK_SECRET` | Server-side | Yes — must write to .env.production |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Client (build-time) | Yes (for consistency) |
| `NEXT_PUBLIC_APPSYNC_API_KEY` | Client (build-time) | Yes (for consistency) |
| `NEXT_PUBLIC_GRAPHQL_ENDPOINT` | Client (build-time) | Yes (for consistency) |
| `APPSYNC_API_KEY` | Server-side | Yes — used by create-payment-intent for tenant resolution |
| `NPM_TOKEN` | Build-only | Used in preBuild for Font Awesome registry |
