# Front ↔ Backend Collaboration Doc

**Single source of truth for in-progress features requiring both frontend and backend work.**
Copy between repos after each update. Do not maintain two independent versions.

---

## How to Use

- **Frontend agent** writes to "Frontend Status" and "Backend Asks" sections
- **Backend agent** writes to "Backend Status" and resolves items in "Backend Asks"
- Both agents read "Architecture Decisions" before building

---

## 🗂 Backend Priority Queue (updated 2026-04-11)

| Priority | Work | Status |
|----------|------|--------|
| 1 | RSVP Form CRUD + formId migration | ✅ All live (prod) |
| 2 | Track 3 Printify (5 operations) | ✅ All live (prod 2026-04-04) |
| 3 | Track 4 Campaign attribution (2 operations) | ✅ All live (prod 2026-04-04) |
| 4 | Event activity feed | ✅ Backend + frontend both done |
| 5 | Printify — `getPrintifyShops` field mismatch (`shopId` vs `id`) | ✅ Fixed (prod 2026-04-06) |
| 6 | `getSpaceCampaigns` — Not Authorized + Printify catalog field names | ✅ Fixed (prod 2026-04-06) |
| 7 | `importPrintifyProducts` — importing full blueprint variants (1013), not shop variants | ✅ Fixed (prod 2026-04-06) |
| 8 | `getSpaceProducts` — add `@aws_lambda` directive alongside `@aws_api_key` in AppSync schema | ✅ Fixed (prod 2026-04-06) |
| 9 | `importPrintifyProducts` — upsert by `printifyProductId` instead of always inserting | ✅ Fixed (prod 2026-04-07) |
| 10 | `CreateCampaignInput.spaceId` — already in schema + model + Lambda. No backend change needed. | ✅ Already live |
| 11 | `createCampaign` Lambda — explicit `spaceId` mapping to guarantee it's written to Campaign document | ✅ Fixed (prod 2026-04-07) |
| 12 | `publishCampaign` — CastError: "Cast to embedded failed for value {...} at path 'deployments'" — Lambda writes deployment object in wrong shape for Mongoose subdocument | 🔴 **Bug** |
| 13 | **Photo Album** — 11 backend items: 2 schema changes, 2 MongoDB collections, 9 resolvers. Full spec in `## Photo Album` section below. Frontend is 100% complete and blocked on these. | ⏳ **Ready for Backend** |

---

## RSVP System

**Added:** 2026-03-30
**Frontend branch:** dev
**Backend branch:** (pending)

### Architecture Decisions

**Two distinct objects:**
- `RSVPForm` — the configured RSVP event (created by admin). Linked to SpaceEvent, Meetup, or Other.
- `RSVPResponse` — a user's answer (ATTENDING / DECLINED / MAYBE / PENDING) to a specific RSVPForm.

**Auth rule:** RSVPs are never anonymous on public spaces. Default: logged-in user required. Future: email verification, passcode, name match, CAPTCHA.

**Visibility:** Admin configures per RSVPForm — show on space interior, landing page, or both. Open (anyone in space) or Private (invited only).

**Pinned card:** RSVPCard pins above chat alongside the "Next Meetup" card. Also appears in EventFocusPanel right panel and on the landing page if enabled.

**Participant view:**
- Non-admin sees only current (open) RSVPs, not past
- RSVPCard shows "RSVP" CTA if not responded, "Confirmed" indicator if already responded
- "View List" on card opens full RSVP panel (details + respondent list) in right panel

**Admin view:**
- RSVP Tracker in library menu → right panel with list of all RSVPForms (current + past tabs)
- Create button → form to configure new RSVP
- Click any form → full panel with details + respondent list

---

### Backend Asks (Frontend → Backend)

#### [BLOCKING] getSpaceProducts — add @aws_lambda directive

**Date:** 2026-04-06

`getSpaceProducts` currently only has `@aws_api_key` in the AppSync schema. The `Product` type is shared with admin queries (Lambda auth path), so adding `@aws_api_key` to the `Product` type would break admin reads.

**Fix needed:** Add `@aws_lambda` alongside `@aws_api_key` on the `getSpaceProducts` query field in the schema:
```graphql
getSpaceProducts(spaceId: ID!, eventId: ID): [Product] @aws_api_key @aws_lambda
```

This allows authenticated users (Lambda auth) to reach the storefront query without routing through API_KEY. Until this is fixed, authenticated users see "Not Authorized" on all Product fields in the storefront.

---

#### [OPEN] RSVPForm CRUD

The existing `getEventRSVPs` / `updateEventRSVP` only handles responses. Need the form object itself.

```graphql
type RSVPForm {
  _id: ID!
  spaceId: ID!
  createdBy: ID!
  title: String!
  description: String
  targetType: RSVPTargetType!   # EVENT | MEETUP | OTHER
  targetId: ID                  # spaceEventId or meetupId if applicable
  targetLabel: String           # auto-filled from event/meetup name
  targetDate: AWSDateTime       # auto-filled from event/meetup date
  visibility: RSVPVisibility!   # SPACE | LANDING_PAGE | BOTH
  access: RSVPAccess!           # OPEN | PRIVATE
  status: RSVPFormStatus!       # ACTIVE | CLOSED | ARCHIVED
  pinned: Boolean!              # show above chat + focus panel
  responseCount: Int            # denormalized for display
  createdAt: AWSDateTime!
  updatedAt: AWSDateTime!
}

enum RSVPTargetType { EVENT  MEETUP  OTHER }
enum RSVPVisibility { SPACE  LANDING_PAGE  BOTH }
enum RSVPAccess    { OPEN  PRIVATE }
enum RSVPFormStatus { ACTIVE  CLOSED  ARCHIVED }

type Mutation {
  createRSVPForm(input: CreateRSVPFormInput!): RSVPForm!
  updateRSVPForm(input: UpdateRSVPFormInput!): RSVPForm!
  deleteRSVPForm(formId: ID!): String!
}

input CreateRSVPFormInput {
  spaceId: ID!
  title: String!
  description: String
  targetType: RSVPTargetType!
  targetId: ID
  targetLabel: String
  targetDate: AWSDateTime
  visibility: RSVPVisibility!
  access: RSVPAccess!
  pinned: Boolean
}

input UpdateRSVPFormInput {
  formId: ID!
  title: String
  description: String
  visibility: RSVPVisibility
  access: RSVPAccess
  pinned: Boolean
  status: RSVPFormStatus
}

type Query {
  getRSVPForms(spaceId: ID!, status: RSVPFormStatus): [RSVPForm!]!
  getRSVPForm(formId: ID!): RSVPForm!
}
```

#### [OPEN] RSVPResponse schema update

Current `updateEventRSVP` is scoped to `eventId`. Needs to accept `formId` instead so responses link to RSVPForm not just SpaceEvent.

```graphql
# Update existing mutation:
input EventRSVPInput {
  formId: ID!           # ← replace eventId with formId
  status: RSVPStatus!
}

# Responses should be queryable by formId:
type Query {
  getEventRSVPs(formId: ID!): [EventRSVP!]!   # ← replace eventId with formId
}
```

**No backward compatibility needed** — there are zero existing RSVP records in production. Clean replace, no data migration required.

#### [RESOLVED] Storage — MongoDB
Use MongoDB (same as all other event models — attendees, donors, etc.). NOT DynamoDB.
Suggested collections: `rsvp_forms`, `rsvp_responses`
Index `rsvp_forms` on `spaceId`. Index `rsvp_responses` on `formId` + `userId`.

---

### Frontend Status

| Component | Status |
|-----------|--------|
| GraphQL operations (getRSVPForms, createRSVPForm, etc.) | ✅ Done (dev) |
| `useRSVP` hook | ✅ Done (dev) |
| RSVPTracker panel (library menu → right panel) | ✅ Done (dev) |
| RSVPCard (pinned above chat) | ✅ Done (dev) |
| RSVPCard in EventFocusPanel | ✅ Done (dev) |
| Create RSVP form (admin) | ✅ Done (dev) |
| Full RSVP detail panel (edit + respondent list) | ✅ Done (dev) |
| RSVPCard on event landing page | 🔲 Pending landing page build |

---

### Backend Status

| Item | Status |
|------|--------|
| `getEventRSVPs(eventId)` | ✅ Live (prod) |
| `updateEventRSVP` | ✅ Live (prod) |
| `createRSVPForm` | ✅ Live (prod) |
| `getRSVPForms` | ✅ Live (prod) |
| `getRSVPForm` | ✅ Live (prod) |
| `updateRSVPForm` | ✅ Live (prod) |
| `deleteRSVPForm` | ✅ Live (prod) |
| RSVPResponse → formId migration | ✅ Live (prod) — `updateEventRSVP` + `getEventRSVPs` accept both `formId` and `eventId` |

---

## Activity Feed

**Added:** 2026-03-30

### Backend Status
| Item | Status |
|------|--------|
| `getEventActivity(spaceId)` | ✅ Live (prod) |

### Frontend Status
| Component | Status |
|-----------|--------|
| GraphQL operation `GET_EVENT_ACTIVITY` | ✅ Done (dev) |
| Activity section in EventFocusPanel | ✅ Done (dev) — renders when items present |

---

## Stripe Connect

### Backend Status
| Item | Status |
|------|--------|
| `createStripeConnectAccount` | ✅ Live |
| `getStripeConnectOnboardingLink` | ✅ Live |
| `getStripeConnectStatus` | ✅ Live |
| `disconnectStripeConnect` | ✅ Live (prod 2026-03-30) |

### Frontend Status
| Item | Status |
|------|--------|
| Connect onboarding UI | ✅ Done |
| Disconnect button | ✅ Done |

---

## Event CRUD (AppSync Resolvers)

### Backend Status
| Item | Status |
|------|--------|
| CDK schema sync (`configJson`) | ✅ Done — in CDK schema, no manual edits needed |
| `editASpaceEvent` resolver | ✅ Live — accepts configJson, persists to MongoDB |
| `deleteSpaceEvent` resolver | ✅ Live |
| `registerForEventGlobal` | ✅ Live |
| `donateToEventGlobal` | ✅ Live |
| `getEventRegistrations` | ✅ Live |
| `getEventDonations` | ✅ Live |
| `confirmEventAccessGlobal` | ✅ Live — verifies Stripe, persists record, sends SES email |
| `getASpaceEventGlobal` | ✅ Live — returns configJson + live attendeeCount/totalDonations |
| `getSpaceEventBySlugGlobal` | ✅ Live |

> Note: Storage is MongoDB, not DynamoDB. All event/attendee/donor data is in MongoDB Atlas (`production_space_messaging`).

---

## Shop Extension

**Added:** 2026-04-04
**Backend branch:** master (dev deployed)

### ✅ All urgent items resolved (2026-04-04)

`registerForEventGlobal`, `donateToEventGlobal`, `getSpaceProducts`, and `getSpaceCampaigns` all have `@aws_api_key`. No blocking issues remain.

> **Note (2026-04-04):** Do NOT add `@aws_api_key` to type definitions (`type Product`, `type ShopCampaign`, etc.). Directive on the type is exclusive — it locks out Lambda-auth requests, breaking admin queries. Only add `@aws_api_key` to the query/mutation field itself.

---

### Architecture Decisions

**Two Lambdas handle shop operations:**
- `BigtopaAdministration` — admin ops (Product CRUD, Campaign CRUD, Order queries). Uses Lambda default auth. `tenantId` comes from GraphQL args (not headers) for read queries.
- `GlobalBigtopaAPIsLambda` — public/checkout ops (`createOrder`, `updateOrderStatus`, `confirmOrderGlobal`, `getSpaceProducts`, `getProductVariantPrice`). Uses `@aws_api_key`.

**Auth directives:**
- Admin ops: no directive (Lambda default)
- Public/storefront ops: `@aws_api_key`
- Do NOT add `@aws_cognito_user_pools` — it's not a configured auth mode (see `back-front-kt.md`)

**Price validation:** `createOrder` validates all product prices server-side against MongoDB. Client-submitted prices are ignored for `product` type items.

**Enum values are UPPERCASE** in both MongoDB and GraphQL: `SELF`, `PRINTIFY`, `DIGITAL`, `DRAFT`, `ACTIVE`, `INACTIVE`, `ARCHIVED`.

**`ProductStatus` enum** — `INACTIVE` was added as a 4th value. Backend needs to add it to AppSync schema and Mongoose enum: `DRAFT | ACTIVE | INACTIVE | ARCHIVED`. Semantics: DRAFT = unpublished, ACTIVE = live, INACTIVE = temporarily hidden (admin-reversible), ARCHIVED = retired. `SOLD_OUT` is a derived display state computed from variant inventory — not stored.

**`createCampaign` Lambda — spaceId not being persisted (suspected, 2026-04-07):** Every campaign created from space-level UI appears in the hub campaign list as "Hub-wide" (spaceId: null), regardless of the `spaceId` value sent in the `CreateCampaignInput`. The frontend is confirmed sending the correct MongoDB ObjectId as `spaceId` (verified by inspecting the mutation payload). The backend Lambda likely receives `spaceId` but does not write it to the Campaign MongoDB document. **Fix needed:** In the `createCampaign` Lambda handler, ensure `spaceId: input.spaceId` is included when constructing the new Campaign document. After fix, `getSpaceCampaigns(spaceId)` should return campaigns created for that space.

**`CreateCampaignInput.spaceId` (resolved 2026-04-07):** `spaceId` was already in the schema and has been since launch — no backend change was needed. Root cause of space campaigns saving as hub-wide was a frontend bug: the form referenced an undefined `defaultSpaceId` variable and the scope `<select>` had no matching option, so it always submitted `""`. Fixed: scope UI removed, `forcedSpaceId` prop sets spaceId on create, `UpdateCampaignInput` strips `tenantId`/`spaceId` (which ARE rejected on update — immutable after create). Frontend also needed `yarn compile` to pick up `spaceId` in local codegen types.

**`UpdateProductInput` schema gap (found in testing 2026-04-04):** The frontend strips `tenantId` and `status` from update calls since `UpdateProductInput` rejects them. Backend needs to add `status` and `images` fields to `UpdateProductInput` so admins can change product status via the form and upload images on edit. Until then, status changes use the list's Deactivate/Reactivate buttons (separate `updateProduct` call with only `{ status }`), and image edits require a new create.

```graphql
# @aws_api_key on types — rule confirmed in testing (2026-04-04):
# Types returned ONLY by @aws_api_key operations → safe to add both @aws_lambda @aws_api_key
# Types returned by BOTH Lambda-auth admin AND public API_KEY ops → do NOT add to type, only to operation
# OrderResult is only returned by createOrder (@aws_api_key) → safe to annotate the type:
type OrderResult @aws_lambda @aws_api_key {
  clientSecret: String
  paymentIntentId: String
  orderId: String
}

# ConfirmOrderResult fix (2026-04-04):
# Cannot add @aws_api_key to OrderItem — it's also used by getHubOrders (Lambda auth admin).
# Solution: dedicated ConfirmedOrderItem @aws_api_key type used only by ConfirmOrderResult.
# Frontend: update ConfirmOrderResult.items type from OrderItem[] → ConfirmedOrderItem[].
type ConfirmedOrderItem @aws_api_key {
  type: String!
  productName: String
  variantLabel: String
  fulfillmentType: String
  quantity: Int!
  unitPrice: Int!
  subtotal: Int!
}

type ConfirmOrderResult @aws_api_key {
  orderId: String!
  status: String!
  fulfillmentStatus: String!
  items: [ConfirmedOrderItem!]!
}

# Add to UpdateProductInput:
input UpdateProductInput {
  # existing fields...
  status: ProductStatus        # ← add
  images: [String]             # ← add
}

# New mutation — hard delete, DRAFT products only:
type Mutation {
  deleteProduct(id: String!): DeletedProduct!
}
type DeletedProduct { _id: String! }

# New field on SpaceEvent document:
type SpaceEvent {
  # existing fields...
  shopCampaignIds: [String]    # ← add: campaign IDs shown on event landing page
}

# New for campaign attribution (Track 4):
type CampaignView {
  campaignId: String!
  userId: String
  sourceType: String!          # "space" | "room" | "meetup" | "email" | "external"
  sourceId: String             # spaceId | roomId | meetupId
  ref: String                  # raw ?ref= param from URL
  viewedAt: AWSDateTime!
}

input RecordCampaignViewInput {
  campaignId: String!
  userId: String
  sourceType: String!
  sourceId: String
  ref: String
}

type Mutation {
  recordCampaignView(input: RecordCampaignViewInput!): CampaignView! @aws_api_key
}

type Query {
  getCampaignViews(campaignId: String!): [CampaignView!]!
}

# campaignCount on product responses — denormalized count of campaigns the product appears in:
type Product {
  # existing fields...
  campaignCount: Int           # ← add to getHubProducts + getSpaceProducts response
}
```

---

### Backend Status

| Item | Track | Status |
|------|-------|--------|
| `createOrder` | 1 | ✅ Live (dev) |
| `updateOrderStatus` | 1 | ✅ Live (dev) |
| `confirmOrderGlobal` | 1 | ✅ Live (dev) |
| Server-side price validation | 1 | ✅ Live (dev) |
| `createProduct` | 2 | ✅ Live (dev) |
| `updateProduct` | 2 | ✅ Live (dev) |
| `archiveProduct` | 2 | ✅ Live (dev) |
| `assignProductToSpaces` | 2 | ✅ Live (dev) |
| `getHubProducts` | 2 | ✅ Live (dev) |
| `getSpaceProducts` (`@aws_api_key`) | 2 | ✅ Live (dev) |
| `getProductVariantPrice` | 2 | ✅ Live (dev) |
| `createCampaign` | 2 | ✅ Live (dev) |
| `updateCampaign` | 2 | ✅ Live (dev) |
| `deleteCampaign` | 2 | ✅ Live (dev) |
| `publishCampaign` | 2 | ✅ Live (dev) |
| `getHubCampaigns` | 2 | ✅ Live (dev) |
| `getSpaceCampaigns` (`@aws_api_key`, GlobalLambda) | 2 | ✅ Live (prod 2026-04-04) |
| `getHubOrders` | 2 | ✅ Live (prod) |
| `getOrderDetail` | 2 | ✅ Live (prod) |
| `deleteProduct(id)` — hard delete, DRAFT only, returns `{ _id }` | 2 | ✅ Live (prod 2026-04-04) |
| `event.shopCampaignIds: [String]` — SpaceEvent document + input | 2 | ✅ Live (prod 2026-04-04) |
| `campaignCount` on Product — in `getHubProducts` + `getSpaceProducts` | 2 | ✅ Live (prod 2026-04-04) |
| `UpdateProductInput` — `status` + `images` (were already present) | 2 | ✅ Live (prod) |
| `pickupAvailable: Boolean` on Product — schema + Mongoose + CreateProductInput + UpdateProductInput + all product query responses | 2 | ✅ Live (prod 2026-04-04) |
| `getCampaignViews(campaignId)` — admin query, returns all views sorted newest first | 4 | ✅ Live (prod 2026-04-04) |
| `recordCampaignView(input)` — `@aws_api_key` public mutation, logs to CampaignView collection | 4 | ✅ Live (prod 2026-04-04) |
| `connectPrintify(tenantId, apiKey, shopId)` — validates key + stores on tenant | 3 | ✅ Live (prod 2026-04-04) |
| `getPrintifyShops(tenantId)` — list shops from Printify account | 3 | ✅ Live (prod 2026-04-04) |
| `getPrintifyCatalog(tenantId, shopId, page, limit)` — paged product list from Printify shop | 3 | ✅ Live (prod 2026-04-04) |
| `importPrintifyProducts(tenantId, spaceId, printifyProductIds)` — creates DRAFT Product records (fulfillmentType=PRINTIFY) | 3 | ✅ Live (prod 2026-04-04) |
| `triggerPrintifyOrder(orderId)` — submits PRINTIFY line items to Printify, stores printifyOrderId | 3 | ✅ Live (prod 2026-04-04) |

---

### Optional Pickup / Shipping Choice (2026-04-04)

**Use case:** Event organizer sells t-shirts. Attendees pick up at the event; non-attendees or post-event buyers need shipping. Same product, buyer decides at checkout.

**Model:** Add `pickupAvailable: Boolean` to `Product`. Only meaningful for `SELF` fulfillment. Controls whether buyer gets a delivery choice at checkout.

| fulfillmentType | pickupAvailable | Checkout behavior |
|---|---|---|
| PRINTIFY | n/a | Always ships |
| DIGITAL | n/a | Never ships |
| SELF | false (default) | Shipping required |
| SELF | true | Buyer chooses: Pick up at event OR Ship to me |

**Checkout step flow:**
```
cart → attendee → [delivery choice — if any SELF item in cart]
     → [shipping form — only if buyer chose "ship to me"]
     → payment → confirmation
```

**Backend asks:**
```graphql
# Add to Product type and all query responses (getHubProducts, getSpaceProducts):
type Product {
  pickupAvailable: Boolean   # default false
}

# Add to inputs:
input CreateProductInput {
  pickupAvailable: Boolean
}
input UpdateProductInput {
  pickupAvailable: Boolean
}
```

**Frontend:** `DeliveryStep` component built and wired. `pickupAvailable` stubbed as optional (`?: boolean`) in `Product` type — frontend treats `undefined` as `false` (shipping required) until backend ships the field. Admin checkbox "Allow event pickup" added to `ProductForm` (visible only when fulfillmentType = SELF).

---

### Track 3 — Printify Integration (2026-04-04)

**Root cause resolved (2026-04-06):** `connectPrintify` was saving credentials correctly all along. `getPrintifyShops` was failing with `FieldUndefined: Field 'id'` because the schema had `shopId` but frontend queried `id`. Backend renamed to `id` in schema + Lambda response. All 5 Printify operations are fully wired pipeline resolvers.

#### 🔴 Bug: `importPrintifyProducts` always creates new products — should upsert (2026-04-06)

Every call to `importPrintifyProducts` inserts a new `Product` document even if a product with the same `printifyProductId` already exists for this tenant. Reimporting the same Printify product creates duplicates.

**Fix needed:** Upsert by `printifyProductId`. If a Product with `printifyProductId == X` already exists for this tenant, update its name, description, images, basePrice, and variants instead of inserting. Do NOT change `status` — an already-published product should stay published after a reimport.

**Expected behavior:**
- Admin selects 10 products (5 new + 5 already imported) → clicks Import
- 5 new → created as DRAFT
- 5 existing → updated in place (name/description/images/basePrice/variants snapshotted from Printify at import time)
- Result: 10 products total, no duplicates
- Prices from Printify catalog are live at browse time, but are **snapshotted** when imported — they do NOT auto-sync to the hub catalog. Admin controls when prices update by choosing to reimport.

**Frontend (2026-04-06):** Catalog shows an "Imported" badge on products already in the hub catalog (informational only — they can still be selected for reimport to sync latest prices/variants).

---

#### 🔴 Bug: `importPrintifyProducts` imports full blueprint variants (2026-04-06)

After importing a product, it has 1013 variants — the full Printify blueprint variant count across all colors/sizes globally, not the variants configured for this shop.

`importPrintifyProducts` should only import variants that belong to the specific `printifyProductId` within this shop (i.e. the variants returned by `getPrintifyCatalog` for this shop), with prices set for this shop. The frontend sends the correct `printifyProductIds` array — the scoping to shop variants needs to happen in the Lambda.

**Flow:**
1. Admin connects Printify account in hub settings → `connectPrintify` stores API key + shopId on tenant
2. Admin browses Printify catalog → `getPrintifyCatalog` returns paged product list
3. Admin selects products to import → `importPrintifyProducts` creates BigTopa `Product` records with `fulfillmentType: PRINTIFY` and `printifyProductId` / `printifyVariantId` populated
4. Products then flow through the normal hub catalog → space store → checkout
5. After payment confirmation, `triggerPrintifyOrder` submits the order to Printify for production + direct shipping to customer

**Key data model notes:**
- `ProductVariant.printifyVariantId: Int` — already in schema, maps to Printify's variant ID
- `Product.printifyProductId: String` and `Product.printifyShopId: String` — already in schema
- `fulfillmentType: PRINTIFY` — already in enum
- Printify handles shipping directly — `requiresShipping` always true, no pickup option
- Printify webhook → `updateOrderStatus` when production complete / shipped

**Frontend stubs already exist:**
- `PrintifyConnect.component.tsx` — connect UI shell (needs `connectPrintify` + `getPrintifyShops` wired)
- `PrintifyImport.component.tsx` — import UI shell (needs `getPrintifyCatalog` + `importPrintifyProducts` wired)

**Backend asks — schema:**
```graphql
type PrintifyShop {
  shopId: String!
  title: String!
}

type PrintifyCatalogProduct {
  printifyProductId: String!
  title: String!
  description: String
  images: [String]
  variants: [PrintifyCatalogVariant]
}

type PrintifyCatalogVariant {
  printifyVariantId: Int!
  title: String!
  price: Int!   # cents
}

type Mutation {
  connectPrintify(tenantId: String!, apiKey: String!, shopId: String!): Boolean! @aws_lambda
  importPrintifyProducts(tenantId: String!, spaceId: String, printifyProductIds: [String!]!): [Product!]! @aws_lambda
  triggerPrintifyOrder(orderId: String!): Boolean! @aws_lambda
}

type Query {
  getPrintifyShops(tenantId: String!): [PrintifyShop!]! @aws_lambda
  getPrintifyCatalog(tenantId: String!, shopId: String!, page: Int, limit: Int): [PrintifyCatalogProduct!]! @aws_lambda
}
```

---

### Shop Hierarchy (confirmed 2026-04-04)

```
Tenant (Hub)
  ├── Full product catalog + admin — app/[tenant]/shop (standalone, outside room layout)
  │     └── All hub products live here. Admins create/manage all products at this level.
  └── Space
        ├── Admin right panel: select active hub products → assign to space store
        │     Manage space-level campaigns (can also create hub-wide campaigns)
        ├── Member right panel: space storefront (role-based view toggle, same route)
        └── Room / Meetup
              └── Admins pin hub or space campaigns to stream
                    Campaign rich links shareable anywhere (stream, email, external)
```

**Campaign scope:**
- `spaceId: null` = tenant-wide (available everywhere)
- `spaceId: string` = space-scoped (available in that space + its rooms/meetups)
- Both levels can be created by admins at the respective level

**Event landing page shop sections:**
- Tickets tab in event settings has a "Campaign Sections" block below ticket tiers
- Admin selects one or more campaigns to display inline on the public event page
- `event.shopCampaignIds: string[]` — MVP: array of campaign IDs on event document (backend needs to add this field)
- Frontend renders each as a campaign card section on the event landing page

**Campaign attribution:** each campaign has a rich link `/[tenant]/shop/campaign/[id]?ref=[source]`.
- `ref` = sourceType:sourceId (e.g. `space:abc123`, `email:xyz`, `external`)
- Authenticated arrival → redirect to space context if campaign has sourceContext space
- Unauthenticated + public product → lands on tenant storefront (`[tenant]/shop`)
- Backend needs `recordCampaignView` mutation + `getCampaignViews` query (Track 4)

**Copy Link / context menu:**
- Admin list views (campaigns, products) → kebab menu includes "Copy Link"
- Campaign/product cards → "Copy Link" button
- Link format: `/[tenant]/shop/campaign/[id]` or `/[tenant]/shop/product/[id]`

**Space product assignment:** calls existing `assignProductToSpaces` mutation — admin selects from active hub catalog, not creating new products.

### Frontend Status

| Item | Status |
|------|--------|
| Products tab — list, create, archive, publish | ✅ Done |
| Campaigns tab — list, create, copy link, view count | ✅ Done |
| Orders tab — list | ✅ Done |
| Tenant-level shop page (`[tenant]/shop`) | ✅ Done |
| Space shop admin — assign products from hub catalog | ✅ Done (dev) |
| Space shop admin — space-level campaigns | ✅ Done (dev) |
| Printify connect UI (API key + shop ID) | ✅ Done (dev) |
| Printify catalog browse + import | ✅ Done (dev) |
| Campaign rich link page (`[tenant]/shop/campaign/[id]`) | ✅ Done (dev) |
| Campaign attribution — `recordCampaignView` on page load | ✅ Done (dev) |
| Campaign view count in admin list | ✅ Done (dev) |
| Room/meetup campaign — share rich link to stream | ✅ Done (dev) |
| Event landing page — Swag Shop tab (campaign-based) | ✅ Done (dev) |
| Event landing page — RSVP card | 🔲 Not started |

---

## Photo Album

**Added:** 2026-04-09
**Frontend branch:** feature/photo-album
**Frontend Status:** All phases complete (Phases 1–5) — types, GraphQL stubs, hooks, Space Album UI, GalleryViewer, stream integration, event landing page gallery section. All operations backend-blocked; UI renders stub/empty state until resolvers are live.
**Backend Status:** Not started.

### Architecture Decisions

- Photos belong to a space (`spaceId` + `tenantId`). One implicit album per space — no explicit album create operation.
- First `addPhotosToAlbum` call creates the album record if it does not exist.
- Gallery = curated ordered subset of photo `_id`s from the space album. `isPublished: true` = shareable + stream-pinnable.
- Upload to S3 is handled client-side via `uploadImageByPath()` (existing utility). Backend receives `url` + `blurhash` only — it does NOT handle the S3 upload.
- `participantAccess.addingToAlbum` and `participantAccess.creatingGallery` are stored on the existing `Space.hubSettingInfo.settings.participantAccess` object. Extend that object, do not create a new collection.
- `albumEnabled: Boolean` field needed on the Space type — controls whether the Photo Album nav item appears for that space.

### Architecture Note — Gallery Rich Link Route

The rich link URL `/[tenant]/gallery/[id]` sits outside the `[tenant]/[space]/[room]` hierarchy. Frontend will need a standalone Next.js page at `app/[tenant]/gallery/[id]/page.tsx` with its own layout (no room shell). This route is Phase 2+ for the frontend.

**Backend requirement:** `getGallery(galleryId)` must be accessible without a `spaceId`/`roomId` in context (Lambda auth only — no room context needed). The resolver should accept `galleryId` only.

### MongoDB Collections Needed

| Collection | Description |
|------------|-------------|
| `space_photos` | Individual photo records — one doc per photo |
| `space_galleries` | Gallery records — `photoIds` is an ordered array of `space_photos._id` values |

`space_albums` is not needed as a separate collection — album is just the full set of `space_photos` for a given `spaceId`.

### Schema Changes Needed

```graphql
# 1. Extend Space type with albumEnabled field:
type Space {
  # existing fields...
  albumEnabled: Boolean   # default false — space admin enables Photo Album via settings toggle
}

# 2. Extend ParticipantAccess type with album permission fields:
type ParticipantAccess {
  # existing fields: creatingRoom, invitingParticipants, publishingPosts, libraryCollection
  addingToAlbum: String    # RoleType minimum — e.g. "Member"
  creatingGallery: String  # RoleType minimum — e.g. "Organizer"
}

# 3. New Photo type:
type Photo {
  _id: ID!
  spaceId: ID!
  tenantId: ID!
  url: String!
  blurhash: String
  caption: String
  uploadedBy: ID!
  uploadedAt: AWSDateTime!
  status: String!   # "active" | "deleted"
}

# 4. New SpaceAlbum type:
type SpaceAlbum {
  spaceId: ID!
  tenantId: ID!
  photoCount: Int!
  photos: [Photo!]!
}

# 5. New Gallery type:
type Gallery {
  _id: ID!
  spaceId: ID!
  tenantId: ID!
  name: String!
  description: String
  coverPhotoId: ID
  photoIds: [ID!]!
  isPublished: Boolean!
  deployments: [GalleryDeployment]
  landingPageConfig: GalleryLandingPageConfig
  createdBy: ID!
  createdAt: AWSDateTime!
  updatedAt: AWSDateTime!
}

type GalleryDeployment {
  _id: ID!
  channel: String!       # "stream" | "landing_page" | "email" | "external"
  channelId: String
  channelLabel: String
  deployedAt: AWSDateTime!
  viewCount: Int
}

type GalleryLandingPageConfig {
  position: String!      # "before" | "after"
  relativeTo: String!    # "overview" | "schedule" | "tickets" | "attendees" | "shop"
  autoplay: Boolean!
  transition: String!    # "fade" | "slide" | "none"
  speed: Int!            # milliseconds
  layout: String!        # "grid" | "masonry" | "carousel"
}
```

### Backend Asks

**1. `addPhotosToAlbum` mutation**

```graphql
input PhotoInput {
  url: String!
  blurhash: String
  caption: String
  uploadedBy: ID!
}

type Mutation {
  addPhotosToAlbum(spaceId: ID!, tenantId: ID!, photos: [PhotoInput!]!): [Photo!]! @aws_lambda
}
```

Resolver: insert one `space_photos` doc per photo with `spaceId`, `tenantId`, `status: "active"`, `uploadedAt: now`. Return inserted docs.

---

**2. `deletePhoto` mutation**

```graphql
type Mutation {
  deletePhoto(photoId: ID!): Boolean! @aws_lambda
}
```

Resolver: set `space_photos[photoId].status = "deleted"`. Do NOT hard-delete — photos may be referenced in galleries.

---

**3. `getSpaceAlbum` query**

```graphql
type Query {
  getSpaceAlbum(spaceId: ID!): SpaceAlbum! @aws_lambda
}
```

Resolver: query `space_photos` where `spaceId = $spaceId AND status = "active"`, sorted by `uploadedAt DESC`. Wrap in `SpaceAlbum { spaceId, tenantId, photoCount, photos }`.

---

**4. `getSpaceGalleries` query**

```graphql
type Query {
  getSpaceGalleries(spaceId: ID!, publishedOnly: Boolean): [Gallery!]! @aws_lambda
}
```

Resolver: query `space_galleries` where `spaceId = $spaceId`. If `publishedOnly: true`, additionally filter `isPublished: true`. Sorted by `createdAt DESC`. Stream uses `publishedOnly: true` to find gallery cards.

---

**5. `getGallery` query**

```graphql
type Query {
  getGallery(galleryId: ID!): Gallery! @aws_lambda
}
```

Resolver: fetch `space_galleries[galleryId]`. Inline-populate `Photo` details for each `photoId` so the viewer doesn't need a second query. Must work without `spaceId`/`roomId` in context (supports standalone gallery rich link route).

---

**6. `createGallery` mutation**

```graphql
type Mutation {
  createGallery(
    spaceId: ID!
    tenantId: ID!
    name: String!
    description: String
    photoIds: [ID!]!
    coverPhotoId: ID
  ): Gallery! @aws_lambda
}
```

Resolver: insert one `space_galleries` doc. `isPublished: false` by default. `photoIds` is ordered — preserve insertion order.

---

**7. `updateGallery` mutation**

```graphql
input UpdateGalleryInput {
  name: String
  description: String
  photoIds: [ID!]
  coverPhotoId: ID
  landingPageConfig: GalleryLandingPageConfigInput
}

input GalleryLandingPageConfigInput {
  position: String!
  relativeTo: String!
  autoplay: Boolean!
  transition: String!
  speed: Int!
  layout: String!
}

type Mutation {
  updateGallery(galleryId: ID!, input: UpdateGalleryInput!): Gallery! @aws_lambda
}
```

Resolver: partial update — only overwrite provided fields. `updatedAt: now`.

---

**8. `deleteGallery` mutation**

```graphql
type Mutation {
  deleteGallery(galleryId: ID!): Boolean! @aws_lambda
}
```

Resolver: hard-delete `space_galleries` doc.

---

**9. `publishGallery` mutation**

```graphql
type Mutation {
  publishGallery(galleryId: ID!, isPublished: Boolean!): Gallery! @aws_lambda
}
```

Resolver: set `space_galleries[galleryId].isPublished = isPublished`. `updatedAt: now`. When `isPublished: true`, gallery becomes queryable via `getSpaceGalleries(spaceId, publishedOnly: true)`.

### Frontend Status

| Component | Status |
|-----------|--------|
| `types/album.types.ts` + `GalleryEventConfig` | ✅ Done (feature/photo-album) |
| `constants/featureKeys.ts` — album keys | ✅ Done (feature/photo-album) |
| `context/Fit.context.tsx` — `photoAlbumEnabled` | ✅ Done (feature/photo-album) |
| `graphql/album.graphql.ts` — all 9 operations stubbed | ✅ Done (feature/photo-album) |
| `hooks/api/useAlbum.ts` | ✅ Done (feature/photo-album) |
| `hooks/api/useGallery.ts` | ✅ Done (feature/photo-album) |
| Album route (`app/[tenant]/[space]/[room]/album/`) | ✅ Done (feature/photo-album) |
| `AlbumBrowser`, `GalleryList`, `PhotoUploader`, `GalleryEditor`, `AlbumSettings` | ✅ Done (feature/photo-album) |
| `GalleryViewer` — dual nav, keyboard, fade animation | ✅ Done (feature/photo-album) |
| `GalleryThumbnailStrip` — scroll-into-view on active | ✅ Done (feature/photo-album) |
| `@sidemenu` — `AlbumSidemenu` swap on album route | ✅ Done (feature/photo-album) |
| `StreamGalleryCard` — stream pin card | ✅ Done (feature/photo-album) |
| `GalleryLinkNode` (TipTap) + `GalleryRichLinkCard` | ✅ Done (feature/photo-album) |
| `EventCenterPanel` — gallery cards in event stream | ✅ Done (feature/photo-album) |
| `EventGallery` — inline section on landing page with lightbox | ✅ Done (feature/photo-album) |
| `EventLandingConfig.gallery` + form admin UI | ✅ Done (feature/photo-album) |

### Backend Status

| Item | Status |
|------|--------|
| `Space.albumEnabled` field | ⏳ Queued |
| `ParticipantAccess.addingToAlbum` + `creatingGallery` | ⏳ Queued |
| `addPhotosToAlbum` mutation | ⏳ Queued |
| `deletePhoto` mutation | ⏳ Queued |
| `getSpaceAlbum` query | ⏳ Queued |
| `getSpaceGalleries` query | ⏳ Queued |
| `getGallery` query | ⏳ Queued |
| `createGallery` mutation | ⏳ Queued |
| `updateGallery` mutation | ⏳ Queued |
| `deleteGallery` mutation | ⏳ Queued |
| `publishGallery` mutation | ⏳ Queued |

