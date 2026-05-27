# Event Space — Master Plan

**Last updated:** 2026-03-16
**Branch:** `pc_mar14_event_ux_dev` (merged to `dev`)
**Backend Handoff:** `docs/Plans/Event_Backend_Handoff.md`
**Backend Repo:** https://github.com/Blenda101/blending_messaging_app

---

## Status Summary

| Phase | Description | Status |
|-------|-------------|--------|
| MVP 1 | Event Landing Page (public) | DONE |
| MVP 2 | Event Space Interior (3-panel) | DONE |
| MVP 2.5 | Settings Pages (Market + Monetize) | DONE |
| Cleanup | Remove duplicate files, verify build | DONE |
| MVP 3 | Landing Page Polish + Responsive | DONE |
| MVP 3.5 | Wire Settings → Landing Page (local state) | DONE |
| MVP 4 | Backend Wiring (GraphQL operations) | DONE |
| MVP 4.5 | Consolidate Event Settings UX | DONE |
| MVP 4.6 | Dynamic Form Builder + configJson bridge | DONE |
| MVP 4.7 | Stripe Checkout + Registration | DONE (frontend) |
| MVP 4.8 | Backend Handoff Doc | DONE |
| MVP 5 | Backend: Attach mutation resolvers | BLOCKED — needs backend team |
| MVP 5.1 | Backend: Registration/donation persistence | BLOCKED — needs backend team |
| MVP 5.2 | Backend: Stripe Connect marketplace | BLOCKED — needs backend team |
| MVP 5.3 | Frontend: Wire to real mutations (post-backend) | TODO — ~2 hours after MVP 5 |

---

## DONE — MVP 1: Event Landing Page (Public)

All components built and functional with mock data.

**Route:** `app/[tenant]/event/[eventId]/`
- `layout.tsx` — lightweight pass-through (no SpaceProvider)
- `page.tsx` — server component, loads mock data, renders EventLandingPage

**Public access:** `utils/access/publicPath.ts` — event paths added to `isPublicPath()`

**Page orchestrator:** `partials/pages/event-landing/index.tsx`
- 6 tabs: Overview, Schedule, Tickets, Attendees, Donors, Swag Shop
- Custom tab nav with SVG icons, per-event CSS variable theming
- Access control per tab (public/code/registered) via `useEventAccess` hook

**Components (all in `partials/pages/event-landing/partials/`):**

| Component | Description |
|-----------|-------------|
| EventHero.tsx | Hero banner, gradient overlay, countdown, CTA buttons |
| CountdownTimer.tsx | Days/hours/minutes/seconds countdown |
| EventOverview.tsx | At a Glance stats, highlights, important info |
| EventSchedule.tsx | Multi-day timeline, activities, locations, what-to-bring |
| EventTickets.tsx | Two-step: calculator → registration form |
| TicketCalculator.tsx | Tier selection, quantity +/-, total price |
| RegistrationForm.tsx | Dynamic form from form builder, react-hook-form + zod |
| EventAttendees.tsx | Access-gated views, filtering |
| EventDonors.tsx | Donor list, optional amounts, messages |
| DonationForm.tsx | Amount input, optional message |
| EventShop.tsx | Product cards, size selection |
| EventFooter.tsx | Info blocks, quick access buttons |
| AccessCodeGate.tsx | Access code modal for gated content |
| useEventAccess.ts | Access code verification + localStorage |

**Types + Mock Data:**
- `data/events/types.ts` — EventData, TicketTier, ScheduleDay, Attendee, Donor, ShopItem, FormField, etc.
- `data/events/meeks-reunion.ts` — Full Meeks Family Reunion 2026 dataset

---

## DONE — MVP 2: Event Space Interior (3-Panel)

Event branching added to all three panels so entering an event space shows event-specific UI.

**Left Panel:** Event library menu
**Center Panel:** Branches on `SpaceType.Event` → `EventCenterPanel`
**Right Panel:** `EventFocusPanel`
**Bridge:** Landing page "Enter Event" button navigates to `/{tenant}/{spaceSlug}/stream`

**Interior components:** `partials/pages/event-interior/` (CenterPanel, FocusPanel, ActivityHeader, MeetupBanner)

---

## DONE — MVP 2.5: Settings Pages

- **Market:** Landing Page tab, SEO tab, Sharing tab (event spaces only)
- **Monetize:** Hub gets Payment + Revenue tabs; event spaces get Tickets + Donations
- **Events CRUD:** EventList + EventForm
- **Architecture:** Payment providers at hub/tenant level (Stripe Connect marketplace)

---

## DONE — MVP 3: Landing Page Polish + Responsive

All 14 landing page SCSS files have mobile breakpoints. Responsive grid → stack, reduced padding/fonts on small screens.

---

## DONE — MVP 3.5: Wire Settings → Landing Page (Local State)

localStorage bridge: settings pages save config → landing page hook reads and merges onto base data. Cross-tab sync via storage event listener.

**Key files:**
- `utils/eventConfig.ts` — save/load/merge + stat token resolution
- `hooks/utils/useEventConfig.ts` — hook that merges localStorage onto base EventData

---

## DONE — MVP 4: Backend Wiring (GraphQL Operations)

- GraphQL operations: `graphql/event.graphql.ts` (fragments, queries, mutations)
- Apollo hooks: `hooks/api/useEvent.ts`
- SpaceEvent → EventData mapper: `utils/events/mapSpaceEvent.ts` (defaults for missing fields, configJson parsing)
- Schema proposal: `docs/architecture/SpaceEvent_Schema_Proposal.md`

---

## DONE — MVP 4.5: Consolidate Event Settings UX

Merged 3 fragmented settings pages into single 5-tab event form:

1. **Details** — Name, tagline, description, badge, location, dates, event type (in-person/virtual/hybrid)
2. **Venue & Schedule** — Locations array, accommodation, schedule with accordion day cards
3. **Tickets & Donations** — Rich tier CRUD, donation tiers, room/meetup access (virtual/hybrid)
4. **Landing Page** — Live hero preview, theme colors, gradient, stats bar, important info
5. **Registration & Access** — Deadlines, form builder, access codes, per-tab access, SEO

**Data flow:** Auto-save to localStorage (debounced) + GraphQL save button for backend fields.

---

## DONE — MVP 4.6: Dynamic Form Builder + configJson Bridge

- **Dynamic registration form builder**: Settings form builder drives landing page registration form
- **FormField type system**: `"Short Textfield" | "Long Textfield" | "Dropdown"` with zod enum
- **5 default fields**: First Name, Last Name, City/State, Relationship, T-shirt Size
- **Seed-on-first-load**: Mock data → localStorage on first form open, user edits persist after
- **configJson bridge**: Single `configJson: String` field carries full EventLandingConfig through GraphQL — no need for 30+ individual schema fields
- **Donation tiers**: Full CRUD in settings, display on landing page
- **Export/import**: `.bigtopa.json` config files (excludes user/donation data)
- **AppSync schema updated**: `configJson` added to SpaceEvent, SimpleSpaceEvent, CreateEditSpaceEvent, EditSpaceEvent (dev + prod)

### Key Discovery
`editASpaceEvent` and `deleteSpaceEvent` have **no resolvers attached** in AppSync. All event data has been frontend-only this entire time. Backend handoff document created.

---

## DONE — MVP 4.7: Stripe Checkout + Registration (Frontend)

- **Stripe API routes**: `app/api/stripe/` — create-payment-intent, confirm-access, event-registrations, webhook handler
- **Hooks**: `useEventCheckout` (payment flow), `useEventRegistrations` (fetch from Stripe)
- **EventCheckout component**: Multi-step checkout with Stripe Elements
- **Env vars set** on Render (test mode keys + webhook secret)
- **Limitation**: Records only in Stripe metadata, no MongoDB persistence yet

---

## DONE — MVP 4.8: Backend Handoff Documentation

`docs/Plans/Event_Backend_Handoff.md` — comprehensive document for backend team with:
- Current state (what works, what's broken)
- Exact request/response payloads
- Resolver requirements with copy-paste schema
- configJson pattern explanation
- Testing checklist and work estimates

---

## BLOCKED — MVP 5: Backend Wiring (Needs Backend Team)

**Full details:** `docs/Plans/Event_Backend_Handoff.md`

### 5.0 — Attach Mutation Resolvers (unblocks everything)
- [ ] Attach resolver to `editASpaceEvent` (same Lambda as query resolvers)
- [ ] Attach resolver to `deleteSpaceEvent`
- [ ] Ensure `configJson` field persists in MongoDB
- **Effort:** Backend 2-3 hours

### 5.1 — Registration & Donation Persistence
- [ ] `registerForEvent` mutation + MongoDB collection
- [ ] `donateToEvent` mutation + MongoDB collection
- [ ] `getEventRegistrations` query
- [ ] `getEventDonations` query
- **Effort:** Backend 1-2 days

### 5.2 — Stripe Connect Marketplace
- [ ] Tenant onboarding (create Stripe Connected Account)
- [ ] Store `stripeAccountId` on tenant record
- [ ] Expose via GraphQL for frontend payment intent creation
- **Effort:** Backend 2-3 days

### 5.3 — Frontend: Wire to Real Mutations (after 5.0-5.1)
- [ ] Connect checkout hook to registration mutation (~20 lines)
- [ ] Connect donation hook to donation mutation (~20 lines)
- [ ] Graceful error handling on GraphQL save failure (~10 lines)
- **Effort:** Frontend 1-2 hours

---

## Key Architecture Decisions

1. **Route at `[tenant]/event/[eventId]`** — events are tenant-level peers, not nested in `[space]`
2. **Payment at hub level** — Stripe Connect marketplace: BigTopa=platform, tenant=shop, space=department
3. **Custom tab nav** on landing page (not reusing TabMenu) — needs SVG icons + sticky + event styling
4. **Mock data as template** — server component swaps to GraphQL query later with zero component changes
5. **Single monetize page** branches on SpaceType — hub gets Payment/Revenue, event spaces redirect to Events settings
6. **Access control** per landing page tab via useEventAccess hook + localStorage persistence
7. **Three event modes** — In-person, Virtual, Hybrid. Event type selector drives conditional fields.
8. **Consolidated Events settings** — Single 5-tab form replaces fragmented Events + Market + Monetize for event spaces
9. **configJson pattern** — Single JSON string field carries entire event display config through GraphQL. Backend stores/returns it opaque. Only graduate fields to schema when backend needs to query/filter on them.
10. **Dynamic form builder** — Registration form fields are data-driven from settings, not hardcoded. FormField array stored in configJson, rendered dynamically with runtime zod schema generation.

---

## Frontend File Reference

| File | Purpose |
|------|---------|
| `graphql/event.graphql.ts` | All event GraphQL operations |
| `hooks/api/useEvent.ts` | Apollo hooks for queries + mutations |
| `hooks/api/useEventCheckout.ts` | Stripe checkout flow |
| `hooks/api/useEventRegistrations.ts` | Fetch attendees/donors from Stripe |
| `hooks/utils/useEventConfig.ts` | localStorage config bridge hook |
| `utils/eventConfig.ts` | Config save/load/merge + stat token resolution |
| `utils/events/mapSpaceEvent.ts` | GraphQL → frontend type mapper (handles configJson) |
| `data/events/types.ts` | All frontend event types |
| `data/events/meeks-reunion.ts` | Mock/template event data |
| `app/api/stripe/*.ts` | Stripe API routes (payment, registration, webhook) |
| `partials/pages/event-landing/` | Landing page components (14 files) |
| `partials/pages/event-interior/` | Interior space components (4 files) |
| `partials/organism/EventCheckout/` | Checkout flow component |
| `app/[tenant]/[space]/[room]/settings/(space)/events/` | Settings form (5 tabs) |

---

## Related Documents

| Document | Location |
|----------|----------|
| Backend Handoff | `docs/Plans/Event_Backend_Handoff.md` |
| Schema Proposal | `docs/architecture/SpaceEvent_Schema_Proposal.md` |
| Stripe Monetization | `docs/Plans/Stripe_Monetization_MVP_Handoff.md` |
| EventSpace Monetization | `docs/Plans/EventSpace_Monetization_Handoff.md` |
| Shop Extension | `docs/Plans/Shop_Extension_Handoff.md` |
| Codebase Audit | `docs/architecture/Codebase_Audit_Feb2026.md` |
