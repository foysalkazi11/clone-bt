# BigTopa Event Space + Monetization — Agent Handoff Plan

**Date:** February 15, 2026
**Status:** Ready for implementation
**Prerequisite:** FitContext must be built first (see `docs/Plans/Codebase_Audit_Feb2026.md`)
**Codebase:** `C:\Users\gsbra\Documents\Apps\blending-space`
**Reference wireframe:** See uploaded wireframe images showing 3-level admin hierarchy

---

## 1. Architecture Overview

### 1.1 Three-Level Hierarchy

```
BigTopa Admin (Platform)
  └── Tenant Admin Hub ← setup, administer, create marketing & monetization
        ├── Community Space: "Johnson Family Hub"     ← standalone
        ├── Event Space: "Family Reunion 2026"        ← standalone (NOT nested in community)
        ├── Event Space: "Holiday Party 2026"         ← standalone
        └── Work Space: "Family Business"             ← standalone
```

**Key architectural rules:**

1. **Event Spaces are standalone peers to Community Spaces** — they live at the same level under the Tenant Hub, NOT nested inside communities.

2. **Cross-visibility via IDs, not nesting:**
   - An Event can be visible/advertised in a Community Space via `event_id` reference
   - A Product created for an Event can be advertised in a Community via `product_id` reference
   - An Event can offer a "Join Community" CTA linking to a Community Space
   - But they remain architecturally separate spaces

3. **Community Spaces have their own lightweight events** — webinars, meetups as one-off offerings for their community audience, with merch and donation links. But these are Community meetups, NOT Event Spaces.

4. **Event Spaces are multifaceted powerhouses** — a single Event Space packages together multiple webinars, rooms, in-person activities, products, donations — all under one landing page with unified ticketing.

5. **Flow goes to Tenant Hub** — all space activity (financial, content, products) flows up to the Tenant Admin Hub dashboard.

6. **Admin boundary:**
   - **Tenant Admin Hub:** Sets up and administers everything — creates marketing campaigns, configures monetization (Stripe, products, tickets, donations)
   - **Spaces:** Can only create and manage things related to their own space. Products, meetups, and content created within a space flow up to the hub.
