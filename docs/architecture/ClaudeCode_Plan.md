# BigTopa Deep Analysis & Claude Code Development Plan

**Date:** February 9, 2026  
**Last Updated:** February 15, 2026  
**Project:** blending-space (BigTopa Platform)  
**Location:** `C:\Users\gsbra\Documents\Apps\blending-space\docs\Plans\ClaudeCode_Plan.md`  
**Purpose:** Comprehensive platform audit + actionable Claude Code development roadmap

---

## Part 1: Platform Architecture Deep Analysis

### 1.1 Product DNA Summary

BigTopa is a **Unified Engagement Platform** built on two foundational principles:

- **Fit** — Modular architecture that adapts features to context (space type, user role, subscription level)
- **Flow** — Content, navigation, and user journeys that move naturally through the hierarchy (Room → Space → Hub → Spaces Home)

The platform operates as a **multitenant SaaS** where each tenant gets a branded domain (tenant.bigtopa.com or custom domain) and can create four space types: **Work**, **Community**, **Provider**, and **Event** — each with distinct meetup capabilities, monetization models, and access controls.

### 1.2 Technical Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js, TypeScript, Apollo Client, Tailwind CSS, shadcn/ui |
| Backend | GraphQL API (AWS AppSync), Express.js Microservices, AWS Lambda (Serverless) |
| Language | TypeScript (full stack) |
| Databases | MongoDB, DynamoDB |
| Infrastructure | AWS AppSync, AWS API Gateway, EC2 Microservices, Serverless Framework |

### 1.3 Core Platform Architecture (4 Layers)

```
┌──────────────────────────────────────────────────────────────────┐
│  MARKET PLUGINS (vertical solutions: Education, Events, etc.)    │
├──────────────────────────────────────────────────────────────────┤
│  CORE EXTENSION MODULES                                          │
│  Monetization │ Marketing │ Blog │ Gamification │ Scheduler │ .. │
├──────────────────────────────────────────────────────────────────┤
│  THIRD-PARTY ADD-ONS (Google Drive, Notion, Jira, etc.)          │
├──────────────────────────────────────────────────────────────────┤
│  CORE PLATFORM                                                   │
│  Spaces │ Streams │ Meetups │ Library │ Roles/Permissions         │
└──────────────────────────────────────────────────────────────────┘
```

### 1.4 Space Hierarchy & Content Flow

```
Spaces Home (bird's-eye dashboard)
  └── Space Hub (central activity node)
       ├── Space Room A → own Stream + Meetup schedule
       ├── Space Room B → own Stream + Meetup schedule
       └── Space Room C → ...
       
Content Flow:  Room activity → rolls up to Hub Stream
Shelf Flow:    Flow Down (parent → children) / Flow Up (children → parent)
```

### 1.5 Space Types Matrix

| Space Type | Access | Meetup Types | Monetization | Lifecycle |
|-----------|--------|-------------|-------------|-----------|
| **Work** | Invitation only | Meet Now, Meet, Meetings | N/A (internal) | Persistent |
| **Community** | Open/Public/Secret | Meet, Meetings, Webinars, Broadcast | One-time, recurring, subscription | Persistent |
| **Provider** | Admin-assigned | Meet | Tiered services, one-time, subscriptions | Persistent |
| **Event** | Ticketed | All types including Broadcast | Ticketing, access control | Time-bound |

### 1.6 Library Tools (per Space)

**Core Collection:** Stream, Direct Message, Meetups, Participants, Shelves, Apps

**Productivity Collection:** Posts (Blogs + Docs), Notes, Canvas, Tasks

**Library Architectural Differentiators** (from Notion Library playbook):
- **Rich Embeds:** Any Library tool can be embedded inside any other (tasks in Canvas, notes in Posts, etc.) with full interactivity maintained
- **Shelf Integration:** Library items inherit shelf Flow patterns (room → space → hub) with consistent access controls
- **Meet Now from Any Tool:** Users can initiate instant video collaboration from within any Library tool when multiple users are present
- **Co-browsing:** Shared tool focus during meetups with automatic co-browsing
- **Tool State Persistence:** Tool states maintain across async/sync mode transitions

### 1.7 Current Development Status (as of Feb 2026)

| Component | Status | Notes |
|-----------|--------|-------|
| **Streams** | ✅ Complete | Fully built and functional |
| **Meetups** | 🔧 In Progress | Using **LiveKit** (not Jitsi from original MVP plan). Recording ~95% complete. |
| **Skin Tone Enhancement** | 🔧 In Progress | Face detection-based processor, multiple approaches tried |
| **US Region Deployment** | 📋 Planned | LiveKit server multi-region deployment |
| **Library Tools** | 📋 Planned | Posts, Notes, Canvas, Tasks needed for beta |
| **Spaces Management** | 📋 Planned | CRUD, configuration, discovery |

**Active Team & Known Issues** (from Meetup KT):
- Permalink bug: Same meetup ID generated for every room within a space (should be unique)
- Previous recurring meetings not showing in meeting list
- Open questions around LiveKit CI/CD, load balancing, auto-restart, and worker services

### 1.8 Beta Launch Strategy (VP Launch) — REVISED Feb 15, 2026

The Viable Product launch focuses on **Community and Event Spaces with Monetization and Marketing**. Library/Productivity tools (Notes, Tasks, Canvas, Posts) are NOT built in BigTopa — they come from the Doerfy project, which operates as both a standalone product and a full module within BigTopa. Doerfy's /admin already provides most Marketing modules (CampaignManager, EmailBuilder, Landing Pages, Email Templates, LeadManager).

**VP Focus Areas:**
- Community Spaces with discovery, public profiles, engagement-weighted streams, extended roles
- Event Spaces with time-bound lifecycle, ticketing, capacity management
- Monetization (Stripe Connect, subscription management, gated rooms, revenue dashboard)
- Marketing integration (wiring Doerfy's existing modules into BigTopa's Community/Event spaces)
- Doerfy integration preliminary analysis (tech stack bridge: Next.js+Apollo ↔ Vite+urql+Prisma)

**Target:** Community builders, event organizers, content creators, membership organizations (5-50+ people)

### 1.9 Community vs Work Space Differentiation

The Fit configuration layer reshapes how shared infrastructure presents and behaves based on space type:

| Dimension | Work Space | Community Space |
|-----------|-----------|----------------|
| **Mental Model** | Private office | Public venue |
| **Access** | Invitation-only, no discovery | Discovery page, public links, embeds |
| **Stream Behavior** | Recency + task relevance | Engagement + trending, featured content |
| **Posts Mode** | Docs-oriented (version control, collaboration) | Blog-oriented (publishing, engagement metrics) |
| **Tasks** | Full Kanban/backlog for all members | Admin/moderator-only, simplified |
| **Canvas** | Project planning, collaborative design | Community creative activities |
| **Notes** | Meeting notes, personal capture | Moderator-only or hidden |
| **Meetups** | Meet Now, Meet, Meetings (efficiency-oriented) | + Webinars, Broadcast (event calendar style) |
| **Monetization** | None | Full stack (gated rooms, subscriptions, tickets) |
| **Marketing** | None | Email campaigns, landing pages, social integration |
| **Roles** | Owner, Admin, Member, Guest | Owner, Admin, Moderator, Member, Subscriber, Visitor |
| **Notifications** | Real-time, task-focused | Digest-based, engagement-oriented |
| **Analytics** | Productivity metrics | Revenue, growth, engagement dashboards |
| **Onboarding** | Assumes context (team added you) | Sells the space (what's here, why join) |

---

## Part 2: Monetization Analysis

### 2.1 Platform-Level Monetization (BigTopa → Tenants)

**Proposed Beta Pricing (flat monthly, not per-user):**

| Tier | Users | Spaces | Storage | Price |
|------|-------|--------|---------|-------|
| Free "Solo Ring" | 5 | 5 | 2GB | $0 |
| Team "Center Ring" | 20 | 20 | 20GB | $79/mo ($790/yr) |
| Pro "Three Ring" | 50 | 50 | 50GB | $199/mo ($1,990/yr) |

**Competitive positioning:** Slack $7.25-12.50/user, Teams $4-12.50/user, Zoom Team $149.90-250 flat, Circle $39-399 flat. BigTopa's flat pricing is more predictable for SMBs.

### 2.2 Tenant-Level Monetization (Tenants → Their Audiences)

The **Monetization Core Extension Module** enables tenants to generate revenue within their spaces:

- **Community Spaces:** One-time access fees, recurring payments, or tenant-level subscription plans
- **Provider Spaces:** Tiered services, one-time consultations, subscription-based access
- **Event Spaces:** Ticketing with controlled access to rooms and meetups
- **Transactional campaigns:** Purchase confirmations, subscription renewals, upselling

### 2.3 Composable Revenue Model

BigTopa's Core Modules (Stream, Meetups, Marketing, Monetization) can also be offered as **standalone SDK/API services** to other businesses — creating a secondary B2B revenue stream beyond the SaaS platform.

### 2.4 Subscription Management Lifecycle (from Notion)

The Monetization page in Notion details a three-phase subscription lifecycle:

**Phase 1 — Provision Access:** Signup, coupons, trial extension, feature access awareness, A/B testing, abandoned cart remarketing, discounts/promotions, referral/affiliate management, free trial configuration, cosmetic pricing localization.

**Phase 2 — Maintaining LTV:** Self-service upgrade/downgrade with proration, plan changes (price/features/migrations), proactive dunning for declined payments, cancellation/refunds, taxes/VAT, cross-selling/upselling via checkout add-ons and metering analysis, fraud protection (critical for tenant events/membership), revenue recognition.

**Phase 3 — Post-Subscription:** Churn analysis, feedback collection.

**Metered Features:** Integrations count, number of spaces, storage volume, event attendees, AV hours, email messages.

**Premium Features:** Auth options, support tiers, SLA guarantees, advanced reporting.

**Open Questions from Notion:**
- How to expose features to plans and billing system?
- UX for customizing plans with feature/metered pricing?
- Payment gateway vs. merchant account value?
- International pricing management (manual vs. auto)?
- Billing analytics in company settings/dashboard?
- Auditing and compliance requirements?

### 2.5 Development Gaps for Monetization

| Gap | Priority | Description |
|-----|----------|-------------|
| Payment Gateway Integration | P0 | Stripe/payment processor for tenant billing and tenant-to-audience transactions |
| Subscription Management UI | P0 | Tenant dashboard for managing subscriber tiers, billing cycles |
| Ticketing System | P1 | Event space registration, access control, capacity management |
| Revenue Analytics | P1 | ROI tracking, revenue dashboards, campaign-to-revenue attribution |
| Marketplace Infrastructure | P2 | For extensions, add-ons, and module marketplace |

---

## Part 3: Community & Event Spaces Analysis

### 3.1 Community Spaces — Current Design

Community Spaces are outward-facing hubs for audience engagement. Key features include:

- **Discovery:** Spaces discovery page, shared links, embed codes
- **Access:** Open, Public, or Secret; private rooms by invitation
- **Engagement:** Metrics, activity insights, member management
- **Marketing:** Facilitators can market and communicate to space participants
- **Monetization:** One-time, recurring, or subscription plans
- **Meetups:** Meet, Meetings, Webinars, and Broadcast

### 3.2 Event Spaces — Current Design

Event Spaces are time-bound experiences with defined start/end dates:

- **Ticketing:** Controlled access to rooms and meetups
- **Discovery:** Events displayed on Space Discovery page
- **Marketing:** Campaign tools for event promotion
- **Analytics:** Attendance tracking, engagement metrics, post-event reports
- **Full Meetup Suite:** All types including Broadcast with multi-camera, overlays, simulcast
- **Multi-room:** Support for complex event structures (tracks, breakouts)

### 3.3 Development Gaps for Community & Events

| Gap | Priority | Description |
|-----|----------|-------------|
| Discovery Page & Search | P0 | Public-facing space/event discovery with filtering, categories |
| Embed System | P0 | Embed codes for spaces/events on external sites |
| Event Lifecycle Management | P1 | Pre/during/post event states, automated transitions |
| Member Onboarding Flows | P1 | Guided onboarding for new community members |
| Attendance & Capacity | P1 | Real-time capacity tracking, waitlists, RSVP |
| Broadcast Studio | P2 | Multi-camera, lower thirds, simulcast to YouTube/Facebook |
| Gamification Module | P2 | Points, badges, leaderboards for community engagement |

---

## Part 4: Claude Code Development Plan

### 4.1 Filesystem Access — ✅ RESOLVED (Feb 15, 2026)

The `blending-space` directory has been added to the MCP Filesystem allowed directories.

**Project path:** `C:\Users\gsbra\Documents\Apps\blending-space`

**All allowed directories:**
- `C:\Users\gsbra\Documents\Apps\blending-space` (BigTopa)
- `C:\Users\gsbra\Documents\Apps\doerfy`
- `C:\Users\gsbra\Documents\Apps\goal-gauntlet`
- `C:\Users\gsbra\Documents\ShareX\Screenshots`

> **Note:** The project was moved from `Apps\bigtopa\blending-space` to `Apps\blending-space` to match the flat directory structure used by Doerfy and Goal Gauntlet. The `bigtopa` wrapper folder has been removed.

### 4.2 Recommended CLAUDE.md for the Project

Create this file at the root of `blending-space/`:

```markdown
# CLAUDE.md — BigTopa blending-space

## Project Overview
BigTopa is a Unified Engagement Platform (multitenant SaaS) for virtual collaboration.
This repo contains the frontend application built with Next.js, TypeScript, Apollo Client,
Tailwind CSS, and shadcn/ui.

## Tech Stack
- **Framework:** Next.js (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS + shadcn/ui components
- **Data:** Apollo Client → GraphQL (AWS AppSync)
- **State:** React Context + Apollo Cache
- **Auth:** Casdoor (SSO/OAuth)

## Architecture Principles
- **Fit:** Features adapt to context (space type, role, subscription)
- **Flow:** Content flows through hierarchy (Room → Space → Hub)
- **Composable:** Core modules work standalone or integrated
- **MACH:** Microservices, API-first, Cloud-native, Headless

## Key Domain Concepts
- **Tenant:** Organization with branded subdomain
- **Space Types:** Work, Community, Provider, Event
- **Rooms:** Sub-spaces within a Space
- **Stream:** Real-time activity feed (text, voice, video posts)
- **Meetups:** Video/voice sessions (Meet Now, Meet, Meetings, Webinars, Broadcast)
- **Library:** Tool collection (Shelves, Apps, Posts, Notes, Canvas, Tasks)
- **Hub:** Aggregation point where all room activity flows up

## Naming Conventions
- Components: PascalCase (SpaceHub.tsx, MeetupCard.tsx)
- Hooks: camelCase with `use` prefix (useSpaceContext, useMeetupState)
- GraphQL: operations in `src/graphql/`, queries/mutations/subscriptions
- Types: in `src/types/` or colocated with components
- Feature modules: `src/features/{feature-name}/`

## Common Commands
```bash
npm run dev          # Start development server
npm run build        # Production build
npm run lint         # ESLint
npm run type-check   # TypeScript checking
npm run test         # Run tests
```

## Development Rules
1. Always use TypeScript strict mode — no `any` types
2. Use shadcn/ui components before creating custom ones
3. GraphQL queries must be typed with codegen types
4. All new features must respect space-type context (Fit principle)
5. Content components must support Flow patterns (up/down hierarchy)
6. Use Tailwind utilities — no inline styles or CSS modules
7. Accessibility: ARIA labels on all interactive elements
8. Test: Unit tests for hooks, integration tests for features
```

### 4.3 Development Phases for Claude Code

#### Phase 1: Core Foundation (Weeks 1-4)

Focus on the infrastructure that everything else depends on.

**1A. Space Management System**
```
Tasks for Claude Code:
- [ ] Space CRUD (create, read, update, delete) for all 4 types
- [ ] Room management within spaces
- [ ] Space Hub aggregation component
- [ ] Spaces Home dashboard with real-time activity
- [ ] Space configuration panel (access controls, type-specific settings)
- [ ] Role-based UI rendering (Admin, Organizer, Facilitator, Moderator)

GraphQL Schema Focus:
- Space, Room, SpaceHub types
- createSpace, updateSpace, deleteSpace mutations
- spaceActivity subscription for real-time updates
```

**1B. Stream Engine**
```
Tasks for Claude Code:
- [ ] Stream component with threaded discussions
- [ ] Activity feed with rich media (text, voice, video posts)
- [ ] Stream Flow: Room streams rolling up to Space Hub
- [ ] @mentions and notification system
- [ ] Direct Message implementation
- [ ] Real-time updates via GraphQL subscriptions

Key Components:
- StreamFeed.tsx — Main feed rendering
- StreamPost.tsx — Individual post with reactions
- StreamComposer.tsx — Rich text/media post creation
- StreamThread.tsx — Threaded reply view
```

**1C. Tri-Panel Interface**
```
Tasks for Claude Code:
- [ ] Library Panel (left) — navigation, spaces, settings
- [ ] Activity Panel (center) — streams, content
- [ ] Focus Panel (right) — detail views, tools
- [ ] Responsive behavior and panel collapse
- [ ] Context-aware panel content based on space type

Components:
- AppLayout.tsx — Three-panel shell
- LibraryPanel.tsx — Navigation sidebar
- ActivityPanel.tsx — Main content area
- FocusPanel.tsx — Detail/tool panel
```

#### Phase 2: Engagement Core (Weeks 5-8)

**2A. Meetup System**
```
Tasks for Claude Code:
- [ ] Meet Now — instant one-click video
- [ ] Meet — scheduled 1-on-1
- [ ] Meetings — multi-participant group
- [ ] Webinars — host-to-audience presentation
- [ ] Broadcast — studio-quality streaming (scaffolding)
- [ ] Meetup scheduling with calendar integration
- [ ] Meetup stream → becomes thread in parent space
- [ ] Space-type availability matrix enforcement

Integration Points:
- LiveKit (already integrated — recording ~95% complete)
- Meetup state management (scheduled, live, ended)
- Recording and post-meetup resources
- Known issues: permalink uniqueness per room, recurring meeting list display
- Infrastructure: CI/CD pipeline, multi-region deployment, load balancing, auto-restart
```

**2B. Doerfy Module Integration (Preliminary Analysis)**

> **No Library/Productivity tools are built directly in BigTopa.** The Doerfy project provides the entire Productivity Toolbox and most Marketing modules. Doerfy operates as both a standalone product AND as a full module within BigTopa.

**Doerfy already has (confirmed via codebase audit Feb 15, 2026):**
- `modules/tasks/` — Kanban, lists, matrix, timebox, calendar views + contexts, hooks, store
- `modules/canvas/` — Components, elements, hooks, stores, queries
- `modules/notes/` — Components, config, hooks, queries
- `modules/posts/` — API, hooks, partials
- `modules/marketing/admin/` — CampaignManager, CampaignDetail, LeadManager
- `emails/builder/` — Drag-and-drop EmailBuilder with ComponentPalette, EmailCanvas, PropertiesPanel, EmailPreview
- `modules/marketing/landing-pages/` — Landing page builder with components and sections
- `modules/admin/email-templates/` — Email template management

**Tech Stack Bridge (key challenge):**
- BigTopa: Next.js 14 + Apollo Client + AWS AppSync + MongoDB/DynamoDB
- Doerfy: Vite + React + urql + GraphQL Yoga + Prisma/Supabase
- Doerfy monorepo: `apps/` (web, api, etc.) + `packages/` (ui, database, urql-client, auth, utils, types)

```
Tasks for Claude Code:
- [ ] Analyze Doerfy module boundaries — which modules are self-contained enough to embed?
- [ ] Map data model overlap — where do Doerfy entities (tasks, notes, canvas) connect to BigTopa entities (spaces, rooms, streams)?
- [ ] Evaluate integration approaches: iframe embed, micro-frontend, shared component library, API gateway federation
- [ ] Identify shared auth strategy — Doerfy uses JWT/Supabase auth, BigTopa uses Casdoor/Amplify
- [ ] Prototype minimal integration — e.g., render Doerfy Tasks within a BigTopa space room
- [ ] Shelves — content repositories with Flow patterns (BigTopa-native, hosts Doerfy content)
- [ ] Apps — extension slot system (framework for Doerfy modules to plug into)
```

#### Phase 3: Monetization & Marketing (Weeks 9-12)

**3A. Monetization Module**
```
Tasks for Claude Code:
- [ ] Payment integration (Stripe Connect for marketplace model)
- [ ] Subscription management UI for tenants
- [ ] Community space access: one-time, recurring, subscription plans
- [ ] Provider space: tiered services, booking + payment
- [ ] Event space: ticketing, access control, capacity
- [ ] Revenue dashboard and analytics
- [ ] Webhook handlers for payment events

Schema:
- SubscriptionPlan, Transaction, Ticket types
- Payment processing mutations
- Revenue analytics queries
```

**3B. Marketing Module (Wire Doerfy's Existing Features)**

> **Most Marketing modules already exist in Doerfy.** The work here is integration, not building from scratch.

```
Tasks for Claude Code:
- [ ] Wire Doerfy's CampaignManager into BigTopa Community/Event admin panels
- [ ] Wire Doerfy's EmailBuilder (drag-drop editor already built) into space marketing flows
- [ ] Wire Doerfy's Landing Page builder into space/event promotion
- [ ] Wire Doerfy's LeadManager into Community Space member funnels
- [ ] Wire Doerfy's Email Templates into space notification/marketing emails
- [ ] Social media integration (post scheduling, analytics) — evaluate Doerfy's current state
- [ ] Marketing automation workflows — scope against Doerfy's existing campaign system
- [ ] Campaign analytics and reporting — connect to BigTopa's space-level metrics
```

**3C. Discovery & Public Facing**
```
Tasks for Claude Code:
- [ ] Space Discovery page (public browsable directory)
- [ ] Event Discovery with filtering and categories
- [ ] Embed system (iframe codes for external sites)
- [ ] Public space profiles with SEO
- [ ] Member onboarding flows
```

#### Phase 4: Extensions & AI (Weeks 13-16)

**4A. Add-on Framework**
```
Tasks for Claude Code:
- [ ] Plugin architecture (install, configure, permissions)
- [ ] Add-on development SDK scaffolding
- [ ] Google Drive integration
- [ ] Notion integration
- [ ] Calendar integrations
- [ ] Marketplace UI for discovering/installing add-ons
```

**4B. AI Integration**

> **Historical Context:** The bot/AI layer has deep roots in BigTopa's original MVP ("BlendaBot"), which featured rule-based + NLP bots for scheduled notifications, coaching templates, badge systems, and posting confirmation. The original 3-panel event space architecture (Communications/Suggestion/Results panels) was designed around bot-guided interactions. This heritage means AI isn't an afterthought — it's returning to the platform's original vision with modern capabilities.

```
Tasks for Claude Code:
- [ ] AI-generated space banners (image gen API)
- [ ] Blog writing assistant (Claude API in Posts editor)
- [ ] Meeting summary generation
- [ ] Stream content suggestions
- [ ] Space configuration recommendations
- [ ] MCP server for BigTopa workspace data access
- [ ] Bot coaching system with configurable templates (from MVP BlendaBot concept)
- [ ] Onboarding flow with bot-guided setup
```

---

## Part 5: Claude Code Session Templates

### 5.1 Starting a New Feature Session

```bash
# Example: Starting work on the Stream Engine
claude "Read CLAUDE.md, then let's implement the Stream Engine. 
Start by:
1. Creating the GraphQL schema types for Stream, StreamPost, StreamThread
2. Building the StreamFeed component with real-time subscription support
3. Implementing the StreamComposer with rich text and media uploads
4. Adding Stream Flow logic (room → space → hub aggregation)

Use Apollo Client for data, shadcn/ui for components, Tailwind for styling.
All components must be TypeScript strict with proper interfaces."
```

### 5.2 Continuing Work Session

```bash
# Example: Continuing monetization work
claude "We're working on the Monetization Module. Check our progress in 
src/features/monetization/. Next tasks:
1. Implement Stripe Connect onboarding flow for tenants
2. Build the subscription plan builder UI
3. Add payment webhook handlers in the API layer
4. Create the revenue analytics dashboard component"
```

### 5.3 Bug Fix / Refactor Session

```bash
claude "There's an issue with Stream Flow not propagating room posts 
to the Space Hub correctly. Debug the flow in:
- src/features/stream/hooks/useStreamFlow.ts
- src/features/stream/components/StreamFeed.tsx
- src/graphql/subscriptions/streamActivity.ts

Fix the propagation logic and add unit tests."
```

---

## Part 6: Priority Matrix

### Immediate (Next 2 Weeks)

1. ~~**Set up blending-space in MCP allowed directories**~~ ✅ DONE (Feb 15, 2026)
2. ~~**Create CLAUDE.md**~~ ✅ DONE (Feb 15, 2026)
3. ~~**Structural codebase audit**~~ ✅ DONE (Feb 15, 2026) — see `docs/Plans/Codebase_Audit_Feb2026.md`
4. **Deep audit** — Execute passes from `docs/Plans/Deep_Audit_Plan.md` (Passes 1+2 unblock FitContext)
5. **FitContext** — Build on existing GraphQL data (spaceType, meetupSolutions, hubSettingInfo)

### Short-term (Weeks 3-8) — VP Foundation

6. **Community Space features** — Discovery page, public profiles, engagement-weighted streams, extended roles (Moderator, Subscriber, Visitor)
7. **Event Space features** — Time-bound lifecycle, ticketing, capacity management, event calendar UI
8. **Monetization** — Stripe Connect, subscription management, gated rooms, revenue dashboard
9. **Meetup polish** — Permalink fix, recurring meeting display, space-type availability matrix
10. **Doerfy integration analysis** — Tech stack bridge, module boundaries, auth strategy, prototype

### Medium-term (Weeks 9-16) — VP Completion

11. **Marketing integration** — Wire Doerfy's CampaignManager, EmailBuilder, LandingPages into Community/Event spaces
12. **Community Discovery** — Public-facing browse/search for spaces and events
13. **Community Space Profile** — Public landing pages for spaces
14. **FlowContext** — Build on MessageInheritance seed (content flow up/down)
15. **Digest notifications** — Configurable frequency for Community spaces

### Long-term (Post-Beta)

16. **Broadcast studio** — Multi-camera, overlays, simulcast
17. **Doerfy deep integration** — Full Productivity Toolbox (Tasks, Notes, Canvas, Posts) embedded in BigTopa spaces
18. **AI features** — Content generation, meeting summaries, smart recommendations
19. **Plugin marketplace** — Third-party ecosystem
20. **SDK release** — Core Modules as standalone services

---

## Part 7: Key Architectural Decisions for Claude Code

### 7.1 Feature Module Structure

```
src/features/
├── spaces/
│   ├── components/
│   │   ├── SpaceHub.tsx
│   │   ├── SpaceRoom.tsx
│   │   ├── SpaceConfig.tsx
│   │   └── SpacesHome.tsx
│   ├── hooks/
│   │   ├── useSpace.ts
│   │   └── useSpaceContext.ts
│   ├── graphql/
│   │   ├── queries.ts
│   │   ├── mutations.ts
│   │   └── subscriptions.ts
│   ├── types.ts
│   └── index.ts
├── stream/
├── meetups/
├── library/
├── monetization/
├── marketing/
└── discovery/
```

### 7.2 Fit Context System

```typescript
// Core context that drives adaptive UI
interface FitContext {
  spaceType: 'work' | 'community' | 'provider' | 'event';
  userRole: 'admin' | 'organizer' | 'facilitator' | 'moderator' | 'member';
  subscriptionTier: 'free' | 'team' | 'pro';
  availableMeetups: MeetupType[];
  availableLibraryTools: LibraryTool[];
  monetizationEnabled: boolean;
  marketingEnabled: boolean;
}

// Hook that all components use to adapt
const useFitContext = (): FitContext => { ... }
```

### 7.3 Flow Content System

```typescript
// Content reference system (no duplication)
interface ContentReference {
  contentId: string;
  sourceLocation: string;     // room/space/hub where created
  flowDirection: 'up' | 'down' | 'both';
  accessControl: AccessLevel;
  metadata: ContentMetadata;
}

// Hook for managing content flow
const useContentFlow = (shelfId: string): {
  flowDown: (content: Content) => void;  // parent → children
  flowUp: (content: Content) => void;    // children → parent
  references: ContentReference[];
} => { ... }
```

---

## Appendix A: Tenant Use Case Domains

The platform serves 12+ vertical markets: Creator Economy, Membership Organizations, Education, Healthcare, Event Management, Marketplace, Non-profit, Professional Services, Religious Organizations, Technology & Development, Creative & Design, and more. Each domain maps to different combinations of space types, extension modules, and add-ons.

## Appendix B: Competitor Quick Reference

| Competitor | Weakness BigTopa Exploits |
|-----------|---------------------------|
| Slack | No content creation, no meetups, no monetization |
| Teams | Over-complex for SMBs, rigid hierarchy |
| Zoom | Meeting-only, no persistent spaces or content |
| Circle | Community-only, weak collaboration tools |
| Notion/ClickUp | No real-time communication or video |
| Kajabi | Rigid, creator-focused, weak team collaboration |

---

## Appendix C: Notion Workspace Reference

The BigTopa Notion workspace (https://www.notion.so/poily/BigTopa-a2be4263b42b4fa9a2ec138a1ef27577) contains comprehensive product documentation including:

- **Monetization** — Subscription lifecycle, pricing models, metered/premium features
- **Product Guide** — Space types, Library tools, Meetup types, competitive analysis
- **Library** — Productivity Toolbox, Presence, Co-browsing, Agile Features, Developer Guide
- **Meetup KT** — LiveKit technical progress, team knowledge transfer, known issues
- **Beta Launch** — VP phases, pricing tiers, target segments, integration opportunities
- **Product Feature Plan** — Stream 2.0, Moderation, Notifications, Desktop, AI Playbook, Tenant Use Cases
- **Technology** — Competitor integrations, simulcasting, VR/plugin architecture
- **Brand Story** — Messaging, elevator pitches, brand positioning
- **Marketing Core** — Email campaigns, landing pages, social integration, automation

This Notion workspace is also accessible via Claude Desktop's Notion MCP connector for live reference during development sessions.

---

*This document is maintained at `docs/Plans/ClaudeCode_Plan.md` within the blending-space project. A condensed version should also exist as `CLAUDE.md` at the project root for automatic Claude Code context loading.*
