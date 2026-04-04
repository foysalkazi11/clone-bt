# BigTopa — Shop Extension: Backend Handoff

**Date:** 2026-04-02  
**Frontend Branch:** `feature/shop-extension`  
**Frontend Repo:** blending-space  
**Backend Repo:** blending_messaging_app (AppSync + Lambda + MongoDB)

---

## Backend Status (updated 2026-04-03)

**Tracks 1 + 2 are live on dev (`DevCdkChatAppStack`) and committed to `master`.**

### ✅ Fixed — Track 2 401 auth error (2026-04-03)

**Root cause:** `@aws_cognito_user_pools` is not in the AppSync API's `additionalAuthorizationModes` — only `API_KEY` is. Any field with that directive was rejected by AppSync before the pipeline even ran. This is a platform constraint, not a frontend issue.

**Fix applied:** Removed all `@aws_cognito_user_pools` directives from shop fields. Admin queries/mutations now use no directive, which falls back to the Lambda auth default (always-true for logged-in users sending a Cognito JWT). Schema redeployed to `DevCdkChatAppStack`.

**Auth matrix — final:**

| Field | Auth mode | Reason |
|---|---|---|
| `getHubProducts` | Lambda default (no directive) | Admin-only; Cognito token → Lambda authorizer |
| `getSpaceProducts` | `@aws_api_key` | Public storefront — no user session |
| `getProductVariantPrice` | `@aws_api_key` | Called from REST route — no user session |
| `createOrder`, `updateOrderStatus`, `confirmOrderGlobal` | `@aws_api_key` | REST route / Stripe webhook — no user session |
| All admin mutations (`createProduct`, `updateProduct`, etc.) | Lambda default | Cognito admin users only |
| All campaign/order queries | Lambda default | Cognito admin users only |

**Also shipped:** `updateOrderStatus` now fires an in-app push notification (with sound) to the tenant `ownerInfo` when an order is confirmed — same `SendNotificationEvent` pattern as event registrations.

### Track 1 — Checkout (✅ Live)

| Resolver | Auth | Lambda | Notes |
|---|---|---|---|
| `createOrder` | `@aws_api_key` | GlobalBigtopaAPIsLambda | Server-side price validation; creates Order in MongoDB with status `pending` |
| `updateOrderStatus` | `@aws_api_key` | GlobalBigtopaAPIsLambda | Lookup by `orderId` (_id) or `paymentIntentId`; sets `confirmedAt` + fires in-app notification on confirm |
| `confirmOrderGlobal` | `@aws_api_key` | GlobalBigtopaAPIsLambda | Returns order state by `paymentIntentId` for post-payment confirmation screen |
| `getProductVariantPrice` | `@aws_api_key` | GlobalBigtopaAPIsLambda | Single-variant price fetch for REST route server-side validation |
| `getHubProducts` | Lambda default | GlobalBigtopaAPIsLambda | Filter by `tenantId`, optional `status` |
| `getSpaceProducts` | `@aws_api_key` | GlobalBigtopaAPIsLambda | Filter by `assignedSpaces` + `status: active` |

### Track 2 — Admin UI (✅ Live)

| Resolver | Auth | Lambda | Notes |
|---|---|---|---|
| `createProduct` | Lambda default | BigtopaAdministration | Auto-generates variant UUIDs |
| `updateProduct` | Lambda default | BigtopaAdministration | |
| `archiveProduct` | Lambda default | BigtopaAdministration | Sets `status: archived` |
| `assignProductToSpaces` | Lambda default | BigtopaAdministration | Replaces `assignedSpaces` array |
| `createCampaign` | Lambda default | BigtopaAdministration | |
| `updateCampaign` | Lambda default | BigtopaAdministration | |
| `deleteCampaign` | Lambda default | BigtopaAdministration | |
| `publishCampaign` | Lambda default | BigtopaAdministration | Sets `isPublished: true`, appends to `deployments[]` |
| `getSpaceCampaigns` | Lambda default | BigtopaAdministration | |
| `getHubCampaigns` | Lambda default | BigtopaAdministration | |
| `getHubOrders` | cognito | BigtopaAdministration | Filter by `tenantId`, optional `status` + `fulfillmentStatus` |
| `getOrderDetail` | cognito | BigtopaAdministration | Lookup by `_id` |

### Track 3 — Printify (🔲 Not started)

### New MongoDB collections
- `products` — Product model with variants, inventory, Printify fields, `assignedSpaces`
- `orders` — Order model with items, shipping, `attendeeInfo`, `fulfillmentStatus`
- `shopcampaigns` — ShopCampaign model with discounts, deployments

### Frontend action items to unblock end-to-end checkout
1. ✅ **`create-payment-intent` route:** Calls `createOrder`, stores `orderId` in PI metadata, cancels PI if `createOrder` fails.
2. ✅ **Webhook `handleProductPaymentSucceeded`:** Calls `updateOrderStatus(orderId, 'confirmed')`.
3. ✅ **Webhook `handleProductPaymentFailed`:** Calls `updateOrderStatus(orderId, 'failed')`.
4. ✅ **`useShopCheckout.confirmOrder`:** Calls `confirmOrderGlobal(paymentIntentId)` — was already correct.
5. ✅ **New order notification (3E) — DECIDED:** Use **Option A — in-app push notification only** (MVP). `createMessage` is Cognito-only and has no `type: 'system'` field — stream post requires a bot/system user + frontend stream render changes, which is out of MVP scope. Backend wires `SendNotificationEvent` to tenant admin's notification bell in `updateOrderStatus` handler (same pattern as event registrations). No frontend work needed. Stream post deferred to post-MVP.

---

## Executive Summary

The Shop Extension frontend is **phases 1 and 2 complete**. The checkout flow (`BigTopaCheckout`), cart state, GraphQL operations, hooks, and Stripe webhook handler are all built. The frontend calls these resolvers — they just need to exist in AppSync.

**Data store:** MongoDB Atlas. All shop data (products, campaigns, orders) lives in MongoDB. DynamoDB is NOT involved. Follow the same Lambda → MongoDB pattern used for events/attendees.

**Two tracks:**

| Track | What | Blocks |
|-------|------|--------|
| **Track 1 — Checkout (Reunion MVP)** | `createOrder`, `updateOrderStatus`, price validation, stream notification | BigTopaCheckout end-to-end, Reunion go-live |
| **Track 2 — Admin UI** | Product CRUD, Campaign CRUD, `getHubOrders`, `getOrderDetail`, `assignProductToSpaces` | Hub shop admin, space shop panel |
| **Track 3 — Printify** | `connectPrintify`, `getPrintifyShops`, `getPrintifyCatalog`, `importPrintifyProducts`, `triggerPrintifyOrder` | POD product import, Printify fulfillment |

---

## 1. MongoDB Collections Needed

### `products`
```typescript
{
  _id: ObjectId,
  tenantId: string,           // index
  name: string,
  description?: string,
  images: string[],           // S3 URLs
  basePrice: number,          // cents
  fulfillmentType: 'self' | 'printify' | 'digital',
  status: 'draft' | 'active' | 'archived',
  variants: [{
    id: string,               // UUID, generated on create
    label: string,            // "Large / Black"
    sku?: string,
    price: number,            // cents — this is the price that MUST be validated server-side
    inventory?: number,       // undefined = unlimited (POD or digital)
    printifyVariantId?: number,
    isAvailable: boolean,
  }],
  category?: string,
  tags?: string[],
  totalInventory?: number,    // physical only — sum of variant.inventory
  printifyProductId?: string,
  printifyShopId?: string,
  assignedSpaces: string[],   // spaceIds this product appears in
  createdAt: Date,
  updatedAt: Date,
}
```
**Indexes:** `tenantId`, `status`, `assignedSpaces`

---

### `orders`
```typescript
{
  _id: ObjectId,
  paymentIntentId: string,    // unique index — webhook looks up by this
  tenantId: string,           // index
  spaceId?: string,
  spaceEventId?: string,
  items: [{
    id: string,               // UUID
    type: 'ticket' | 'donation' | 'product',
    // Product fields
    productId?: string,
    productName?: string,
    variantId?: string,
    variantLabel?: string,
    fulfillmentType?: 'self' | 'printify' | 'digital',
    printifyProductId?: string,
    printifyVariantId?: number,
    // Common
    quantity: number,
    unitPrice: number,        // cents — validated server-side, stored here for record
    subtotal: number,         // cents
  }],
  subtotal: number,           // cents
  platformFee: number,        // cents — 0 for MVP, Phase 2: STRIPE_PLATFORM_FEE_PERCENT
  shippingAddress?: {
    name: string,
    line1: string,
    line2?: string,
    city: string,
    state: string,
    zip: string,
    country: string,
  },
  attendeeInfo: { name: string, email: string },
  status: 'pending' | 'confirmed' | 'failed' | 'refunded',
  fulfillmentStatus: 'unfulfilled' | 'partial' | 'fulfilled',
  createdAt: Date,
  confirmedAt?: Date,
  printifyOrderId?: string,
  deploymentRef?: string,     // campaign attribution — from PaymentIntent metadata
}
```
**Indexes:** `paymentIntentId` (unique), `tenantId`, `status`, `fulfillmentStatus`

---

### `shop_campaigns`
```typescript
{
  _id: ObjectId,
  tenantId: string,           // index
  spaceId: string | null,     // null = hub-wide campaign
  name: string,
  description?: string,
  productIds: string[],
  discounts: [{
    scope: 'group' | 'product',
    productId?: string,
    type: 'percent' | 'fixed',
    value: number,
  }],
  startDate?: Date,
  endDate?: Date,
  isActive: boolean,
  isPublished: boolean,
  sourceContext?: {
    level: 'hub' | 'space' | 'room' | 'meetup',
    contextId: string,
    contextLabel?: string,
  },
  deployments?: [{
    _id: string,
    channel: 'stream' | 'email' | 'landing_page' | 'room' | 'meetup' | 'external',
    channelId?: string,
    channelLabel?: string,
    deployedAt: Date,
    orderCount?: number,      // Phase 2
    revenue?: number,         // Phase 2
  }],
  createdAt: Date,
  updatedAt: Date,
}
```
**Indexes:** `tenantId`, `spaceId`

---

## 2. AppSync Schema Additions

Add to `lib/appsync_api_construct.ts`. All shop types must be added before wiring resolvers.

```graphql
# ── Product types ─────────────────────────────────────────────

enum ProductFulfillmentType { SELF PRINTIFY DIGITAL }
enum ProductStatus { DRAFT ACTIVE ARCHIVED }

type ProductVariant {
  id: String!
  label: String!
  sku: String
  price: Int!
  inventory: Int
  printifyVariantId: Int
  isAvailable: Boolean!
}

type Product {
  _id: String!
  tenantId: String!
  name: String!
  description: String
  images: [String!]!
  basePrice: Int!
  fulfillmentType: ProductFulfillmentType!
  status: ProductStatus!
  variants: [ProductVariant!]!
  category: String
  tags: [String]
  totalInventory: Int
  printifyProductId: String
  printifyShopId: String
  assignedSpaces: [String!]!
  createdAt: String!
  updatedAt: String!
}

input ProductVariantInput {
  id: String
  label: String!
  sku: String
  price: Int!
  inventory: Int
  printifyVariantId: Int
  isAvailable: Boolean!
}

input CreateProductInput {
  tenantId: String!
  name: String!
  description: String
  images: [String!]!
  basePrice: Int!
  fulfillmentType: String!
  status: String
  variants: [ProductVariantInput!]!
  category: String
  tags: [String]
  printifyProductId: String
  printifyShopId: String
}

input UpdateProductInput {
  name: String
  description: String
  images: [String]
  basePrice: Int
  fulfillmentType: String
  status: String
  variants: [ProductVariantInput]
  category: String
  tags: [String]
  printifyProductId: String
  printifyShopId: String
}

# ── Order types ───────────────────────────────────────────────

type OrderItem {
  id: String!
  type: String!
  ticketTierId: String
  ticketTierName: String
  productId: String
  productName: String
  variantId: String
  variantLabel: String
  fulfillmentType: String
  printifyProductId: String
  printifyVariantId: Int
  quantity: Int!
  unitPrice: Int!
  subtotal: Int!
}

type ShippingAddress {
  name: String!
  line1: String!
  line2: String
  city: String!
  state: String!
  zip: String!
  country: String!
}

type AttendeeInfo {
  name: String!
  email: String!
}

type Order {
  _id: String!
  paymentIntentId: String!
  tenantId: String!
  spaceId: String
  spaceEventId: String
  items: [OrderItem!]!
  subtotal: Int!
  platformFee: Int!
  shippingAddress: ShippingAddress
  attendeeInfo: AttendeeInfo!
  status: String!
  fulfillmentStatus: String!
  createdAt: String!
  confirmedAt: String
  printifyOrderId: String
}

type OrderResult {
  clientSecret: String!
  paymentIntentId: String!
  orderId: String!
}

type ConfirmOrderResult {
  orderId: String!
  status: String!
  fulfillmentStatus: String!
  items: [OrderItem!]!
}

input OrderItemInput {
  type: String!
  ticketTierId: String
  productId: String
  variantId: String
  donorMessage: String
  quantity: Int!
  unitPrice: Int!   # validated server-side — client value is hint only
}

input AttendeeInfoInput {
  name: String!
  email: String!
}

input ShippingAddressInput {
  name: String!
  line1: String!
  line2: String
  city: String!
  state: String!
  zip: String!
  country: String!
}

input CreateOrderInput {
  tenantId: String!
  spaceEventId: String
  spaceId: String
  items: [OrderItemInput!]!
  attendeeInfo: AttendeeInfoInput!
  shippingAddress: ShippingAddressInput
}

# ── Campaign types ────────────────────────────────────────────

type CampaignDiscount {
  scope: String!
  productId: String
  type: String!
  value: Int!
}

type CampaignSourceContext {
  level: String!
  contextId: String!
  contextLabel: String
}

type CampaignDeployment {
  _id: String!
  channel: String!
  channelId: String
  channelLabel: String
  deployedAt: String!
  orderCount: Int
  revenue: Int
}

type ShopCampaign {
  _id: String!
  tenantId: String!
  spaceId: String
  name: String!
  description: String
  productIds: [String!]!
  discounts: [CampaignDiscount!]!
  startDate: String
  endDate: String
  isActive: Boolean!
  isPublished: Boolean!
  sourceContext: CampaignSourceContext
  deployments: [CampaignDeployment]
  createdAt: String!
  updatedAt: String!
}

input CampaignDiscountInput {
  scope: String!
  productId: String
  type: String!
  value: Int!
}

input CreateCampaignInput {
  tenantId: String!
  spaceId: String
  name: String!
  description: String
  productIds: [String!]!
  discounts: [CampaignDiscountInput!]!
  startDate: String
  endDate: String
  isActive: Boolean
}

input UpdateCampaignInput {
  name: String
  description: String
  productIds: [String]
  discounts: [CampaignDiscountInput]
  startDate: String
  endDate: String
  isActive: Boolean
  isPublished: Boolean
}

# ── Printify types ────────────────────────────────────────────

type PrintifyConnectResult {
  success: Boolean!
  shopName: String
}

type PrintifyShop {
  id: String!
  title: String!
}

type PrintifyVariant {
  id: String!
  title: String!
  price: Int!
  isAvailable: Boolean!
}

type PrintifyCatalogItem {
  id: String!
  title: String!
  images: [String!]!
  variants: [PrintifyVariant!]!
}

# ── Queries ────────────────────────────────────────────────────

type Query {
  # ... existing queries ...

  getHubProducts(tenantId: String!, status: String): [Product!]!
    @aws_api_key @aws_cognito_user_pools
  getSpaceProducts(spaceId: String!, eventId: String): [Product!]!
    @aws_api_key @aws_cognito_user_pools

  getSpaceCampaigns(spaceId: String!): [ShopCampaign!]!
    @aws_cognito_user_pools
  getHubCampaigns(tenantId: String!): [ShopCampaign!]!
    @aws_cognito_user_pools

  getHubOrders(tenantId: String!, status: String, fulfillmentStatus: String): [Order!]!
    @aws_cognito_user_pools
  getOrderDetail(orderId: String!): Order
    @aws_cognito_user_pools

  getPrintifyShops(tenantId: String!): [PrintifyShop!]!
    @aws_cognito_user_pools
  getPrintifyCatalog(tenantId: String!): [PrintifyCatalogItem!]!
    @aws_cognito_user_pools
}

# ── Mutations ──────────────────────────────────────────────────

type Mutation {
  # ... existing mutations ...

  # TRACK 1 — Checkout (blocking)
  createOrder(input: CreateOrderInput!): OrderResult!
    @aws_api_key
  updateOrderStatus(orderId: String!, status: String!): Order!
    @aws_api_key
  confirmOrderGlobal(paymentIntentId: String!): ConfirmOrderResult!
    @aws_api_key @aws_cognito_user_pools

  # TRACK 2 — Product admin
  createProduct(input: CreateProductInput!): Product!
    @aws_cognito_user_pools
  updateProduct(id: String!, input: UpdateProductInput!): Product!
    @aws_cognito_user_pools
  archiveProduct(id: String!): Product!
    @aws_cognito_user_pools
  assignProductToSpaces(productId: String!, spaceIds: [String!]!): Product!
    @aws_cognito_user_pools

  # TRACK 2 — Campaign admin
  createCampaign(input: CreateCampaignInput!): ShopCampaign!
    @aws_cognito_user_pools
  updateCampaign(id: String!, input: UpdateCampaignInput!): ShopCampaign!
    @aws_cognito_user_pools
  deleteCampaign(id: String!): ShopCampaign!
    @aws_cognito_user_pools
  publishCampaign(id: String!, channel: String!, channelId: String): ShopCampaign!
    @aws_cognito_user_pools

  # TRACK 3 — Printify
  connectPrintify(tenantId: String!, apiKey: String!, shopId: String!): PrintifyConnectResult!
    @aws_cognito_user_pools
  importPrintifyProducts(tenantId: String!, printifyProductIds: [String!]!): [Product!]!
    @aws_cognito_user_pools
}
```

---

## 3. Track 1 — Blocking (Reunion MVP)

These must be wired before `BigTopaCheckout` can complete end-to-end.

---

### 3A. `createOrder` mutation — called from `create-payment-intent` REST route

**When called:** Inside `handleShopCheckout()` in `app/api/stripe/create-payment-intent/route.ts`, after `paymentIntents.create` succeeds. The frontend currently uses `paymentIntentId` as a placeholder for `orderId` — replace once this is wired.

**What it must do:**
1. Receive `CreateOrderInput` (items, attendeeInfo, shippingAddress, tenantId, spaceId)
2. **Validate prices:** for each item, fetch `products` collection by `_id + variantId`, compare `variant.price` against submitted `unitPrice`. Reject with error if they don't match. This is the only server-side price validation gate.
3. Calculate `subtotal` from validated prices (never from client)
4. Create `Order` document in MongoDB with `status: 'pending'`, `fulfillmentStatus: 'unfulfilled'`
5. Return `{ clientSecret, paymentIntentId, orderId }` — `orderId` is the MongoDB `_id`

**Auth:** `@aws_api_key` — called from the Next.js REST route, no user session.

**Frontend call site:**
```typescript
// app/api/stripe/create-payment-intent/route.ts → handleShopCheckout()
// After this is wired, the route should call createOrder mutation via AppSync
// and include the returned orderId in metadata:
metadata.orderId = orderId; // so webhook can call updateOrderStatus
// Return to frontend:
return NextResponse.json({ clientSecret, paymentIntentId, orderId });
```

---

### 3B. `updateOrderStatus` mutation — called from Stripe webhook

**When called:** `app/api/webhooks/stripe/route.ts` → `handleProductPaymentSucceeded()` and `handleProductPaymentFailed()`

**What it must do:**
- Find Order by `orderId` (MongoDB `_id`) OR `paymentIntentId`
- Update `status` field
- If `status = 'confirmed'`: set `confirmedAt = new Date()`
- Return updated Order

**Auth:** `@aws_api_key` — webhook has no user session.

**Frontend call site:**
```typescript
// app/api/webhooks/stripe/route.ts
await callAppSync(
  `mutation UpdateOrderStatus($orderId: String!, $status: String!) {
    updateOrderStatus(orderId: $orderId, status: $status) {
      _id status confirmedAt fulfillmentStatus
    }
  }`,
  { orderId, status: "confirmed" },
);
```

---

### 3C. `confirmOrderGlobal` mutation — called from `useShopCheckout`

**When called:** `hooks/api/useShopCheckout.ts` → `confirmOrder(paymentIntentId)` — immediately after Stripe `confirmPayment` succeeds client-side.

**What it must do:**
- Look up Order by `paymentIntentId`
- Return `{ orderId, status, fulfillmentStatus, items[] }` for the confirmation screen
- Auth: `@aws_api_key` (public event pages have no user session)

---

### 3D. Price validation in `create-payment-intent` REST route

Location: `app/api/stripe/create-payment-intent/route.ts` → `handleShopCheckout()`

The `// BACKEND NEEDED` comment marks where to add AppSync calls to fetch product prices. Pattern to follow: same AppSync fetch pattern used in `resolveTenantId()` (API_KEY auth, inline GQL).

```typescript
// Fetch product from MongoDB via AppSync to validate price
const productRes = await fetch(endpoint, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', 'x-api-key': apiKey },
  body: JSON.stringify({
    query: `query GetProductVariantPrice($productId: String!, $variantId: String!) {
      getProductVariantPrice(productId: $productId, variantId: $variantId) {
        price isAvailable
      }
    }`,
    variables: { productId: item.productId, variantId: item.variantId },
  }),
});
// If variant.price !== item.unitPrice → return 400 "Price mismatch"
```

Add `getProductVariantPrice(productId: String!, variantId: String!): ProductVariant` to AppSync schema with `@aws_api_key`.

---

### 3E. Stream notification on new order — self-fulfilled products

**When called:** `app/api/webhooks/stripe/route.ts` → `handleProductPaymentSucceeded()` — after `updateOrderStatus('confirmed')` for `fulfillmentType: 'self'` items.

**What it must do:**
- Post a system/notification message to the space stream: `"New order: [buyer name] — [item list]"`
- Use the same stream post mutation used for pinned RSVP cards and other stream content
- The stream `spaceId` comes from `order.spaceId` or can be resolved from `spaceEventId`

**Ask frontend:** Confirm which stream post mutation to call and what `type` field value to use for system posts. The frontend will add handling for this message type in the stream component.

---

### 3F. `registerForEventGlobal` and `donateToEventGlobal` — existing gap

These are documented in `docs/Event_Backend_Handoff.md` but are now also called from the Stripe webhook at `app/api/webhooks/stripe/route.ts` → `handleTicketPaymentSucceeded()`.

```typescript
// Webhook calls these mutations for type === 'ticket' and type === 'donation'
// They need @aws_api_key auth since webhook has no user session
registerForEventGlobal(input: RegisterForEventGlobalInput!): RegisterResult!
  @aws_api_key

donateToEventGlobal(input: DonateToEventGlobalInput!): DonateResult!
  @aws_api_key
```

If these already have `@aws_cognito_user_pools` only, add `@aws_api_key` so the webhook can call them.

---

## 4. Track 2 — Admin UI (Product + Campaign + Orders)

These unblock the Hub Shop admin UI (Phase 3 of frontend build). Frontend hooks and GraphQL operations are already written — resolvers just need to be wired.

---

### 4A. Product CRUD resolvers

| Mutation | MongoDB operation | Auth |
|----------|-------------------|------|
| `createProduct(input)` | Insert into `products` collection | `@aws_cognito_user_pools` |
| `updateProduct(id, input)` | Update by `_id`, set `updatedAt` | `@aws_cognito_user_pools` |
| `archiveProduct(id)` | Set `status = 'archived'` | `@aws_cognito_user_pools` |
| `assignProductToSpaces(productId, spaceIds)` | Set `assignedSpaces = spaceIds` | `@aws_cognito_user_pools` |

| Query | MongoDB operation | Auth |
|-------|-------------------|------|
| `getHubProducts(tenantId, status?)` | Find by `tenantId` [+ `status`] | `@aws_api_key` + `@aws_cognito_user_pools` |
| `getSpaceProducts(spaceId, eventId?)` | Find where `assignedSpaces` contains `spaceId` AND `status = 'active'` | `@aws_api_key` + `@aws_cognito_user_pools` |

**Note on `getSpaceProducts`:** If `eventId` is provided, also filter for products assigned to that specific event (for event landing page use). For MVP, treating `spaceId` as sufficient is acceptable.

---

### 4B. Campaign CRUD resolvers

| Mutation | MongoDB operation | Auth |
|----------|-------------------|------|
| `createCampaign(input)` | Insert into `shop_campaigns` | `@aws_cognito_user_pools` |
| `updateCampaign(id, input)` | Update by `_id`, set `updatedAt` | `@aws_cognito_user_pools` |
| `deleteCampaign(id)` | Delete by `_id` | `@aws_cognito_user_pools` |
| `publishCampaign(id, channel, channelId?)` | Set `isPublished = true`, append to `deployments[]` | `@aws_cognito_user_pools` |

| Query | MongoDB operation | Auth |
|-------|-------------------|------|
| `getSpaceCampaigns(spaceId)` | Find by `spaceId` | `@aws_cognito_user_pools` |
| `getHubCampaigns(tenantId)` | Find by `tenantId` | `@aws_cognito_user_pools` |

---

### 4C. Order queries

| Query | MongoDB operation | Auth |
|-------|-------------------|------|
| `getHubOrders(tenantId, status?, fulfillmentStatus?)` | Find by `tenantId` [+ filters], sort by `createdAt DESC` | `@aws_cognito_user_pools` |
| `getOrderDetail(orderId)` | Find by `_id` | `@aws_cognito_user_pools` |

---

## 5. Track 3 — Printify (After Tracks 1 + 2 Solid)

### 5A. Tenant Printify setup

Add to existing Tenant type:
```graphql
printifyApiKey: String      # encrypted at rest — NEVER returned to frontend, never logged
printifyShopId: String
printifyConnected: Boolean!
```

### 5B. Resolver implementations

| Resolver | What it does |
|----------|-------------|
| `connectPrintify(tenantId, apiKey, shopId)` | Validate API key by calling Printify `GET /v1/shops.json`, store encrypted key on Tenant record, return `{ success, shopName }` |
| `getPrintifyShops(tenantId)` | Fetch tenant's Printify API key, call `GET /v1/shops.json`, return shop list |
| `getPrintifyCatalog(tenantId)` | Call `GET /v1/shops/{shopId}/products.json`, return product list with variants |
| `importPrintifyProducts(tenantId, printifyProductIds[])` | Fetch each product from Printify, map to BigTopa `Product` schema with `fulfillmentType: 'printify'`, insert into `products` collection |
| `triggerPrintifyOrder(order, item)` | Called from `handleProductPaymentSucceeded` webhook after payment confirmed for Printify items. POST to `https://api.printify.com/v1/shops/{shopId}/orders.json`. Store returned `printifyOrderId` on Order. |

**Printify order payload:**
```json
{
  "external_id": "<order._id>",
  "line_items": [{ "product_id": "<item.printifyProductId>", "variant_id": "<item.printifyVariantId>", "quantity": 1 }],
  "shipping_method": 1,
  "send_shipping_notification": true,
  "address_to": { /* from order.shippingAddress */ }
}
```

**Security:** Printify API key stored encrypted at rest. Never return in any GraphQL query response. Never log. Use KMS or AWS Secrets Manager for storage.

---

## 6. Stripe Webhook — Backend Integration Notes

File: `app/api/webhooks/stripe/route.ts` (frontend-owned, implemented in Phase 2).

The webhook calls AppSync via `callAppSync()` (API_KEY auth). The following TODOs are marked inline with `// BACKEND NEEDED:` comments:

```
payment_intent.succeeded (type === 'product'):
  ✅ updateOrderStatus(orderId, 'confirmed')     ← Track 1
  🔲 Campaign attribution (increment orderCount) ← Phase 2+, log for now
  🔲 Inventory decrement                         ← Track 2 (attach to updateOrderStatus or separate mutation)
  🔲 Printify order trigger                      ← Track 3
  🔲 Stream notification on new order            ← Track 1 (3E above)

payment_intent.payment_failed (type === 'product'):
  ✅ updateOrderStatus(orderId, 'failed')         ← Track 1

payment_intent.succeeded (type === 'ticket'):
  ✅ registerForEventGlobal                       ← Existing Event Backend Handoff

payment_intent.succeeded (type === 'donation'):
  ✅ donateToEventGlobal                          ← Existing Event Backend Handoff
```

---

## 7. Environment Variables Needed

The following env vars are required by shop features (some may already exist):

| Var | Where used | Notes |
|-----|-----------|-------|
| `STRIPE_SECRET_KEY` | `create-payment-intent`, webhook | Already set |
| `STRIPE_WEBHOOK_SECRET` | `webhooks/stripe/route.ts` | Already set |
| `STRIPE_PLATFORM_FEE_PERCENT` | `create-payment-intent` | e.g. `"5"` for 5%. Defaults to `"0"` |
| `NEXT_PUBLIC_GRAPHQL_ENDPOINT` | All AppSync calls | Already set |
| `APPSYNC_API_KEY` | Webhook + REST route AppSync calls | Already set |
| `PRINTIFY_ENCRYPTION_KEY` | Tenant Printify API key storage | New — Track 3 |

---

## 8. Priority Order

```
Week 1 (Reunion MVP unblocked):
  ├── 3A. createOrder mutation + MongoDB orders collection
  ├── 3B. updateOrderStatus mutation
  ├── 3C. confirmOrderGlobal mutation
  ├── 3D. Price validation (getProductVariantPrice)
  └── 3E. Stream notification on new order (self-fulfilled)

Week 2 (Admin UI unlocked):
  ├── 4A. Product CRUD (createProduct, updateProduct, archiveProduct, assignProductToSpaces)
  ├── 4A. getHubProducts, getSpaceProducts
  ├── 4B. Campaign CRUD
  └── 4C. getHubOrders, getOrderDetail

Post-MVP:
  └── Track 3: Printify integration
```

---

## 9. Frontend Contact

All `// BACKEND NEEDED:` comments in the codebase are in:
- `app/api/stripe/create-payment-intent/route.ts` — price validation + createOrder call
- `app/api/webhooks/stripe/route.ts` — updateOrderStatus, inventory, stream notification, Printify trigger

When a resolver is ready, the frontend connection is typically 1–5 lines — the hooks and mutations are already written. Notify frontend to remove the `// BACKEND NEEDED:` stub and wire the real call.
