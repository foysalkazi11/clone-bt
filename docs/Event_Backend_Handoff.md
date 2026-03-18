# Event Space — Backend Handoff

**Date:** 2026-03-16
**Frontend Branch:** `pc_mar14_event_ux_dev` (merged to `dev`)
**Backend Repo:** https://github.com/Blenda101/blending_messaging_app
**Frontend Repo:** blending-space

---

## Executive Summary

**Context:** BigTopa has 4 space types — Work, Community, Provider, and **Event**. An Event Space is a regular Space with `spaceType: "event"`. Space CRUD already works. What's new is the **event-specific features** built on top: landing page, ticketing, registration, schedule, donations, and event configuration.

The Event Space frontend is **fully built** — landing page, settings admin, checkout flow, registration forms, Stripe integration. However, the backend has almost no event mutation support. Query resolvers exist (reads work), but **mutation resolvers were never attached** in AppSync. All event configuration data currently runs on mock data + localStorage.

`SpaceEvent` is an event record **within** an Event Space (e.g., "Meeks Family Reunion 2026" is a SpaceEvent inside the "meeks-reunion" Event Space). It is NOT the space itself.

This document tells the backend team exactly what needs to be wired.

---

## Current State

### What Works (Frontend → Backend)

| Operation | Status | Notes |
|-----------|--------|-------|
| `getASpaceEvent(spaceEventId)` | Works | Pipeline resolver attached in AppSync |
| `getAllSpaceEventsForASpace(spaceId)` | Works | Pipeline resolver attached |
| `getMySpaceEvents()` | Works | Pipeline resolver attached |
| Stripe `create-payment-intent` | Works | Next.js API route, needs `STRIPE_SECRET_KEY` env var |
| Stripe `event-registrations` | Works | Reads from Stripe PaymentIntent metadata |
| Stripe `confirm-access` | Works | Checks PaymentIntent status |

The frontend is done — it's waiting on the backend.

Frontend Task	Status
Landing page UI	Done
Settings form	Done
Checkout/payment flow	Done
Registration form	Done
GraphQL operations defined	Done
Apollo hooks ready	Done
Data mapper with fallbacks	Done
Stripe API routes	Done
The only frontend work remaining:

Graceful error handling — when GraphQL save fails, show a toast instead of a console error (~10 lines)
After backend wires registration mutation — connect the checkout hook to save attendees to DB instead of localStorage (~20 lines)
After backend wires donations mutation — same for donations (~20 lines)
That's maybe 1-2 hours of frontend work, all triggered by backend completing their tasks. The frontend is designed to "light up" automatically as backend fields become available — the mapper handles defaults for anything missing.

### What's Broken

| Operation | Problem |
|-----------|---------|
| `editASpaceEvent(input)` | **No resolver attached** in AppSync — mutation returns null |
| `deleteSpaceEvent(spaceEventId)` | **No resolver attached** in AppSync |
| Stripe webhook processing | Handler exists but stubs out — no DB persistence |
| Registration/donation records | Stored only in Stripe metadata, no MongoDB documents |

### What Doesn't Exist Yet

| Feature | Description |
|---------|-------------|
| `registerForEvent` mutation | Create attendee record in DB |
| `donateToEvent` mutation | Create donor record in DB |
| `getEventRegistrations` query | Return attendees for an event |
| `getEventDonations` query | Return donors for an event |
| Event attendee MongoDB collection | Persistent registration records |
| Event donor MongoDB collection | Persistent donation records |

---

## Priority 1: Attach Mutation Resolvers (Unblocks Everything)

### Task 1A: `editASpaceEvent` Resolver

The mutation already exists in the AppSync schema. It just needs a resolver attached.

**AppSync Schema (already defined):**
```graphql
type Mutation {
  editASpaceEvent(input: EditSpaceEvent!): SimpleSpaceEvent!
}

input EditSpaceEvent {
  editId: String        # Empty string = create new, non-empty = update
  editableObject: CreateEditSpaceEvent
}

input CreateEditSpaceEvent {
  createdAtStringType: String
  createdBy: ID
  description: String
  duration: Float
  name: String
  spaceId: ID
  tickets: [EventTicket!]
  configJson: String          # ← NEW: carries full event config as JSON
}
```

**What the frontend sends:**
```javascript
// Create (editId = "")
{
  input: {
    editId: "",
    editableObject: {
      name: "Meeks Family Reunion 2026",
      description: "Annual family gathering...",
      duration: 3,
      spaceId: "abc123",
      createdAtStringType: "2026-07-03T00:00:00.000Z",
      configJson: "{\"market\":{\"eventName\":\"Meeks Family Reunion 2026\",\"theme\":{...}},\"monetize\":{...},\"details\":{...}}",
      tickets: [
        { name: "Adult", price: 85, quantity: 0, rooms: [] },
        { name: "Child (6-12)", price: 45, quantity: 0, rooms: [] }
      ]
    }
  }
}

// Edit (editId = event._id)
{
  input: {
    editId: "eventId123",
    editableObject: { /* same shape */ }
  }
}
```

**What the resolver must do:**
1. If `editId` is empty → create new document in MongoDB events collection
2. If `editId` is non-empty → update existing document
3. **Save `configJson` as a String field** in the MongoDB document
4. Return the full `SimpleSpaceEvent` object (including `configJson`)

**Expected return:**
```javascript
{
  _id: "eventId123",
  name: "Meeks Family Reunion 2026",
  description: "Annual family gathering...",
  duration: 3,
  configJson: "{...}",           // ← Must be returned
  createdBy: "userId",
  createdAtDateType: "2026-03-16T...",
  createdAtStringType: "2026-07-03T...",
  spaceId: "abc123",
  tickets: [
    { _id: "t1", name: "Adult", price: 85, quantity: 0, meetups: [], rooms: [] }
  ]
}
```

**How to attach:** AppSync Console → Schema → Resolvers panel → filter "editASpaceEvent" → click **Attach** → use the same data source/Lambda that handles the query resolvers (`getASpaceEvent`).

### Task 1B: `deleteSpaceEvent` Resolver

```graphql
type Mutation {
  deleteSpaceEvent(spaceEventId: ID!): String!
}
```

**What the resolver must do:**
1. Delete the event document by `_id`
2. Return a success string (e.g., `"Event deleted"`)

---

## Priority 2: The `configJson` Pattern

### Why One JSON Field Instead of 30+ Individual Fields

The frontend stores the **entire event configuration** (theme colors, schedule, locations, form fields, ticket display settings, hero image, stats bar, access control, etc.) in a single `configJson: String` field.

**Benefits:**
- Backend doesn't need to understand or validate display config
- No schema migration needed when frontend adds new settings
- One field to save, one field to read
- Backend only needs individual fields for things it queries/filters on

**What's inside `configJson`:**
```json
{
  "market": {
    "eventName": "Meeks Family Reunion 2026",
    "tagline": "Celebrating 50 Years of Family",
    "badge": "50th Anniversary Celebration",
    "shortLocation": "Lake Tahoe, CA",
    "heroImage": "https://...",
    "theme": {
      "primary": "#7c3aed",
      "secondary": "#a855f7",
      "accent": "#fbbf24",
      "heroGradient": "linear-gradient(135deg, ...)"
    },
    "stats": [
      { "label": "Attendees", "value": "#Attending" },
      { "label": "Days", "value": "#Schedule_days" }
    ],
    "tabAccess": { "attendees": "public", "donors": "public" },
    "whatsIncluded": ["3 nights accommodation", "All meals"],
    "contactEmail": "reunion@meeksfamily.com",
    "contactPhone": "(555) 123-4567"
  },
  "monetize": {
    "ticketTiers": [
      { "id": "adult", "name": "Adult", "price": 85, "color": "#7c3aed", "features": ["All meals", "T-shirt"], "popular": true }
    ],
    "donationTiers": [
      { "id": "bronze", "name": "Bronze", "emoji": "🥉", "minAmount": 25, "description": "...", "color": "#cd7f32" }
    ],
    "donationsEnabled": true,
    "showDonorAmounts": true
  },
  "details": {
    "eventType": "in-person",
    "startDate": "2026-07-03T00:00:00.000Z",
    "endDate": "2026-07-06T00:00:00.000Z",
    "locations": [
      { "name": "Tahoe Community Center", "address": "123 Lake Blvd", "directionsUrl": "https://maps.google.com/..." }
    ],
    "schedule": [
      {
        "day": 1, "date": "July 3", "title": "Arrival Day", "color": "#7c3aed",
        "activities": [
          { "timeRange": "2:00 PM - 5:00 PM", "title": "Check-in & Welcome", "description": "..." }
        ]
      }
    ],
    "formFields": [
      { "type": "Short Textfield", "label": "First Name", "required": true, "options": [] },
      { "type": "Dropdown", "label": "T-shirt Size", "required": true, "options": [{"option":"S"},{"option":"M"},{"option":"L"}] }
    ],
    "importantInfo": [
      { "title": "What to Bring", "content": "Sunscreen, swimwear...", "type": "info" }
    ],
    "accessCode": "MEEKS2026"
  },
  "updatedAt": "2026-03-16T..."
}
```

**Backend only needs to:** Store and return this string. No parsing required.

### When to Graduate Fields to Proper Schema

Only move fields out of `configJson` into individual schema fields when the **backend needs to query or filter** on them:

| Field | Keep in configJson | Move to schema when... |
|-------|--------------------|------------------------|
| Theme, hero, stats | Forever | Never — display only |
| Schedule, locations | Forever | Backend needs to send reminders by date |
| `startDate`, `endDate` | Move now if needed | Backend needs "upcoming events" query |
| Attendee count | N/A | Already separate (from registrations) |
| Ticket tiers | Display config stays | Backend validates purchases |

---

## Priority 3: Registration & Donation Persistence

Currently, registrations and donations are stored **only in Stripe PaymentIntent metadata**. The frontend reads them back via `/api/stripe/event-registrations`. This works but is fragile and limited to 100 results.

### New Mutations Needed

```graphql
type Mutation {
  registerForEvent(input: EventRegistrationInput!): EventAttendee!
  donateToEvent(input: EventDonationInput!): EventDonor!
}

input EventRegistrationInput {
  eventId: ID!
  name: String!
  email: String!
  ticketTierId: String!
  ticketTierName: String!
  paymentIntentId: String!
  formData: String              # JSON of dynamic form fields
}

input EventDonationInput {
  eventId: ID!
  name: String!
  email: String!
  amount: Float!
  message: String
  paymentIntentId: String!
}

type EventAttendee {
  _id: ID!
  eventId: ID!
  name: String!
  email: String!
  ticketType: String!
  paymentIntentId: String!
  formData: String
  status: String!               # "paid" | "pending" | "cancelled"
  registeredDate: AWSDateTime!
}

type EventDonor {
  _id: ID!
  eventId: ID!
  name: String!
  amount: Float!
  message: String
  paymentIntentId: String!
  date: AWSDateTime!
}
```

### New Queries Needed

```graphql
type Query {
  getEventRegistrations(eventId: ID!): [EventAttendee!]!
  getEventDonations(eventId: ID!): [EventDonor!]!
}
```

### Webhook Integration

The frontend has a webhook handler at `/api/webhooks/stripe` that receives Stripe events. Currently it stubs out persistence. Two options:

**Option A:** Frontend webhook calls these new GraphQL mutations to persist records.
**Option B:** Backend has its own webhook endpoint that Stripe calls directly.

Option B is cleaner for production.

---

## Priority 4: Stripe Connect (Marketplace Model)

The payment architecture is designed for Stripe Connect:
- **BigTopa** = Platform account
- **Tenant** = Connected account (the event organizer)
- **Space** = Department (event)

### What's Ready in Frontend

The `create-payment-intent` route has a comment showing where Connect params go:

```typescript
// When Stripe Connect is wired:
// application_fee_amount: Math.round(amount * platformFeePercent / 100),
// transfer_data: { destination: tenantStripeAccountId },
```

### What Backend Needs

1. **Tenant onboarding** — endpoint to create/retrieve Stripe Connected Account for a tenant
2. **Store `stripeAccountId`** on the tenant record in MongoDB
3. **Expose `stripeAccountId`** via GraphQL so frontend can pass it to payment intent creation

---

## AppSync Schema Changes Already Made

These fields were added to **both dev and production** AppSync schemas on 2026-03-16:

```graphql
# Added to all three types:
type SpaceEvent {
  configJson: String      # ← added
}

type SimpleSpaceEvent {
  configJson: String      # ← added
}

input CreateEditSpaceEvent {
  configJson: String      # ← added
}

input EditSpaceEvent {
  configJson: String      # ← added (the wrapper input)
}
```

---

## Critical: CDK Schema Sync

The AppSync schema is deployed via **AWS CDK** (`CdkChatAppStack` in `lib/appsync_api_construct.ts`). The `configJson: String` field was added manually in the AppSync console on 2026-03-16, but **this will be overwritten on the next CDK deploy** unless the CDK schema definition is also updated.

**Action required:** Add `configJson: String` to the CDK-managed schema file for `SpaceEvent`, `SimpleSpaceEvent`, `CreateEditSpaceEvent`, and `EditSpaceEvent` before deploying.

---

## Event Notifications via EventBridge

The existing notification pipeline (EventBridge → NotificationEventProcessor → Pusher + web-push) should be reused for event notifications.

### Registration Notification
When a user registers for an event, fire a notification to the event creator:
```json
{
  "Source": "notification.service",
  "DetailType": "sendNotification",
  "Detail": {
    "tenant": "tenant-id",
    "requestUserId": "registrant-user-id",
    "members": ["event-creator-user-id"],
    "notificationType": "Event",
    "subtype": "Registration",
    "title": "New Registration",
    "message": "John Doe registered for Meeks Family Reunion (Adult ticket)",
    "platforms": ["in-app", "web-push"],
    "tag": "event-registration-{eventId}-{attendeeId}",
    "metadata": {
      "eventId": "event-id",
      "attendeeName": "John Doe",
      "ticketType": "Adult"
    }
  }
}
```

### Donation Notification
Same pattern with `subtype: "Donation"`, `tag: "event-donation-{eventId}-{donorId}"`.

This follows the exact same contract as the existing meeting reminder notifications — the `NotificationEventProcessor` already handles generic notification fan-out.

---

## Data Store: DynamoDB (Not MongoDB)

Events are **children of Spaces** (`spaceId` field, queried via `getAllSpaceEventsForASpace(spaceId)`). Spaces, rooms, and messages live in the **DynamoDB table** (`{env}_bigtopa_messaging_app`). Events are stored as items in this same table with their own sort key pattern.

**MongoDB Atlas** is used by the **AVBackendMicroservice** (NestJS) for AV meetups, sessions, and participants — a separate service from the core AppSync Lambdas.

The AppSync Lambda resolvers (`AppsyncStreamServiceLambdas`) handle event queries via DynamoDB. Event mutation resolvers should use the **same DynamoDB table and Lambda**.

---

## Environment Variables (Already Set in Render)

| Variable | Where | Status |
|----------|-------|--------|
| `STRIPE_SECRET_KEY` | Render (all branches) | Set (test mode `sk_test_...`) |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Render (all branches) | Set (test mode `pk_test_...`) |
| `STRIPE_WEBHOOK_SECRET` | Render (all branches) | Set (`whsec_...` from Stripe dashboard) |
| `STRIPE_PLATFORM_FEE_PERCENT` | Render | Not yet set (add as `5` or preferred %) |

---

## Frontend File Reference

| File | What It Does |
|------|-------------|
| `graphql/event.graphql.ts` | All event GraphQL operations |
| `hooks/api/useEvent.ts` | Apollo hooks for queries + mutations |
| `hooks/api/useEventCheckout.ts` | Stripe checkout flow |
| `hooks/api/useEventRegistrations.ts` | Fetch attendees/donors from Stripe |
| `utils/events/mapSpaceEvent.ts` | GraphQL → frontend type mapper (handles configJson) |
| `utils/eventConfig.ts` | localStorage config bridge + stat token resolution |
| `data/events/types.ts` | All frontend event types (EventData, TicketTier, Attendee, etc.) |
| `app/api/stripe/create-payment-intent/route.ts` | Creates Stripe PaymentIntent |
| `app/api/stripe/event-registrations/route.ts` | Queries Stripe for registrations |
| `app/api/stripe/confirm-access/route.ts` | Confirms payment succeeded |
| `app/api/webhooks/stripe/route.ts` | Stripe webhook handler (stubs) |
| `docs/architecture/SpaceEvent_Schema_Proposal.md` | Full schema extension proposal |

---

## Testing Checklist

After backend wires resolvers:

- [ ] Create event from settings form → verify document in MongoDB with `configJson`
- [ ] Edit event → verify `configJson` updates
- [ ] Delete event → verify removal
- [ ] Load landing page on deployed → verify it reads `configJson` and displays full config
- [ ] Register for event (Stripe test mode) → verify attendee record created
- [ ] Donate to event → verify donor record created
- [ ] Query registrations → verify list returns

