# Front ↔ Backend Collaboration Doc

**Single source of truth for in-progress features requiring both frontend and backend work.**
Copy between repos after each update. Do not maintain two independent versions.

---

## How to Use

- **Frontend agent** writes to "Frontend Status" and "Backend Asks" sections
- **Backend agent** writes to "Backend Status" and resolves items in "Backend Asks"
- Both agents read "Architecture Decisions" before building

---

## RSVP System

**Added:** 2026-03-30
**Frontend branch:** dev (commit df44265f)
**Backend deployed:** master (2026-03-30)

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

#### [✅ DONE] RSVPForm CRUD

Deployed to master 2026-03-30. All CRUD operations live:
- `createRSVPForm`, `updateRSVPForm`, `deleteRSVPForm`
- `getRSVPForms(spaceId)`, `getRSVPForm(formId)`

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

#### [✅ DONE] RSVPResponse schema update

`getEventRSVPs` now accepts `formId` OR `eventId` (backwards compatible).
`updateEventRSVP` auto-increments `RSVPForm.responseCount` when `formId` is provided.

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
| GraphQL operations (getRSVPForms, createRSVPForm, etc.) | ✅ Done (event.graphql.ts) |
| `useRSVP` hook | ✅ Done (hooks/api/useRSVP.ts) |
| RSVPTracker panel (library menu → right panel) | ✅ Done — route: /[room]/rsvp |
| RSVPCard (pinned above chat alongside meetup banner) | ✅ Done |
| RSVPCard in EventFocusPanel | ✅ Done — renders from pinned RSVP forms |
| Create RSVP form (admin) | ✅ Done (RSVPCreateForm.tsx) |
| Full RSVP panel (details + respondent list) | ✅ Done (RSVPDetailPanel.tsx) |
| RSVPCard on landing page | ⏳ Not started — needs design decision |

**Ready to test** — backend and frontend both deployed. Need E2E test with real space.

---

### Backend Status

| Item | Status |
|------|--------|
| `getEventRSVPs(formId or eventId)` | ✅ Live — backwards compatible |
| `updateEventRSVP` (auto-increments responseCount) | ✅ Live |
| `createRSVPForm` | ✅ Live (master 2026-03-30) |
| `getRSVPForms(spaceId)` | ✅ Live |
| `getRSVPForm(formId)` | ✅ Live |
| `updateRSVPForm` | ✅ Live |
| `deleteRSVPForm` | ✅ Live |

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
| GraphQL operation `GET_EVENT_ACTIVITY` | ✅ Done (event.graphql.ts) |
| Activity section in EventFocusPanel | ✅ Done — renders below Recent Posts, hidden until backend returns data |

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
| CDK schema sync (`configJson`) | ⚠️ Required before next CDK deploy |
| `editASpaceEvent` resolver | ✅ Ready — frontend can now call to persist configJson to MongoDB |
| `deleteSpaceEvent` resolver | ⏳ Not attached |
| `registerForEventGlobal` | ✅ Live |
| `donateToEventGlobal` | ✅ Live |
| `getEventRegistrations` | ✅ Live |
| `getEventDonations` | ✅ Live |

### Frontend Status
| Component | Status |
|-----------|--------|
| Wire `editASpaceEvent` with `configJson` | ✅ Done — form save calls `handleEditEvent(id, { configJson, ...fields })` |
