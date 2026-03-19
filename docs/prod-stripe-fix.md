# Production Stripe Connect — Debugging Context

## Two Separate Issues on Production Monetize Page

### Issue 1: Apollo Error — "Neither apiKey nor config.authenticator provided"

**Symptom:** Red error banner shows "Neither apiKey nor config.authenticator provided" after clicking "Connect with Stripe" on `app.bigtopa.com`.

**Root cause:** The Apollo Client config in `library/apollo/client.ts` had a hardcoded **dev** AppSync API key (`da2-oopbtrwbp5dqfpvhm7lzdqjfei`). On production, this key is invalid. The `aws-appsync-auth-link` library throws this error when it can't authenticate.

**Fix applied (commit `e464b75d`):** Changed line 153 from hardcoded key to env var:
```typescript
// Before
apiKey: "da2-oopbtrwbp5dqfpvhm7lzdqjfei",
// After
apiKey: process.env.NEXT_PUBLIC_APPSYNC_API_KEY || "",
```

**Amplify env var needed:** `NEXT_PUBLIC_APPSYNC_API_KEY` = production AppSync API key (starts with `da2-wb5ma...`, visible in AppSync console → Settings → Additional authorization modes → API key).

**Status:** Fix deployed to main. `NEXT_PUBLIC_APPSYNC_API_KEY` added to Amplify. Error STILL showing after deploy — may be cached client bundle or the env var not being inlined at build time.

**Debug question:** Is `NEXT_PUBLIC_APPSYNC_API_KEY` set in Amplify env vars? `NEXT_PUBLIC_*` vars are inlined at BUILD time into the client JS bundle. If the var wasn't present when the build ran, the bundle will have an empty string.

---

### Issue 2: REST 500 — `POST /api/stripe/connect-onboarding` returns 500

**Symptom:** Console shows `POST https://app.bigtopa.com/api/stripe/connect-onboarding 500 (Internal Server Error)`.

**What the endpoint does** (`app/api/stripe/connect-onboarding/route.ts`):
1. Reads `STRIPE_SECRET_KEY` from env
2. Creates a Stripe Express Connect account via `stripe.accounts.create({ type: "express" })`
3. Generates an Account Link for hosted onboarding via `stripe.accountLinks.create()`
4. Returns `{ accountId, onboardingUrl }` — frontend redirects to Stripe

**What we've verified:**
- `STRIPE_SECRET_KEY` is set in Amplify env vars: `sk_test_51T19owEMehXhffAp6geg...`
- Same key matches what's in Stripe Dashboard (test mode, BigTopa sandbox account)
- Stripe Connect is enabled (Connect overview page visible in dashboard, shows volume/accounts)
- The endpoint works on local dev and dev environment
- Amplify SSM secrets warning in build logs ("Failed to set up process.env.secrets") — this is unrelated to Amplify console env vars

**Possible causes (not yet verified):**
1. **Runtime env var not reaching Lambda:** Amplify SSR uses Lambda for API routes. `STRIPE_SECRET_KEY` (non-NEXT_PUBLIC) needs to be available at runtime, not just build time. Amplify should forward console env vars to the Lambda, but this hasn't been confirmed.
2. **Stripe SDK version mismatch:** Unlikely since it works locally with same key.
3. **Network policy:** Lambda can't reach Stripe API — very unlikely.
4. **`new Stripe(undefined!)` throws:** If env var is truly missing at runtime, `process.env.STRIPE_SECRET_KEY` is undefined, and `new Stripe(undefined!)` throws before any API call.

**How to debug:**
- Check **CloudWatch logs** for the Amplify app's Lambda function — search for "Stripe connect-onboarding error:" (the catch block logs this)
- Or add a health check: `GET /api/stripe/connect-onboarding/health` that returns `{ hasKey: !!process.env.STRIPE_SECRET_KEY }` to verify the env var reaches runtime

---

## Architecture Context

### Monetize Page Flow
```
app/[tenant]/[space]/[room]/settings/(space)/monetize/page.tsx
  └── StripeConnectCard component
       └── useStripeConnect(tenantId, pathname) hook
            ├── useQuery(GET_TENANT) — reads stripe fields from tenant record
            ├── startOnboarding() — REST-only (POST /api/stripe/connect-onboarding)
            └── refreshStatus() — REST-only (GET /api/stripe/connect-onboarding?accountId=...)
```

### useStripeConnect Hook (`hooks/api/useStripeConnect.ts`)
- **All GQL mutations removed** (commits `a58fac7c`, `005b5e32`) — REST-only until backend deploys GQL mutations
- Uses `useQuery(GET_TENANT)` to read stripe fields (`stripeAccountId`, `stripeChargesEnabled`, etc.)
- These fields were just added to the production AppSync schema (Tenant type)
- `startOnboarding()` calls REST endpoint, gets onboarding URL, redirects to Stripe
- `refreshStatus()` calls REST GET to check account status after returning from Stripe

### Apollo Client (`library/apollo/client.ts`)
- Auth type: `AMAZON_COGNITO_USER_POOLS` (primary), `API_KEY` (for public operations)
- `createAuthLink` + `createSubscriptionHandshakeLink` from `aws-appsync-auth-link`
- Public operations (event pages) routed through API_KEY link
- Authenticated operations routed through Cognito JWT link
- Production AppSync endpoint: `o3lllnub7bec7ijumsxih7frsm.appsync-api.us-east-1.amazonaws.com`
- Production AppSync API key: `da2-wb5ma...` (for public event pages)

### Amplify Environment Variables (Production)
| Variable | Value | Type |
|----------|-------|------|
| `STRIPE_SECRET_KEY` | `sk_test_51T19ow...` | Runtime (server) |
| `STRIPE_WEBHOOK_SECRET` | `whsec_C2iKXz2bF5Zyb...` | Runtime (server) |
| `NEXT_PUBLIC_APPSYNC_API_KEY` | `da2-wb5ma...` | Build-time (client) |
| `NEXT_PUBLIC_GRAPHQL_ENDPOINT` | (should be production AppSync URL) | Build-time (client) |

### Key Files
- `library/apollo/client.ts` — Apollo Client setup, auth link config
- `hooks/api/useStripeConnect.ts` — Stripe Connect hook (REST-only)
- `app/api/stripe/connect-onboarding/route.ts` — REST endpoint for Connect onboarding
- `app/[tenant]/[space]/[room]/settings/(space)/monetize/page.tsx` — Monetize settings UI
- `graphql/tenant.graphql.ts` — GET_TENANT query (reads stripe fields)

### Recent Commits (fix/monetize-loader-stuck branch, merged to main)
- `f0c1635c` — Fix monetize page infinite loader when stripe fields missing from schema
- `005b5e32` — Use REST-only for Stripe Connect until GQL mutations are deployed
- `a58fac7c` — Remove all GQL mutations from Stripe Connect hook to fix Apollo auth error
- `e464b75d` — Use env var for AppSync API key instead of hardcoded dev key

### What Works
- Local dev: Stripe Connect onboarding works end-to-end
- Dev environment: Works
- Production: Other pages work, monetize page loads but Connect button fails

### Next Steps for Debugging
1. Check CloudWatch logs for the 500 error details
2. Verify `NEXT_PUBLIC_APPSYNC_API_KEY` was present at build time (check client bundle)
3. Verify `STRIPE_SECRET_KEY` reaches the Lambda runtime
4. Consider adding a diagnostic endpoint to test env var availability
