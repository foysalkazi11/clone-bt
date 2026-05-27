# Event Space — Backend Handoff

**Date:** 2026-03-16  
**Frontend Branch:** `pc_mar14_event_ux_dev` (merged to `dev`)  
**Backend Repo:** https://github.com/Blenda101/blending_messaging_app  
**Frontend Repo:** blending-space  

> **Single source of truth:** This file lives in `blending-space/docs/Plans/`. The copy in `blending_messaging_app/docs/` is a read-only mirror — do not edit it there. After any update here, copy the file to the backend repo's docs folder.

---

## Executive Summary

BigTopa has 4 space types — Work, Community, Provider, and **Event**. An Event Space is a regular Space with `spaceType: "event"`. Space CRUD already works. What's new is the **event-specific features** built on top: landing page, ticketing, registration, schedule, donations, and event configuration.

The Event Space frontend is **fully built** — landing page, settings admin, checkout flow, registration forms, Stripe integration. However, the backend has almost no event mutation support. Query resolvers exist (reads work), but **mutation resolvers were never attached** in AppSync. All event configuration data currently runs on mock data + localStorage.

`SpaceEvent` is an event record **within** an Event Space (e.g., "Meeks Family Reunion 2026" is a SpaceEvent inside the "meeks-reunion" Event Space). It is NOT the space itself.

---

## Architecture Context

Before diving into tasks, understand which backend service owns what:

| Concern | Service | Data Store |
|---------|---------|-----------|
| Spaces, rooms, messages, events | `blending_messaging_app` (AppSync + Lambda) | **DynamoDB** — `{env}_bigtopa_messaging_app` |
| AV meetups, sessions, LiveKit | `AVBackendMicroservice` (NestJS) | MongoDB Atlas |
| Notifications fan-out | `NotificationEventProcessor` Lambda via EventBridge | EventBridge bus `{env}-messaging-event-bus` |
| Payments | Stripe (Next.js API routes, already live) | Stripe + DynamoDB (attendees/donors) |

**Events are DynamoDB items, not MongoDB documents.** The older `SpaceEvent_Schema_Proposal.md` in `docs/architecture/` mentions MongoDB — that document is superseded by this handoff. Ignore it for data store decisions.

The Lambda that handles event queries (`getASpaceEvent`, `getAllSpaceEventsForASpace`) is part of `AppsyncStreamServiceLambdas`. All new mutation resolvers should use the **same Lambda and the same DynamoDB table**.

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

### What the Frontend Is Waiting On

| Frontend Task | Status |
|---------------|--------|
| Landing page UI | Done |
| Settings form | Done |
| Checkout / payment flow | Done |
| Registration form | Done |
| GraphQL operations defined | Done |
| Apollo hooks ready | Done |
| Data mapper with fallbacks | Done |
| Stripe API routes | Done |

The only frontend work remaining after backend completes:
- Graceful error handling — when GraphQL save fails, show a toast (~10 lines)
- Connect checkout hook to save attendees to DB after `registerForEvent` lands (~20 lines)
- Connect donations hook to DB after `donateToEvent` lands (~20 lines)

The frontend mapper handles defaults for any field not yet populated — it "lights up" automatically as backend fields become available.

### What's Broken

| Operation | Problem |
|-----------|---------|
| `editASpaceEvent(input)` | **No resolver attached** in AppSync — mutation returns null |
| `deleteSpaceEvent(spaceEventId)` | **No resolver attached** in AppSync |
| Stripe webhook processing | Handler exists but stubs out — no DB persistence |
| Registration/donation records | Stored only in Stripe metadata, not in DynamoDB |

### What Doesn't Exist Yet

| Feature | Description |
|---------|-------------|
| `registerForEvent` mutation | Create attendee item in DynamoDB |
| `donateToEvent` mutation | Create donor item in DynamoDB |
| `getEventRegistrations` query | Return attendees for an event |
| `getEventDonations` query | Return donors for an event |

---

## ⚠️ CRITICAL FIRST STEP — CDK Schema Sync

**Do this before anything else. Do not deploy CDK until this is done.**

The `configJson: String` field was added manually in the AppSync console on 2026-03-16. The next CDK deploy (`cdk deploy`) will **overwrite the AppSync schema** from `lib/appsync_api_construct.ts`, erasing `configJson` and silently breaking the landing page.

**Action:** Add `configJson: String` to the CDK-managed schema file for all four places:

```graphql
# In lib/appsync_api_construct.ts (or the .graphql file it references):

type SpaceEvent {
  # ... existing fields ...
  configJson: String      # ← ADD THIS
}

type SimpleSpaceEvent {
  # ... existing fields ...
  configJson: String      # ← ADD THIS
}

input CreateEditSpaceEvent {
  # ... existing fields ...
  configJson: String      # ← ADD THIS
}

input EditSpaceEvent {
  # ... existing fields ...
  configJson: String      # ← ADD THIS (on the wrapper input, not just CreateEditSpaceEvent)
}
```

Verify by running `cdk diff` and confirming no AppSync schema destructive changes appear before any deploy.

---

## Priority 1: Attach Mutation Resolvers (Unblocks Everything)

### Task 1A: `editASpaceEvent` Resolver

The mutation already exists in the AppSync schema. It needs a resolver attached.

**How to attach:** AppSync Console → Schema → Resolvers panel → filter "editASpaceEvent" → click **Attach** → use the same data source / Lambda that handles `getASpaceEvent` (`AppsyncStreamServiceLambdas`).

**AppSync Schema (already defined):**
```graphql
type Mutation {
  editASpaceEvent(input: EditSpaceEvent!): SimpleSpaceEvent!
}

input EditSpaceEvent {
  editId: String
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
  configJson: String          # carries full event config as JSON string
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
      configJson: "{\"market\":{\"eventName\":\"Meeks Family Reunion 2026\",...},\"monetize\":{...},\"details\":{...}}",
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
1. If `editId` is empty string → create new item in DynamoDB events table
2. If `editId` is non-empty → update existing item by `_id`
3. **Store `configJson` as a String attribute** — do not parse or validate its contents
4. Return the full `SimpleSpaceEvent` object including `configJson`

**DynamoDB key pattern** — follow the existing pattern used for `getASpaceEvent`. If events are stored as `PK: SPACE#{spaceId} / SK: EVENT#{eventId}`, new items must use the same structure. Check the existing `getASpaceEvent` resolver implementation to confirm the key pattern before writing the mutation handler. New attendee and donor items should follow: `PK: EVENT#{eventId} / SK: ATTENDEE#{attendeeId}` and `PK: EVENT#{eventId} / SK: DONOR#{donorId}` — or match whatever convention is already in the table. **Decide and document the key pattern before writing any mutation code.**

**Expected return:**
```javascript
{
  _id: "eventId123",
  name: "Meeks Family Reunion 2026",
  description: "Annual family gathering...",
  duration: 3,
  configJson: "{...}",
  createdBy: "userId",
  createdAtDateType: "2026-03-16T...",
  createdAtStringType: "2026-07-03T...",
  spaceId: "abc123",
  tickets: [
    { _id: "t1", name: "Adult", price: 85, quantity: 0, meetups: [], rooms: [] }
  ]
}
```

### Task 1B: `deleteSpaceEvent` Resolver

```graphql
type Mutation {
  deleteSpaceEvent(spaceEventId: ID!): String!
}
```

**What the resolver must do:**
1. Delete the event item from DynamoDB by `_id`
2. Return a success string (e.g., `"Event deleted"`)

**How to attach:** Same process as 1A — AppSync Console → filter "deleteSpaceEvent" → Attach → same Lambda.

---

## Priority 2: The `configJson` Pattern

### Why One JSON Field Instead of 30+ Individual Fields

The frontend stores the **entire event configuration** (theme colors, schedule, locations, form fields, ticket display settings, hero image, stats bar, access control, etc.) in a single `configJson: String` field.

Benefits:
- Backend doesn't need to understand or validate display config
- No schema migration needed when frontend adds new settings
- One field to save, one field to read
- Backend only needs individual fields for things it queries or filters on

**What the backend must do:** Store and return this string. No parsing required.

### What's Inside `configJson`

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
    "contactEmail": "reunion@meeksfamily.com"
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

### When to Graduate Fields to Proper Schema

Only move fields out of `configJson` when the **backend needs to query or filter** on them:

| Field | Keep in configJson | Move to schema when... |
|-------|--------------------|------------------------|
| Theme, hero, stats, schedule | Forever | Never — display only |
| `startDate`, `endDate` | Move now if needed | Backend needs "upcoming events" query |
| `accessCode` | Keep for now | Backend needs to validate access server-side |
| Ticket tiers (display config) | Keep | Backend validates purchases against `tickets[]` array |
| Attendee count | N/A | Already separate (from registrations) |

---

## Priority 3: Registration & Donation Persistence

Currently, registrations and donations are stored **only in Stripe PaymentIntent metadata**. The frontend reads them back via `/api/stripe/event-registrations`. This works but is limited to 100 results and is fragile.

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

### Webhook Integration — Use Option B

The frontend has a webhook handler at `/api/webhooks/stripe` that currently stubs out persistence. **Use Option B:** backend owns a dedicated Stripe webhook endpoint that Stripe calls directly. This is cleaner — it avoids the frontend webhook making outbound GraphQL mutations and keeps payment verification server-side.

Option B flow:
1. Stripe fires `payment_intent.succeeded` to backend webhook endpoint
2. Backend validates the webhook signature using `STRIPE_WEBHOOK_SECRET`
3. Backend calls `registerForEvent` or `donateToEvent` mutation (or writes directly to DynamoDB)
4. Frontend Stripe routes remain as-is for access confirmation

---

## Priority 4: Stripe Connect (Marketplace Model)

The payment architecture is designed for Stripe Connect:
- **BigTopa** = Platform account
- **Tenant** = Connected account (the event organizer)
- **Space** = Department (event)

### Data Model Impact (Do Not Defer)

Even if full Connect wiring is P4, the **data model needs to accommodate it now**. Add `stripeAccountId` to the tenant record in DynamoDB now, even as an empty/optional field. This avoids a migration later when Connect is wired.

### What's Ready in Frontend

The `create-payment-intent` route shows where Connect params go:

```typescript
// When Stripe Connect is wired:
// application_fee_amount: Math.round(amount * platformFeePercent / 100),
// transfer_data: { destination: tenantStripeAccountId },
```

### What Backend Needs (P4)

1. Endpoint to create/retrieve Stripe Connected Account for a tenant
2. Store `stripeAccountId` on tenant record in DynamoDB
3. Expose `stripeAccountId` via GraphQL so frontend can pass it to payment intent creation
4. Set `STRIPE_PLATFORM_FEE_PERCENT` env var (suggest `5` as starting point)

---

## Priority 5: Event Notifications via EventBridge

Reuse the **existing** notification pipeline: `EventBridge → NotificationEventProcessor → Pusher + web-push`.

This follows the exact same contract as meeting reminder notifications. The `NotificationEventProcessor` Lambda already handles generic notification fan-out — no Lambda changes needed, just fire the right event shape.

### Registration Notification
Fire when a user registers for an event (notify the event creator):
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

---

## AppSync Schema Changes Already in Console

These fields were added to **both dev and production** AppSync schemas on 2026-03-16:

```graphql
# Added to all four types:
type SpaceEvent         { configJson: String }
type SimpleSpaceEvent   { configJson: String }
input CreateEditSpaceEvent { configJson: String }
input EditSpaceEvent    { configJson: String }
```

**These will be overwritten on next CDK deploy unless the CDK schema file is updated first.** See Critical First Step above.

---

## Environment Variables

| Variable | Where | Status |
|----------|-------|--------|
| `STRIPE_SECRET_KEY` | Render (all branches) | Set — test mode `sk_test_...` |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Render (all branches) | Set — test mode `pk_test_...` |
| `STRIPE_WEBHOOK_SECRET` | Render (all branches) | Set — `whsec_...` from Stripe dashboard |
| `STRIPE_PLATFORM_FEE_PERCENT` | Render | **Not set** — add as `5` or preferred % |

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
| `data/events/types.ts` | All frontend event types |
| `app/api/stripe/create-payment-intent/route.ts` | Creates Stripe PaymentIntent |
| `app/api/stripe/event-registrations/route.ts` | Queries Stripe for registrations |
| `app/api/stripe/confirm-access/route.ts` | Confirms payment succeeded |
| `app/api/webhooks/stripe/route.ts` | Stripe webhook handler (stubs — replaced by Option B) |
| `docs/architecture/SpaceEvent_Schema_Proposal.md` | **Superseded by this document** — use for type reference only, not for data store decisions |

---

## Execution Order for Backend Agent

Work in this sequence. Each step unblocks the next.

```
1. Sync configJson to CDK schema file       ← BEFORE any cdk deploy
2. Verify existing event key pattern in DynamoDB
3. Attach editASpaceEvent resolver in AppSync
4. Attach deleteSpaceEvent resolver in AppSync
5. Test: create/edit/delete event from settings form
6. Add registerForEvent mutation + DynamoDB write
7. Add donateToEvent mutation + DynamoDB write
8. Add getEventRegistrations + getEventDonations queries
9. Build backend Stripe webhook endpoint (Option B)
10. Wire EventBridge notifications (Registration + Donation subtypes)
11. Add stripeAccountId field to tenant record (data model prep for Connect)
```

---

## Testing Checklist

- [ ] CDK diff shows no AppSync schema destructive change before deploy
- [ ] Create event from settings form → verify DynamoDB item with `configJson`
- [ ] Edit event → verify `configJson` updates
- [ ] Delete event → verify item removed
- [ ] Load landing page on deployed → reads `configJson`, displays full config
- [ ] Register for event (Stripe test mode) → verify attendee item in DynamoDB
- [ ] Donate to event → verify donor item in DynamoDB
- [ ] `getEventRegistrations` → list returns
- [ ] `getEventDonations` → list returns
- [ ] Event creator receives registration notification via Pusher

---

## Priority 6: Event Space Interior (Three-Panel Layout)

**Added:** 2026-03-27
**Frontend status:** Partially built — live queries wired, menu cleaned up, focus panel connected to existing APIs.

The Event Space Interior is the three-panel layout that event participants see after entering the space. It reuses the standard `[room]/layout.tsx` provider chain (SpaceProvider → RoomProvider → PanelProvider) but with event-specific content in the right panel (EventFocusPanel) and a filtered library menu.

### What's Already Working

| Feature | Status | Notes |
|---------|--------|-------|
| Three-panel layout | Works | Standard `@sidemenu` / `@center` / children parallel routes |
| Stream (chat) | Works | Reuses existing stream infrastructure |
| Direct Messages | Works | Reuses existing DM infrastructure |
| Meetup list + join | Works | `GET_MEETUP_LIST` query with space/room filter |
| Blog/post list | Works | `GET_SPACE_BLOGS` query with space filter |
| Shelves | Works | Existing shelf infrastructure |
| Participants list | Works | Existing participant infrastructure |
| Event Focus Panel | Works | Right panel shows live meetups + recent posts from GraphQL |

### What the Interior Needs from Backend

#### 6A: Event-Scoped Activity Feed

The EventFocusPanel currently shows meetups and posts. It should also show a combined activity feed — recent registrations, donations, meetup starts/ends, new posts. This requires a new query:

```graphql
type Query {
  getEventActivity(input: EventActivityInput!): EventActivityConnection!
}

input EventActivityInput {
  spaceId: ID!
  limit: Int
  cursor: String
}

type EventActivityConnection {
  items: [EventActivity!]!
  nextCursor: String
}

type EventActivity {
  _id: ID!
  type: EventActivityType!       # REGISTRATION, DONATION, MEETUP_START, MEETUP_END, POST, ANNOUNCEMENT
  actorName: String!
  actorId: ID
  message: String!
  metadata: String               # JSON — type-specific data (ticketType, amount, meetupName, etc.)
  createdAt: AWSDateTime!
}

enum EventActivityType {
  REGISTRATION
  DONATION
  MEETUP_START
  MEETUP_END
  POST
  ANNOUNCEMENT
}
```

**How activity items are created:**
- `REGISTRATION` — written when `registerForEvent` mutation fires (Priority 3)
- `DONATION` — written when `donateToEvent` mutation fires (Priority 3)
- `MEETUP_START` / `MEETUP_END` — written by `AVBackendMicroservice` when meetup status changes (needs coordination with AV team)
- `POST` — written when a blog/post is created in the event space (hook into existing blog creation flow)
- `ANNOUNCEMENT` — written by event admin via a new `createEventAnnouncement` mutation (lower priority)

**DynamoDB key pattern suggestion:** `PK: SPACE#{spaceId} / SK: ACTIVITY#{timestamp}#{activityId}` — allows efficient time-sorted queries.

**Priority:** Medium. The focus panel works without this (shows meetups + posts directly). Activity feed is a polish feature.

#### 6B: Event Announcements

Event admins should be able to post announcements that appear in the focus panel and optionally trigger push notifications.

```graphql
type Mutation {
  createEventAnnouncement(input: EventAnnouncementInput!): EventActivity!
}

input EventAnnouncementInput {
  spaceId: ID!
  message: String!
  notifyParticipants: Boolean    # trigger push notification to all space members
}
```

**Priority:** Low. Can be deferred to post-MVP.

#### 6C: RSVP Tracking

The event library menu includes an "RSVP Tracker" section. Frontend UI exists but needs backend queries:

```graphql
type Query {
  getEventRSVPs(eventId: ID!): [EventRSVP!]!
}

type Mutation {
  updateEventRSVP(input: EventRSVPInput!): EventRSVP!
}

type EventRSVP {
  _id: ID!
  eventId: ID!
  userId: ID!
  name: String!
  status: RSVPStatus!            # ATTENDING, DECLINED, MAYBE, PENDING
  ticketType: String
  updatedAt: AWSDateTime!
}

enum RSVPStatus {
  ATTENDING
  DECLINED
  MAYBE
  PENDING
}

input EventRSVPInput {
  eventId: ID!
  status: RSVPStatus!
}
```

**Relationship to registrations:** An RSVP is a lightweight intent signal (free events, invitations). A registration is a paid commitment with ticket + form data. Some events have both (RSVP first, then register/pay). The `EventAttendee` type from Priority 3 handles paid registrations; `EventRSVP` handles the unpaid intent tracking.

**Priority:** Medium. Needed for free/invitation-based events.

#### 6D: Photo Gallery

The event library menu includes a "Photo Gallery" section. This needs backend support for event-scoped media uploads:

```graphql
type Query {
  getEventPhotos(input: EventPhotosInput!): EventPhotoConnection!
}

type Mutation {
  uploadEventPhoto(input: UploadEventPhotoInput!): EventPhoto!
  deleteEventPhoto(photoId: ID!): String!
}

input EventPhotosInput {
  spaceId: ID!
  limit: Int
  cursor: String
}

type EventPhotoConnection {
  items: [EventPhoto!]!
  nextCursor: String
}

type EventPhoto {
  _id: ID!
  spaceId: ID!
  uploadedBy: ID!
  uploaderName: String!
  url: String!
  thumbnailUrl: String
  caption: String
  createdAt: AWSDateTime!
}

input UploadEventPhotoInput {
  spaceId: ID!
  url: String!
  thumbnailUrl: String
  caption: String
}
```

**Storage:** Photos should use S3 (existing image upload pattern) with DynamoDB metadata records.

**Priority:** Low. Can be deferred to post-MVP. Shelves can serve as a temporary photo repository.

### Frontend Files for Interior

| File | What It Does |
|------|-------------|
| `partials/pages/event-interior/EventFocusPanel.tsx` | Right panel — live meetups + posts from GraphQL |
| `partials/pages/event-interior/EventFocusPanel.module.scss` | Focus panel styles |
| `data/menu.ts` → `EVENT_LIBRARY_MENU` | Event-specific sidebar menu (Core, Family Hub, Event Rooms sections) |
| `app/[tenant]/[space]/[room]/@sidemenu/` | Left panel (library menu) — parallel route |
| `app/[tenant]/[space]/[room]/@center/` | Center panel — parallel route |

---

## Updated Execution Order

```
Phase 1 — Unblock event CRUD (existing priorities 1-2):
  1. Sync configJson to CDK schema file
  2. Attach editASpaceEvent resolver
  3. Attach deleteSpaceEvent resolver

Phase 2 — Unblock payments + registration (priorities 3-5):
  4. Add registerForEvent + donateToEvent mutations
  5. Add getEventRegistrations + getEventDonations queries
  6. Build backend Stripe webhook (Option B)
  7. Wire EventBridge notifications
  8. Add stripeAccountId to tenant record

Phase 3 — Event interior features (priority 6):
  9.  Add getEventRSVPs + updateEventRSVP (for free/invitation events)
  10. Add getEventActivity query + write activity items from mutations
  11. Add photo gallery queries (or defer — shelves work as interim)
  12. Add createEventAnnouncement mutation (post-MVP)
```

---

## Repo Sync Note

This file is the single source of truth. The backend repo (`blending_messaging_app`) should have a read-only copy. After changes here, copy to `blending_messaging_app/docs/Plans/Event_Backend_Handoff.md`. Do not maintain two independent versions — one will fall behind.
