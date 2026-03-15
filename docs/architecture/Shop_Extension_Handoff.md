# BigTopa — Shop Core Extension + Unified Checkout Handoff
## Family Market MVP: Reunion Event Merch + Physical Goods

**Date:** March 14, 2026
**Project:** `C:\Users\gsbra\Documents\Apps\blending-space`
**Prerequisite reading:** `CLAUDE.md` (root), `docs/architecture/Codebase_Audit_Feb2026.md`, `docs/architecture/Stripe_Monetization_MVP_Handoff.md`
**Depends on:** Stripe Connect onboarding complete (Phase 3 of Stripe_Monetization_MVP_Handoff.md)

---

## 1. Product DNA — Read This First

Before touching code, understand where Shop lives in BigTopa's architecture. Getting this wrong creates tech debt that is hard to unwind.

### Fit — Shop is a Core Extension, Not a Core Module

BigTopa's architecture has three layers above the core:

```
┌─────────────────────────────────────────────────────────┐
│  MARKET PLUGINS  (e.g. Family Hub, Creator, Membership) │
├─────────────────────────────────────────────────────────┤
│  CORE EXTENSION MODULES                                 │
│  Shop │ Blog │ Gamification │ Scheduler │ Courses │ ... │  ← Shop lives here
├─────────────────────────────────────────────────────────┤
│  CORE PLATFORM (always on, every tenant)                │
│  Spaces │ Streams │ Meetups │ Marketing │ Monetization  │
│  Access and Security │ Participants                     │
└─────────────────────────────────────────────────────────┘
```

Marketing and Monetization are Core — but fully gated by tier.
Shop is a Core Extension — it activates only when the tenant's subscription tier includes it.

### Family Market — Tier Model

```
Tier 1  →  Core only
            (Spaces, Streams, Meetups, Participants, Access and Security)

Tier 2  →  Core + Marketing + Monetization
            (Full Stripe Connect, ticket selling, donations)

Tier 3  →  Core + Marketing + Monetization + Shop extension
            (Hub shop, product catalog, POD integration, space widgets)
```

Implication for code: FitContext surfaces Shop UI only when shopEnabled: true. For MVP, this flag returns true for all tenants so we can build and test. Phase 2 wires it to the real tier check — that should be a one-line change in FitContext, not a refactor across Shop components. Every Shop component must read from FitContext, never from a hardcoded flag.

### Flow — Products Down, Revenue Up

```
Hub Shop (master catalog)
  │
  ├── Products flow DOWN to spaces via widget assignment
  │     Community Space → shop widget (curated subset)
  │     Event Space → shop widget (event-specific products)
  │     Webinar → shop widget (featured items)
  │
  └── Revenue flows UP from wherever purchase happens
        Room purchase → Space revenue → Hub revenue dashboard
        Event landing page purchase → Event revenue → Hub revenue dashboard
```

This mirrors the existing content Flow pattern (MessageInheritance — source, link, breadcrumb). Shop uses the same hierarchy. Orders placed anywhere in the tenant's ecosystem roll up to the hub's revenue view.

---

## 2. What Already Exists — Do Not Rebuild

```
# Stripe Connect (tenant payment infrastructure)
app/[tenant]/[space]/[room]/settings/(hub)/monetize/page.tsx
  → Stripe Connect button stub — wired in Stripe_Monetization_MVP_Handoff.md Phase 3

# Unified checkout foundation (being built in parallel)
graphql/monetize.graphql.ts          → CREATE_PAYMENT_INTENT, CONFIRM_EVENT_ACCESS
hooks/api/useEventCheckout.ts        → initiateCheckout(), confirmAccess()
partials/organism/EventCheckout/     → BigTopaCheckout modal (extend, do not replace)

# Event form with ticket/donation data model
app/[tenant]/[space]/[room]/settings/(space)/events/partials/form/Form.schema.ts
  → ticketTiers[], donationsEnabled — already in Zod + AppSync

# FitContext (to be built — #1 priority per CLAUDE.md)
context/Fit.context.tsx              → shopEnabled: boolean field needed here
```

---

## 3. Unified Checkout — Extend, Not Replace

The BigTopaCheckout component being built for tickets and donations must be extended to support products from day one. The cart model changes from single-item to items[].

### 3A. Updated Order Data Model

Replace EventRegistration with a unified Order model. This is the single source of truth for all purchases — tickets, donations, and products.

```typescript
// New: types/order.types.ts
interface OrderItem {
  id: string;
  type: 'ticket' | 'donation' | 'product';

  // Ticket fields
  ticketTierId?: string;
  ticketTierName?: string;

  // Donation fields
  donorMessage?: string;

  // Product fields
  productId?: string;
  productName?: string;
  variantId?: string;
  variantLabel?: string;        // "Large / Black"
  fulfillmentType?: 'self' | 'printify' | 'digital';
  printifyProductId?: string;
  printifyVariantId?: number;

  // Common
  quantity: number;
  unitPrice: number;            // cents
  subtotal: number;             // cents
}

interface Order {
  _id: string;
  paymentIntentId: string;
  tenantId: string;
  spaceId?: string;
  spaceEventId?: string;
  items: OrderItem[];
  subtotal: number;             // cents
  platformFee: number;          // cents — optional, Phase 2
  shippingAddress?: ShippingAddress;
  attendeeInfo: { name: string; email: string };
  status: 'pending' | 'confirmed' | 'failed' | 'refunded';
  fulfillmentStatus: 'unfulfilled' | 'partial' | 'fulfilled';
  createdAt: string;
  confirmedAt?: string;
  printifyOrderId?: string;
}

interface ShippingAddress {
  name: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  zip: string;
  country: string;              // ISO 3166-1 alpha-2, default 'US'
}
```

### 3B. Updated createOrder resolver

Replaces createPaymentIntent. Accepts items[], validates prices server-side, creates unified PaymentIntent.

```graphql
input OrderItemInput {
  type: String!                 # 'ticket' | 'donation' | 'product'
  ticketTierId: String
  productId: String
  variantId: String
  donorMessage: String
  quantity: Int!
  unitPrice: Int!               # cents — validated server-side against DB price
}

input CreateOrderInput {
  tenantId: String!
  spaceEventId: String
  spaceId: String
  items: [OrderItemInput!]!
  attendeeInfo: AttendeeInfoInput!
  shippingAddress: ShippingAddressInput  # required if any item is physical or POD
}

createOrder(input: CreateOrderInput!): OrderResult!

type OrderResult {
  clientSecret: String!
  paymentIntentId: String!
  orderId: String!
}
```

Server-side price validation is mandatory. Never trust client-sent prices. Resolver must fetch each product/ticket from DB, verify unit prices, calculate subtotal, then create PaymentIntent with the verified total.

### 3C. Updated BigTopaCheckout component

Rename EventCheckout to BigTopaCheckout. Add cart state and shipping form.

```
partials/organism/BigTopaCheckout/
  BigTopaCheckout.component.tsx
  BigTopaCheckout.module.scss
  partials/
    CartSummary.component.tsx
    AttendeeForm.component.tsx      (existing)
    ShippingForm.component.tsx      NEW — shown when cart has physical or POD items
    PaymentStep.component.tsx       (existing Stripe Elements)
    OrderConfirmation.component.tsx
```

Shipping trigger logic:
```typescript
const requiresShipping = cart.items.some(
  item => item.fulfillmentType === 'self' || item.fulfillmentType === 'printify'
);
// Digital-only or ticket-only carts skip the shipping form
// Mixed carts (ticket + shirt) show the shipping form
```

Checkout flow:
```
Step 1: Cart review (items, quantities, subtotal)
Step 2: Attendee info (name, email)
Step 3: Shipping address — only if requiresShipping
Step 4: Stripe PaymentElement
Step 5: Confirmation (ticket codes + "your order will ship to X")
```

### 3D. Updated webhook handler

```typescript
case 'payment_intent.succeeded': {
  const pi = event.data.object as Stripe.PaymentIntent;
  const order = await getOrderByPaymentIntent(pi.id);

  await updateOrderStatus(pi.id, 'confirmed');

  for (const item of order.items) {
    if (item.type === 'ticket') {
      await grantEventAccess(order, item);
    }
    if (item.type === 'product' && item.fulfillmentType === 'printify') {
      await triggerPrintifyOrder(order, item);
    }
    if (item.type === 'product' && item.fulfillmentType === 'self') {
      await notifyTenantOfOrder(order, item);
    }
    if (item.type === 'product' && item.fulfillmentType === 'digital') {
      await sendDigitalDownloadLink(order, item); // Phase 2 stub
    }
  }

  await sendOrderConfirmationEmail(order);
  break;
}
```

---

## 4. Shop Extension Architecture

### 4A. FitContext — Add shopEnabled

```typescript
interface FitContext {
  spaceType: 'work' | 'community' | 'provider' | 'event';
  userRole: string;
  subscriptionTier: 'tier1' | 'tier2' | 'tier3';

  // Core module gates (fully gated — off at tier1)
  marketingEnabled: boolean;    // tier2+
  monetizationEnabled: boolean; // tier2+

  // Core Extension gates
  shopEnabled: boolean;         // tier3+ — MVP: always true, Phase 2: real tier check

  availableMeetups: { broadCast: boolean; meet: boolean; meetings: boolean; webinars: boolean };
}

// MVP — hardcoded true, replace in Phase 2
const shopEnabled = true; // TODO Phase 2: subscriptionTier === 'tier3'
```

### 4B. Hub Shop Module — Route Structure

```
app/[tenant]/[space]/[room]/settings/(hub)/shop/
  page.tsx
  partials/
    products/
      ProductList.component.tsx
      ProductForm.component.tsx
      ProductVariants.component.tsx
    printify/
      PrintifyConnect.component.tsx
      PrintifyImport.component.tsx
    orders/
      OrderList.component.tsx
      OrderDetail.component.tsx
```

Hub shop nav item only renders when shopEnabled:
```typescript
const { shopEnabled } = useFitContext();
{shopEnabled && <NavItem href="settings/shop" label="Shop" icon={faStore} />}
```

### 4C. Shop Widget — Space-Level Product Surface

```
partials/organism/ShopWidget/
  ShopWidget.component.tsx
  ShopWidget.module.scss
  partials/
    ProductCard.component.tsx
    CartDrawer.component.tsx    ← Slides in, triggers BigTopaCheckout
```

Three surfaces, same component:
```typescript
// Event landing page (public — member never enters space)
<ShopWidget eventId={eventId} context="event-landing" />

// Community Space interior
<ShopWidget spaceId={spaceId} context="community" />

// Event Space interior
<ShopWidget spaceId={spaceId} eventId={eventId} context="event-interior" />
```

Widget fetches only products assigned to this space or event — never the full hub catalog.

---

## 5. Product Data Model

### 5A. GraphQL schema additions

```graphql
enum ProductFulfillmentType { SELF PRINTIFY DIGITAL }
enum ProductStatus { DRAFT ACTIVE ARCHIVED }

type ProductVariant {
  id: String!
  label: String!
  sku: String
  price: Int!
  inventory: Int                # null = unlimited (POD or digital)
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
  tags: [String!]
  totalInventory: Int           # physical only
  printifyProductId: String
  printifyShopId: String
  assignedSpaces: [String!]!
  createdAt: String!
  updatedAt: String!
}

getHubProducts(tenantId: String!, status: ProductStatus): [Product!]!
getSpaceProducts(spaceId: String!, eventId: String): [Product!]!
createProduct(input: CreateProductInput!): Product!
updateProduct(id: String!, input: UpdateProductInput!): Product!
archiveProduct(id: String!): Product!
assignProductToSpaces(productId: String!, spaceIds: [String!]!): Product!
importPrintifyProducts(tenantId: String!, printifyProductIds: [String!]!): [Product!]!
```

### 5B. Product form — two creation paths

Manual (physical or digital): tenant fills form with name, description, images, price, variants. Variants for physical goods are tenant-defined (Adult S/M/L, Youth S/M, etc.) with per-variant price and inventory count.

Printify import flow:
```
1. Call getPrintifyCatalog() → show tenant's Printify products with Printify base costs
2. Tenant selects products and variants
3. Call importPrintifyProducts() → creates Product records with fulfillmentType: 'printify',
   variants pre-populated from Printify
4. Tenant sets their retail price — Printify base cost shown for reference only
```

---

## 6. Printify Integration

### 6A. Tenant connects their own Printify account

Tenant signs up at printify.com, gets an API key, enters it in BigTopa hub shop settings. BigTopa stores the key encrypted and uses it for all Printify API calls on behalf of that tenant.

Tenant additions on AppSync Tenant type:
```graphql
printifyApiKey: String          # encrypted at rest, never returned to frontend
printifyShopId: String
printifyConnected: Boolean!
```

### 6B. graphql/shop.graphql.ts (new file)

```typescript
import { gql } from "@type/gql";

export const GET_HUB_PRODUCTS = gql(`...`);
export const GET_SPACE_PRODUCTS = gql(`...`);
export const CREATE_PRODUCT = gql(`...`);
export const UPDATE_PRODUCT = gql(`...`);
export const ARCHIVE_PRODUCT = gql(`...`);
export const ASSIGN_PRODUCT_TO_SPACES = gql(`...`);

export const CONNECT_PRINTIFY = gql(`
  mutation ConnectPrintify($tenantId: String!, $apiKey: String!, $shopId: String!) {
    connectPrintify(tenantId: $tenantId, apiKey: $apiKey, shopId: $shopId) {
      success
      shopName
    }
  }
`);

export const GET_PRINTIFY_SHOPS = gql(`
  query GetPrintifyShops($tenantId: String!) {
    getPrintifyShops(tenantId: $tenantId) {
      id
      title
    }
  }
`);

export const GET_PRINTIFY_CATALOG = gql(`
  query GetPrintifyCatalog($tenantId: String!) {
    getPrintifyCatalog(tenantId: $tenantId) {
      id
      title
      images
      variants {
        id
        title
        price
        isAvailable
      }
    }
  }
`);

export const IMPORT_PRINTIFY_PRODUCTS = gql(`
  mutation ImportPrintifyProducts($tenantId: String!, $printifyProductIds: [String!]!) {
    importPrintifyProducts(tenantId: $tenantId, printifyProductIds: $printifyProductIds) {
      _id
      name
      fulfillmentType
      variants { id label price }
    }
  }
`);

export const GET_HUB_ORDERS = gql(`...`);
export const GET_ORDER_DETAIL = gql(`...`);
```

### 6C. Printify Lambda resolvers

```
resolvers/printify/
  connectPrintify.ts          → validate key, fetch shops, store encrypted
  getPrintifyShops.ts         → GET /v1/shops.json using tenant key
  getPrintifyCatalog.ts       → GET /v1/shops/{shopId}/products.json
  importPrintifyProducts.ts   → fetch products, map to BigTopa schema, create records
  triggerPrintifyOrder.ts     → called from Stripe webhook, POST /v1/shops/{shopId}/orders.json
```

triggerPrintifyOrder — called from Stripe webhook after payment confirmed:
```typescript
// POST https://api.printify.com/v1/shops/{shopId}/orders.json
// Body:
{
  external_id: order._id,
  line_items: [{ product_id, variant_id, quantity }],
  shipping_method: 1,
  send_shipping_notification: true,   // Printify emails buyer directly
  address_to: { /* from order.shippingAddress */ }
}
// Printify charges tenant's own Printify account directly
// BigTopa is not involved in the fulfillment cost
// Store printifyOrderId on Order record
```

### 6D. Printify webhook — order status (nice to have)

Register `POST /api/webhooks/printify/route.ts` in Printify dashboard.

Events to handle:
```
order:created             → fulfillmentStatus = 'in_production'
order:shipment:created    → store tracking number, notify buyer
order:shipment:delivered  → fulfillmentStatus = 'fulfilled'
```

---

## 7. New Hooks

```
hooks/api/
  useShop.ts       → getHubProducts, getSpaceProducts, createProduct, updateProduct,
                     archiveProduct, assignProductToSpaces
  usePrintify.ts   → connectPrintify, getPrintifyShops, getPrintifyCatalog,
                     importPrintifyProducts
  useOrders.ts     → getHubOrders, getOrderDetail
  useCart.ts       → client-side cart state only (no GraphQL, no persistence)
```

useCart.ts — ephemeral client state:
```typescript
interface CartState {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, qty: number) => void;
  clearCart: () => void;
  requiresShipping: boolean;    // derived
  total: number;                // derived, cents
}
```

---

## 8. MVP Build Order — Reunion Event

| # | What | Where | Blocks |
|---|---|---|---|
| 1 | Add shopEnabled to FitContext | context/Fit.context.tsx | All Shop UI |
| 2 | graphql/shop.graphql.ts | New file | All hooks |
| 3 | useCart.ts | hooks/api/ | Checkout, widget |
| 4 | Order data model (replace EventRegistration) | DB + types/order.types.ts | Webhook, checkout |
| 5 | createOrder resolver (replaces createPaymentIntent) | Lambda | Checkout |
| 6 | Update webhook handler for items[] | app/api/webhooks/stripe/route.ts | Fulfillment |
| 7 | Update BigTopaCheckout for cart + shipping | partials/organism/BigTopaCheckout/ | Purchase flow |
| 8 | Hub shop route + ProductList | settings/(hub)/shop/ | Product mgmt |
| 9 | Manual ProductForm (physical goods) | Hub shop partials | Reunion T-shirt |
| 10 | PrintifyConnect component | Hub shop partials | POD setup |
| 11 | connectPrintify + getPrintifyShops resolvers | Lambda | POD setup |
| 12 | getPrintifyCatalog resolver | Lambda | Import |
| 13 | PrintifyImport component | Hub shop partials | Import branded merch |
| 14 | importPrintifyProducts resolver | Lambda | Import |
| 15 | assignProductToSpaces | Hub shop + resolver | Widget display |
| 16 | ShopWidget component | partials/organism/ShopWidget/ | Space surface |
| 17 | Wire ShopWidget to event landing page | Event landing page | Reunion MVP live |
| 18 | triggerPrintifyOrder resolver | Lambda | POD fulfillment |
| 19 | Printify webhook handler | app/api/webhooks/printify/ | Order tracking (nice to have) |

Reunion MVP is live when: tenant has created a physical T-shirt (step 9) AND imported a Printify branded item (step 14), both assigned to the reunion Event Space (step 15), shop widget appears on the event landing page (step 17), and a buyer can purchase both in one checkout (step 7).

---

## 9. Architectural Rules — Do Not Deviate

- FitContext gate on everything — every Shop component checks useFitContext().shopEnabled. No hardcoded flags.
- Atomic Design — ShopWidget → organism/, ProductCard → molecules/, PriceTag and VariantPicker → atoms/
- GraphQL operations → graphql/shop.graphql.ts. Never inline queries in components.
- Hooks in hooks/api/ — useShop.ts, usePrintify.ts, useOrders.ts, useCart.ts
- Never trust client prices — createOrder resolver always fetches and validates prices from DB
- Printify API key encrypted at rest — never logged, never returned to frontend, never in GraphQL response
- Inline checkout always — BigTopaCheckout is a drawer/modal, never a page navigation
- Flow-aware product assignment — hub products flow down to spaces via explicit assignment. Never auto-inherit full catalog.
- SCSS modules + Tailwind hybrid — .module.scss for component-scoped styles
- TypeScript strict — zero any, explicit return types on exported functions

---

## 10. Phase 2 — Post-MVP (Scope, Not Implementation)

| Feature | What changes |
|---|---|
| Plan-gated Shop access | shopEnabled wired to subscriptionTier === 'tier3' in FitContext — one line |
| Platform fee on products | application_fee_amount in createOrder resolver — already stubbed |
| Digital product file delivery | sendDigitalDownloadLink() in webhook — stub exists |
| Printify order status tracking | Printify webhook — stub structure exists |
| Space-specific product pricing | assignedSpaces becomes [{ spaceId, priceOverride }] |
| Community space shop widget | Same ShopWidget, different context prop |
| Webinar shop surface | Same widget, different placement |
| Product analytics | Revenue per product, rolls up via Order.items |
| Shop in Super Admin | Port to app/admin/ when Super Admin is built |

---

## 11. Files Created or Modified

### New files:
```
graphql/shop.graphql.ts
hooks/api/useShop.ts
hooks/api/usePrintify.ts
hooks/api/useOrders.ts
hooks/api/useCart.ts
types/order.types.ts
types/product.types.ts
app/[tenant]/[space]/[room]/settings/(hub)/shop/page.tsx
app/[tenant]/[space]/[room]/settings/(hub)/shop/partials/products/ProductList.component.tsx
app/[tenant]/[space]/[room]/settings/(hub)/shop/partials/products/ProductForm.component.tsx
app/[tenant]/[space]/[room]/settings/(hub)/shop/partials/products/ProductVariants.component.tsx
app/[tenant]/[space]/[room]/settings/(hub)/shop/partials/printify/PrintifyConnect.component.tsx
app/[tenant]/[space]/[room]/settings/(hub)/shop/partials/printify/PrintifyImport.component.tsx
app/[tenant]/[space]/[room]/settings/(hub)/shop/partials/orders/OrderList.component.tsx
app/[tenant]/[space]/[room]/settings/(hub)/shop/partials/orders/OrderDetail.component.tsx
app/api/webhooks/printify/route.ts
partials/organism/BigTopaCheckout/BigTopaCheckout.component.tsx
partials/organism/BigTopaCheckout/BigTopaCheckout.module.scss
partials/organism/BigTopaCheckout/partials/CartSummary.component.tsx
partials/organism/BigTopaCheckout/partials/ShippingForm.component.tsx
partials/organism/BigTopaCheckout/partials/OrderConfirmation.component.tsx
partials/organism/ShopWidget/ShopWidget.component.tsx
partials/organism/ShopWidget/ShopWidget.module.scss
partials/organism/ShopWidget/partials/ProductCard.component.tsx
partials/organism/ShopWidget/partials/CartDrawer.component.tsx
resolvers/shop/createOrder.ts
resolvers/shop/confirmEventAccess.ts
resolvers/printify/connectPrintify.ts
resolvers/printify/getPrintifyShops.ts
resolvers/printify/getPrintifyCatalog.ts
resolvers/printify/importPrintifyProducts.ts
resolvers/printify/triggerPrintifyOrder.ts
```

### Modified files:
```
context/Fit.context.tsx
  → Add shopEnabled: boolean (MVP: true, Phase 2: tier check)

graphql/monetize.graphql.ts
  → Replace CREATE_PAYMENT_INTENT with CREATE_ORDER (items[] model)

hooks/api/useEventCheckout.ts
  → Update initiateCheckout() to use createOrder mutation

app/api/webhooks/stripe/route.ts
  → Update payment_intent.succeeded for items[] processing

docs/architecture/Stripe_Monetization_MVP_Handoff.md
  → Note: EventRegistration replaced by Order, createPaymentIntent replaced by createOrder
```
