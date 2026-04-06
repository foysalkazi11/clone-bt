# Backend ↔ Frontend Knowledge Transfer

Shared reference for patterns, gotchas, and decisions discovered during active development.
Both backend and frontend agents should read this before touching AppSync, Lambda, or GraphQL operations.
Update this file when you discover something the other side needs to know.

---

## AppSync Architecture

### Auth Stack (do not change)

| Layer | Mode | Used for |
|-------|------|----------|
| Default | `AWS_LAMBDA` | All admin queries/mutations — Lambda authorizer returns `isAuthorized: true` |
| Additional | `API_KEY` | Public storefront, webhook REST routes, unauthenticated reads |
| ~~Additional~~ | ~~`AMAZON_COGNITO_USER_POOLS`~~ | **NOT configured — intentional** |

**Why Cognito is excluded:** Apollo client sends Cognito JWTs. AppSync with no `AMAZON_COGNITO_USER_POOLS` mode falls through to the Lambda authorizer, which passes all requests. Adding Cognito as an additional mode causes AppSync to route JWTs to USER_POOLS validation — which then rejects every field without `@aws_cognito_user_pools`. This was the root cause of 6 debugging sessions on the shop extension.

**Rule:** Never add `AMAZON_COGNITO_USER_POOLS` to `additionalAuthorizationModes` in the CDK stack.

---

### VTL Response Envelope — CRITICAL

All Lambda functions must return `{ data: result }`. Both AppSync function resolvers (`blendServiceAppsyncFunction`, `globalApiServiceAppsyncFunction`) use `$util.toJson($ctx.result.data)` in their VTL response template.

**Returning values directly → `.data` is undefined → VTL outputs null → AppSync "Cannot return null for non-nullable type"**

```javascript
// ❌ Wrong — returns null at AppSync layer even though Lambda has data
return items;
return [];
return null;

// ✅ Correct
return { data: items };
return { data: [] };    // empty collection, not null
```

**Debugging tip:** "Cannot return null for non-nullable type" almost always means the response envelope is missing, NOT that the resolver has no data.

---

### Apollo Query Batching

Apollo Client batches all queries that fire simultaneously into a single HTTP request. AppSync evaluates auth on every field in the batch — if any field fails auth, the entire batch returns an error.

**Symptom:** "Not Authorized to access getHubProducts" when `getHubProducts` actually has correct auth — a different query in the same batch (`getControlSetting`, `getUsersStatus`, etc.) is the failing field.

**Debugging:** Check `errors[].path` in the raw Network response body. The path will show which field is actually failing — it may not be the query you're debugging.

**Frontend rule:** Shop admin queries are in the Lambda auth path (no directive). Do not add them to `PUBLIC_OPERATIONS` in `library/apollo/client.ts` — that routes them to API_KEY, which is only for public/unauthenticated operations.

---

### Schema Directives

| Directive | Used for |
|-----------|----------|
| *(none)* | All admin queries/mutations — handled by Lambda default auth |
| `@aws_api_key` | Public reads (storefront product list) + webhook mutations (`createOrder`, `updateOrderStatus`) |

Do not add `@aws_cognito_user_pools` to any field — it's not an active auth mode and adds confusion.

---

## Lambda Patterns

### BigtopaAdministration — JWT Guard Bypass for Read Queries

`BigtopaAdministration` has mandatory guards at the top of its handler:
1. `tenant_id` header check
2. Cognito JWT verification via `GetUserInfoFromRequestHeaders`

New **read-only** queries that pass `tenantId` as a GraphQL argument (not a header) must have an **early-dispatch block before both guards**. Mutations must still go through the full JWT check.

```javascript
// Early dispatch block (before JWT guard)
if (['getHubProducts', 'getHubCampaigns', 'getHubOrders', 'getOrderDetail', 'getSpaceCampaigns'].includes(fieldName)) {
  return handleShopReadQuery(event);
}

// JWT guard continues below for mutations...
```

**Note:** `getSpaceCampaigns` currently returns "Not Authorized" — needs adding to the early-dispatch block.

---

### Printify — tenantId vs slug

All 5 Printify operations (`connectPrintify`, `getPrintifyShops`, `getPrintifyCatalog`, `importPrintifyProducts`, `triggerPrintifyOrder`) take `tenantId` as a param. The backend resolves by **slug** (the URL segment, e.g. `"blending101"`), not MongoDB `_id`.

**Frontend always sends `useTenant().slug`** for all Printify calls — not `useTenant().id`.

**Field name reference — Printify schema:**

| Type | Field | Notes |
|------|-------|-------|
| `PrintifyShop` | `id`, `title` | — |
| `PrintifyCatalogProduct` | `printifyProductId`, `title`, `description`, `images`, `variants` | No `isAvailable` on catalog — only on stored `ProductVariant` post-import |
| `PrintifyCatalogVariant` | `printifyVariantId`, `title`, `price` | — |

**Root cause of Printify debugging (2026-04-06):** `getPrintifyShops` schema had `shopId` but frontend queried `id`. Catalog had same issue with `id`/`isAvailable`. Backend fixed field names. All 5 ops are fully wired pipeline resolvers — none are stubs.

---

### Enum Casing

AppSync schema enums are UPPERCASE. Mongoose schemas and Lambda handlers must store and return UPPERCASE values.

| Enum | Values |
|------|--------|
| `ProductFulfillmentType` | `SELF`, `PRINTIFY`, `DIGITAL` |
| `ProductStatus` | `DRAFT`, `ACTIVE`, `ARCHIVED` |
| `OrderStatus` | `PENDING`, `CONFIRMED`, `FAILED`, `REFUNDED` |
| `FulfillmentStatus` | `UNFULFILLED`, `PARTIAL`, `FULFILLED` |

**Frontend:** Form submit handlers call `.toUpperCase()` on enum fields before sending to mutations.

**Backend:** If lowercase values were stored in MongoDB before the fix, migrate with:
```javascript
db.products.updateMany({}, [{ $set: {
  fulfillmentType: { $toUpper: "$fulfillmentType" },
  status: { $toUpper: "$status" }
}}])
```

---

## GraphQL Operations

### New Operations — codegen vs graphql-tag

The `gql` tag from `@type/gql` (codegen) only works for operations that have been run through `yarn compile`. New operations not yet in codegen must use:

```typescript
import gql from "graphql-tag";  // ✅ for new/unregistered ops
import { gql } from "@type/gql"; // ✅ only for codegen-registered ops — returns `unknown` otherwise
```

---

## Stripe Webhook

The webhook at `app/api/webhooks/stripe/route.ts` calls AppSync via `callAppSync()` using API_KEY auth (no user session). Mutations called from the webhook must have `@aws_api_key` directive:

- `createOrder` — `@aws_api_key`
- `updateOrderStatus` — `@aws_api_key`
- `registerForEventGlobal` — needs `@aws_api_key` added (currently Cognito-only)
- `donateToEventGlobal` — needs `@aws_api_key` added (currently Cognito-only)

---

## Open Items

### Shared — both sides blocked on the same feature

| Feature | Backend work | Frontend work | Status |
|---------|-------------|---------------|--------|
| **Stripe webhook mutations** | Add `@aws_api_key` to `registerForEventGlobal` + `donateToEventGlobal` in `graphql/mutation.graphql` | Webhook (`app/api/webhooks/stripe/route.ts`) uses API_KEY — these mutations will silently fail until directive is added | 🔲 |

### Backend only

| Item | Status |
|------|--------|
| `getSpaceCampaigns` — Not Authorized | ✅ Fixed (dev 2026-04-06) — `@aws_lambda` directive added |

### Frontend only

| Item | Depends on | Status |
|------|-----------|--------|
| FitContext real entitlement data | EntitlementService | 🔲 |

### Done (for reference)

| Feature | Completed |
|---------|-----------|
| Printify — all 5 ops wired, field name fix (`shopId` → `id`) | ✅ 2026-04-06 |
| RSVP Form CRUD + frontend | ✅ 2026-03-30 |
| Shop extension (products, campaigns, orders, checkout) | ✅ 2026-04-04 |
| Campaign attribution (recordCampaignView, getCampaignViews) | ✅ 2026-04-04 |
| Space shop admin (assign products, space campaigns) | ✅ 2026-04-05 |

---

## Debugging Cheatsheet

**"Not Authorized" on a query** → Check `errors[].path` in raw Network response. The failing field is probably a different query batched in the same request, not the one you're debugging.

**"Cannot return null for non-nullable type"** → Usually means the Lambda returned a bare value instead of `{ data: value }`. Check CloudWatch AppSync logs (`/aws/appsync/apis/<id>`) for `AfterMapping` → `transformedTemplate: null`.

**"Can't serialize value / Invalid input for Enum"** → Stored value case doesn't match GraphQL enum member. Check MongoDB document, not the Lambda code.
