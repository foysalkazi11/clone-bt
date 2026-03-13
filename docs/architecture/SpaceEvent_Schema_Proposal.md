# SpaceEvent Schema Extension Proposal

**Date:** 2026-03-13
**Purpose:** Extend the existing `SpaceEvent` backend type to support the full Event Landing Page feature set.

## Current Backend Schema (what exists)

```graphql
type SpaceEvent {
  _id: ID!
  name: String!
  description: String
  duration: Float
  spaceId: ID
  createdBy: ID
  createdAtDateType: AWSDateTime
  createdAtStringType: String
  tickets: [EventTicketType]
}

type EventTicketType {
  _id: String!
  name: String!
  price: Float
  quantity: Float
  meetups: [String]
  rooms: [SimpleSpaceRoom]
}

input CreateEditSpaceEvent {
  name: String
  description: String
  duration: Float
  spaceId: ID
  createdBy: ID
  createdAtStringType: String
  tickets: [EventTicket]
}
```

## Proposed Extensions

### New types needed

```graphql
type EventLocationType {
  name: String!
  address: String!
  directionsUrl: String
}

type EventScheduleActivityType {
  timeRange: String!
  durationLabel: String!
  title: String!
  description: String!
  location: EventLocationType
  features: [String]
  whatToBring: [String]
  subSchedule: [EventTimeSlotType]
}

type EventTimeSlotType {
  time: String!
  title: String!
  description: String
}

type EventScheduleDayType {
  day: Int!
  date: String!
  title: String!
  emoji: String!
  color: String!
  activities: [EventScheduleActivityType]
}

type EventThemeType {
  primary: String!
  secondary: String!
  accent: String!
  heroGradient: String
}

type EventStatsType {
  label: String!
  value: String!
  sublabel: String
}

type EventAttendeeType {
  _id: ID!
  userId: ID
  name: String!
  ticketType: String
  city: String
  branch: String
  registeredDate: AWSDateTime
  status: EventAttendeeStatus
  relationship: String
  tshirtSize: String
}

enum EventAttendeeStatus {
  PAID
  PENDING
  CANCELLED
}

type EventDonorType {
  _id: ID!
  userId: ID
  name: String!
  amount: Float!
  message: String
  date: AWSDateTime
}

type EventShopItemType {
  _id: ID!
  name: String!
  price: Float!
  description: String
  sizes: [String]
  color: String
  icon: String
  imageUrl: String
}

type EventImportantInfoType {
  title: String!
  content: String!
  details: String
  type: EventInfoLevel
}

enum EventInfoLevel {
  INFO
  SUCCESS
  WARNING
}

type EventAccommodationType {
  name: String!
  rate: String!
  code: String
  contact: String
}

type EventRegistrationDeadlinesType {
  earlyBird: String
  final: String!
}

type EventTabAccessType {
  attendees: EventAccessLevel
  donors: EventAccessLevel
}

enum EventAccessLevel {
  PUBLIC
  CODE
  REGISTERED
}

type EventSeoType {
  title: String
  description: String
  ogImage: String
}
```

### Extended SpaceEvent type

```graphql
type SpaceEvent {
  # --- Existing fields ---
  _id: ID!
  name: String!
  description: String
  duration: Float
  spaceId: ID
  createdBy: ID
  createdAtDateType: AWSDateTime
  createdAtStringType: String
  tickets: [EventTicketType]

  # --- New fields ---
  tagline: String
  badge: String
  shortLocation: String
  heroImage: String
  spaceSlug: String

  # Dates
  startDate: AWSDateTime
  endDate: AWSDateTime

  # Visual / Landing page
  theme: EventThemeType
  stats: [EventStatsType]
  seo: EventSeoType

  # Content
  locations: [EventLocationType]
  schedule: [EventScheduleDayType]
  importantInfo: [EventImportantInfoType]
  shopItems: [EventShopItemType]

  # Registration
  attendees: [EventAttendeeType]
  donors: [EventDonorType]
  accommodation: EventAccommodationType
  registrationDeadlines: EventRegistrationDeadlinesType

  # Access control
  accessCode: String
  tabAccess: EventTabAccessType
  showDonorAmounts: Boolean

  # Form configuration
  relationshipOptions: [String]
  tshirtSizes: [String]
}
```

### Extended input type

```graphql
input CreateEditSpaceEvent {
  # --- Existing ---
  name: String
  description: String
  duration: Float
  spaceId: ID
  createdBy: ID
  createdAtStringType: String
  tickets: [EventTicket]

  # --- New ---
  tagline: String
  badge: String
  shortLocation: String
  heroImage: String
  spaceSlug: String
  startDate: AWSDateTime
  endDate: AWSDateTime
  theme: EventThemeInput
  stats: [EventStatsInput]
  seo: EventSeoInput
  locations: [EventLocationInput]
  schedule: [EventScheduleDayInput]
  importantInfo: [EventImportantInfoInput]
  shopItems: [EventShopItemInput]
  accommodation: EventAccommodationInput
  registrationDeadlines: EventRegistrationDeadlinesInput
  accessCode: String
  tabAccess: EventTabAccessInput
  showDonorAmounts: Boolean
  relationshipOptions: [String]
  tshirtSizes: [String]
}
```

### New mutations needed

```graphql
# Attendee registration
type Mutation {
  registerForEvent(input: EventRegistrationInput!): EventAttendeeType
  cancelEventRegistration(eventId: ID!, attendeeId: ID!): Boolean
}

input EventRegistrationInput {
  eventId: ID!
  name: String!
  ticketType: String!
  city: String
  branch: String
  relationship: String
  tshirtSize: String
}

# Donations
type Mutation {
  donateToEvent(input: EventDonationInput!): EventDonorType
}

input EventDonationInput {
  eventId: ID!
  amount: Float!
  name: String!
  message: String
}
```

## Implementation Priority

Backend can add fields incrementally. Frontend mapper provides defaults for any field not yet populated.

| Priority | Fields | Why |
|----------|--------|-----|
| P0 | tagline, badge, startDate, endDate, shortLocation, heroImage | Basic event info — replaces mock data |
| P0 | theme, stats, seo | Landing page appearance — settings already save these |
| P1 | locations, schedule, accommodation, registrationDeadlines | Event content — currently hardcoded |
| P1 | tabAccess, accessCode, showDonorAmounts | Access control — settings already configure these |
| P2 | attendees, registerForEvent mutation | Registration flow |
| P2 | donors, donateToEvent mutation | Donation flow |
| P3 | shopItems, importantInfo, relationshipOptions, tshirtSizes | Supporting content |

## Frontend Status

- `graphql/event.graphql.ts` — Operations defined, will query all fields
- `hooks/api/useEvent.ts` — Apollo hooks ready
- `utils/events/mapSpaceEvent.ts` — Mapper provides defaults for missing fields
- Components consume `EventData` type — no changes needed when backend populates fields
