# CLAUDE.md — BigTopa blending-space

## Project Overview
BigTopa is a Unified Engagement Platform (multitenant SaaS) for virtual collaboration and engagement. This repo contains the full-stack frontend application. Tenants create adaptive virtual spaces (Work, Community, Provider, Event) with integrated communication, content, and monetization tools.

**Codebase audit:** `docs/Plans/Codebase_Audit_Feb2026.md`

## Tech Stack
- **Framework:** Next.js 14 (App Router) with parallel routes for three-panel layout
- **Language:** TypeScript ^5 (strict mode)
- **Styling:** Tailwind CSS 3 + SCSS Modules (`.module.scss` used throughout)
- **Data Layer:** Apollo Client ^3.13 → GraphQL (AWS AppSync) with codegen
- **State:** React Context providers (15+) + Apollo Cache + RxJS (meetup reactive patterns)
- **Real-time:** GraphQL Subscriptions (AppSync) + Socket.io (meetup) + Pusher (notifications)
- **Auth:** AWS Amplify + Casdoor (SSO/OAuth)
- **Video:** LiveKit client ^2.13 with Krisp noise filter + track processors
- **Rich Text:** TipTap (starter-kit, mentions, links, images, code-blocks, text-align)
- **Forms:** react-hook-form + zod validation
- **Tables:** @tanstack/react-table + react-virtual
- **DnD:** @dnd-kit/core + sortable
- **Canvas (unused):** @xyflow/react ^12.4 installed but not wired up
- **Testing:** Vitest + Testing Library
- **Storybook:** v7.6.7
- **PWA:** @ducanh2912/next-pwa
- **Package Manager:** Yarn 4.9.1
- **Node:** 20.x required

## Architecture Principles

### Fit (Adaptive Features) — NOT YET IMPLEMENTED
Features adapt to context — space type determines available meetups, library tools, monetization, and UI. User role determines permissions. Subscription tier determines feature depth. The GraphQL schema already has `spaceType`, `meetupSolutions`, and `hubSettingInfo` — FitContext needs to consume these. **This is the #1 development priority.**

### Flow (Content Hierarchy) — SEED EXISTS
Content flows through the hierarchy: Room → Space Hub → Spaces Home. `MessageInheritance` type (source, link, breadcrumb) exists in `graphql/schema/client.graphql` — this is the seed of the Flow system. Full FlowContext with shelf flow up/down still needs to be built.

### Composable (MACH Architecture)
Core Modules (Stream, Meetups, Marketing, Monetization) designed to work as integrated platform features AND as standalone APIs/SDKs. Microservices backend. API-first. Cloud-native on AWS.

### Doerfy Integration Strategy
**No Library/Productivity tools are built directly in BigTopa.** The Doerfy project provides the entire Productivity Toolbox (Notes, Tasks, Canvas, Posts) and most Marketing modules. Doerfy operates as both a standalone product AND as a full module within BigTopa.

**Doerfy already provides:**
- **Tasks** — Kanban, lists, matrix, timebox, calendar views (dual-vertical Outcome/Time framework)
- **Canvas** — Full visual collaboration with elements, hooks, stores
- **Notes** — Complete note-taking with config, hooks, components
- **Posts** — Content creation with API, hooks, partials
- **Marketing Admin** — CampaignManager, LeadManager, CampaignForm
- **Email Builder** — Drag-and-drop with ComponentPalette, EmailCanvas, PropertiesPanel, EmailPreview
- **Landing Pages** — Builder with components and sections
- **Email Templates** — Admin module
- **Plus:** Goals, habits, stories, time-boxes, collaborations, presence, work-tracking, AI conversations

**Tech stack bridge needed:**
- BigTopa: Next.js 14 + Apollo Client + AWS AppSync + MongoDB/DynamoDB
- Doerfy: Vite + React + urql + GraphQL Yoga + Prisma/Supabase
- Integration approach TBD — preliminary analysis required for how Doerfy modules embed within BigTopa's Next.js shell while maintaining their own data layer or bridging to BigTopa's

**Doerfy project:** `C:\Users\gsbra\Documents\Apps\doerfy`
**Doerfy monorepo structure:** `apps/` (web, api, goal-gauntlet, elephant-bites, etc.) + `packages/` (ui, database, urql-client, auth, utils, types)

## Actual File Structure

```
blending-space/
├── app/                              # Next.js App Router
│   ├── account/                      # Account management + auth
│   ├── embed/blog/                   # Blog embed for external sites
│   ├── integration/                  # Third-party integrations
│   └── [tenant]/                     # Tenant-scoped routing
│       ├── @header/                  # Header (parallel route)
│       ├── map/                      # Map view
│       ├── user/                     # User profile
│       ├── viewall/[spaceId]/        # Space overview
│       └── [space]/                  # Space page
│           └── [room]/               # Room — THREE-PANEL LAYOUT
│               ├── @sidemenu/        # LEFT panel (parallel route)
│               ├── @center/          # CENTER panel (parallel route)
│               ├── children          # RIGHT panel (default slot)
│               ├── stream/
│               ├── meetups/[meetup]/  # Meetup with own stream, shelves, etc.
│               ├── blogs/
│               ├── messages/
│               ├── shelves/
│               ├── participants/
│               ├── mentions/
│               ├── saved/
│               ├── archive/
│               ├── contents/
│               ├── settings/
│               ├── apps/
│               ├── rooms/
│               └── toolbox/
├── partials/                         # ATOMIC DESIGN component library
│   ├── atoms/                        # Basic UI (Avatar, Loader, Forms, Tooltip, etc.)
│   ├── molecules/                    # Composite (Editor, Panel, Post, Table, Modal, etc.)
│   ├── organism/                     # Complex sections (Streams, Threads, Shelf, Cards, etc.)
│   ├── templates/                    # Page templates (messages, contents, notion, google-drive)
│   ├── pages/                        # Page compositions (stream, blog, shelves, participants, etc.)
│   ├── ui/                           # Specialized (auth, meetup, button, forms, menu)
│   └── hoc/                          # Higher-order components
├── packages/                         # Internal packages (monorepo-style)
│   ├── av-meetup-core/               # Meetup services, schemas, types, enums
│   ├── av-meetup-react/              # React components + hooks for LiveKit
│   └── av-meetup-layouts/            # Grid layout containers
├── graphql/                          # GraphQL operations (18 files) + schema + cache
│   ├── space.graphql.ts              # Space CRUD, spaceType, meetupSolutions, hubSettings
│   ├── room.graphql.ts
│   ├── meetup.graphql.ts
│   ├── blog.graphql.ts
│   ├── thread.graphql.ts
│   ├── direct-message.graphql.ts
│   ├── shelf.graphql.ts
│   ├── participant.graphql.ts
│   ├── tasks.graphql.ts
│   ├── tenant.graphql.ts
│   ├── user.graphql.ts
│   ├── notification.graphql.ts
│   ├── ...and more
│   └── schema/client.graphql         # Client extensions (MessageInheritance = Flow seed)
├── context/                          # React Context providers (15+)
│   ├── Space.context.tsx             # Current space + HomeSpace default
│   ├── Room.context.tsx
│   ├── Tenant.context.tsx
│   ├── Panel.context.tsx             # Three-panel state management
│   ├── Auth.context.tsx              # Casdoor auth
│   ├── Meetup.context.tsx
│   ├── UserRoleAccess.context.tsx    # Role-based access control
│   ├── PageAccess.context.tsx
│   └── ...
├── hooks/                            # Custom hooks
│   ├── api/                          # Data hooks (auth, meetup, direct-message, user, etc.)
│   ├── interface/                    # UI hooks
│   └── utils/                        # Utility hooks
├── types/                            # TypeScript types + generated GraphQL types
├── utils/                            # Utilities (auth, date, image, meetup, storage, access)
├── library/                          # Third-party lib wrappers (apollo, tiptap, axios, toast)
├── configs/                          # AWS, images, themes config
├── data/                             # Static data (menu, icons, spaces, access levels)
├── routes/                           # Route constants
├── styles/                           # Global styles
├── public/                           # Static assets
├── .storybook/                       # Storybook config
├── docs/Plans/                       # Working implementation docs (local only)
├── codegen.ts                        # GraphQL codegen config
├── CLAUDE.md                         # ← YOU ARE HERE
└── package.json
```

## What's Built vs What's Needed

### ✅ Complete / Substantial
- **Stream** — Full activity feed with threading, reactions, rich media
- **Meetups** — LiveKit packages (core, react, layouts), recording ~95%, screen share, whisper, breakout rooms, direct calls
- **Blogs/Posts** — TipTap rich editor, blog pages, external embed system
- **Direct Messages** — Full implementation with GraphQL
- **Shelves** — Content repository with hooks and GraphQL
- **Participants** — Member management, invitations, role display
- **Three-Panel Layout** — Parallel routes (@sidemenu, @center, children) + PanelProvider
- **Auth** — Casdoor + AWS Amplify, role-based access contexts
- **Tenant/Space/Room** — Full hierarchy with GraphQL CRUD
- **Notifications** — Real-time via Pusher, notification menu
- **Notion + Google Drive** — Integration templates exist
- **Storybook + Testing** — Configured and available

### 🔧 Partially Built
- **Content Flow** — MessageInheritance type exists (source, link, breadcrumb), no FlowContext
- **Blog Embed** — Works for blogs only, no general embed system

### 🟡 Provided by Doerfy (NOT built in BigTopa)
These features exist in the Doerfy project and will be integrated as modules:
- **Tasks** — Full Kanban, lists, matrix, timebox, calendar (Doerfy `modules/tasks/`)
- **Canvas** — Full visual collaboration (Doerfy `modules/canvas/`)
- **Notes** — Complete note-taking (Doerfy `modules/notes/`)
- **Posts** — Content creation (Doerfy `modules/posts/`)
- **Marketing** — CampaignManager, LeadManager, EmailBuilder, Landing Pages (Doerfy `modules/marketing/` + `modules/admin/`)
- **Email Builder** — Drag-and-drop builder (Doerfy `emails/builder/`)
- **Integration requires:** Tech stack bridging (Doerfy: Vite+urql+Prisma/Supabase ↔ BigTopa: Next.js+Apollo+AppSync/MongoDB)

### ❌ Not Built — Beta/VP Priority (Community + Event + Monetization + Marketing)
1. **FitContext** — #1 priority. Data exists in GraphQL (spaceType, meetupSolutions, hubSettingInfo). Needs React context + hook
2. **Community Space features** — Discovery page, public profiles, engagement-weighted streams, extended roles (Moderator, Subscriber, Visitor)
3. **Event Space features** — Time-bound lifecycle, ticketing, capacity management, event calendar UI
4. **Monetization** — Stripe Connect, subscription management, gated rooms, revenue dashboard
5. **Doerfy Module Integration** — Preliminary analysis for embedding Doerfy features within BigTopa (tech stack bridge)
6. **Marketing Integration** — Wire Doerfy's existing CampaignManager, EmailBuilder, LandingPages into BigTopa's Community/Event spaces
7. **FlowContext** — Build on MessageInheritance seed
8. **Discovery Pages** — Public space/event browsing and search
9. **Community Space Profile** — Public landing page for spaces
10. **Digest Notifications** — Configurable frequency for Community spaces
11. **AI Integration** — Claude API, meeting summaries, content suggestions
12. **Gamification** — Badges, points, leaderboards
13. **Broadcast Studio** — Multi-camera, overlays, simulcast

## Common Commands
```bash
yarn dev             # Start development server
yarn build           # Production build
yarn lint            # ESLint
yarn typescript      # TypeScript type checking
yarn test            # Vitest tests
yarn compile         # GraphQL codegen
yarn storybook       # Storybook dev server (port 6006)
```

## Development Rules

### Follow Existing Patterns
- **DO** use Atomic Design: atoms → molecules → organism → templates → pages
- **DO** use Next.js parallel routes for panel-based layouts
- **DO** place GraphQL operations in `graphql/{entity}.graphql.ts`
- **DO** create React contexts in `context/` for feature state
- **DO** create hooks in `hooks/api/` for data operations
- **DO** use SCSS modules (`.module.scss`) for component-scoped styles alongside Tailwind
- **DON'T** create a `src/features/` directory — that's not this project's pattern
- **DON'T** use inline styles

### TypeScript
- Strict mode — zero `any` types
- Explicit return types on exported functions
- Use discriminated unions for variant types (space types, meetup types)
- GraphQL types generated via codegen — never manual API types

### Components
- Check `partials/atoms/` before building new base components
- All interactive elements need ARIA labels
- New features should include Storybook stories
- Use react-hook-form + zod for form validation

### GraphQL
- Operations colocated in `graphql/{entity}.graphql.ts`
- Always use codegen types (`yarn compile` after schema changes)
- Subscriptions for all real-time features
- Optimistic updates for UX-critical mutations
- Server-side fetching in layouts (see `app/[tenant]/[space]/[room]/layout.tsx` pattern)
- New GraphQL operations not yet in codegen: use `import gql from "graphql-tag"` (not `import { gql } from "@type/gql"` — that returns `unknown` for unregistered ops)

### AppSync + Lambda — Critical Patterns (learned the hard way)

**VTL response envelope:** All Lambda functions MUST return `{ data: result }`. The AppSync VTL response template unwraps `.data` — returning values directly produces null at the AppSync layer regardless of what the Lambda returns. "Cannot return null for non-nullable type" almost always means the Lambda returned without the `{ data }` wrapper, NOT that the resolver is broken.

**Auth architecture — do not change:**
- Default auth: `AWS_LAMBDA` (always-authorized Lambda authorizer)
- Additional mode: `API_KEY` only (public/storefront/webhook)
- NO `AMAZON_COGNITO_USER_POOLS` in `additionalAuthorizationModes`
- Apollo client sends Cognito JWTs → AppSync finds no USER_POOLS mode → falls through to Lambda authorizer → passes. This is intentional. Adding Cognito as an additional mode breaks this fallthrough.

**Apollo batching + auth:** Apollo batches simultaneous queries into one HTTP request. If any field in the batch has a stricter auth directive, AppSync rejects the entire batch. When debugging "Not Authorized" on a new query, check `errors[].path` in the Network response — the failing field may be a different query in the same batch.

**`@aws_api_key` on types — when to add and when not to:**
- **Safe:** Add `@aws_api_key` (alongside `@aws_lambda`) on types returned *only* by `@aws_api_key` operations — e.g. `OrderResult`, `ConfirmOrderResult`, `SpaceEvent`. Without it, API_KEY requests can invoke the mutation but cannot read fields on the returned type ("Not Authorized to access X on type Y").
- **Do NOT add:** Types returned by *both* Lambda-auth admin queries AND public API_KEY queries — e.g. `Product`, `ShopCampaign`. Adding `@aws_api_key` to these locks out Lambda-auth admin reads.
- **Rule:** if a type is only ever returned through public endpoints → add both directives. If admin endpoints also return it → annotate only the query/mutation operation, not the type.

**Enum casing:** AppSync schema enums are UPPERCASE (`ACTIVE`, `DRAFT`, `SELF`, `PRINTIFY`). Frontend forms must `.toUpperCase()` enum values before submitting. Stale lowercase data in MongoDB requires a migration script.

**BigtopaAdministration Lambda guard:** New read-only admin queries need an early-dispatch block before the JWT + tenant_id header guards. Mutations must still go through the full JWT check.

### Testing
- Vitest for unit tests
- Testing Library for component tests
- Run `yarn test` before committing

## Key Patterns

### Three-Panel Layout
```
[room]/layout.tsx wraps:
  SpaceProvider → RoomProvider → PanelProvider → MuteStatusProvider
    → ChildrenWrapper(left=@sidemenu, center=@center, right=children)
```

### Provider Chain (from layout.tsx)
```typescript
<SpaceProvider params={params} data={data}>
  <RoomProvider space={space}>
    <PanelProvider>
      <MuteStatusProvider>
        <MeetupCallWrapper />
        <ChildrenWrapper left={sidemenu} center={center} right={children} />
      </MuteStatusProvider>
    </PanelProvider>
  </RoomProvider>
</SpaceProvider>
```

### FitContext (TO BUILD — #1 PRIORITY)
```typescript
// Build in context/Fit.context.tsx
// Consumes existing Space.context data: spaceType, meetupSolutions, hubSettingInfo
interface FitContext {
  spaceType: 'work' | 'community' | 'provider' | 'event';
  userRole: string;
  subscriptionTier: 'free' | 'team' | 'pro';
  availableMeetups: { broadCast: boolean; meet: boolean; meetings: boolean; webinars: boolean };
  monetizationEnabled: boolean;
  marketingEnabled: boolean;
}
const useFitContext = (): FitContext => { /* derive from Space.context + UserRoleAccess.context */ }
```

### GraphQL Data Already Supporting Fit
```graphql
# Space already returns:
spaceType                    # work | community | provider | event
meetupSolutions {            # per-space meetup availability
  broadCast, meet, meetings, webinars
}
hubSettingInfo {
  settings {
    spaceAccess              # open | public | secret | invitation
    participantAccess {      # granular permissions
      creatingRoom, invitingParticipants, publishingPosts, libraryCollection
    }
  }
}
```

### MessageInheritance (Flow Seed)
```graphql
# In graphql/schema/client.graphql — client-side extension
type MessageInheritance {
  source: String!    # originating room/space
  link: String!      # reference link
  breadcrumb: String! # navigation trail
}
extend type Message {
  inheritance: MessageInheritance
}
```

## Space Type Differentiation (via FitContext)

| Dimension | Work | Community |
|-----------|------|-----------|
| Access | Invitation-only | Discovery page, public links |
| Stream | Recency + task relevance | Engagement + trending |
| Posts | Docs-oriented | Blog-oriented |
| Tasks | Full Kanban for all | Admin-only, simplified |
| Meetups | Meet Now, Meet, Meetings | + Webinars, Broadcast |
| Monetization | None | Full stack |
| Marketing | None | Campaigns, landing pages |
| Roles | Owner, Admin, Member, Guest | + Moderator, Subscriber, Visitor |
| Notifications | Real-time, task-focused | Digest-based, engagement-oriented |

## Current Development Priorities (Beta/VP Focus)
1. **FitContext** — Build the adaptive context system on existing GraphQL data
2. **Community Spaces** — Discovery page, public profiles, engagement-weighted streams, extended roles
3. **Event Spaces** — Time-bound lifecycle, ticketing, capacity, event calendar UI
4. **Monetization** — Stripe Connect, subscription management, gated rooms, revenue dashboard
5. **Doerfy Integration Analysis** — Tech stack bridging strategy for embedding Doerfy modules in BigTopa
6. **Marketing Integration** — Wire Doerfy's CampaignManager, EmailBuilder, LandingPages into Community/Event spaces
7. **FlowContext** — Extend MessageInheritance into full content flow system
8. **Discovery** — Public space/event browsing and search

> **Note:** Library/Productivity tools (Notes, Tasks, Canvas, Posts) are NOT built in BigTopa. They come from Doerfy. Marketing modules also largely come from Doerfy's /admin.

## External References
- **Notion workspace:** https://www.notion.so/poily/BigTopa-a2be4263b42b4fa9a2ec138a1ef27577
- **Codebase audit:** `docs/Plans/Codebase_Audit_Feb2026.md`
- **Competitive analysis, brand story, patents** — see Notion workspace

## Shared Docs Sync

Two docs are shared with the backend repo via S3. **Always sync at the start of every session and after any update.**

**S3 bucket:** `development-bigtopa-bucket/shared-docs/`
**Local paths:** `docs/architecture/back-front-colab.md`, `docs/architecture/back-front-kt.md`

```bash
# Pull latest from S3 (run at session start):
aws s3 cp s3://development-bigtopa-bucket/shared-docs/back-front-colab.md docs/architecture/back-front-colab.md
aws s3 cp s3://development-bigtopa-bucket/shared-docs/back-front-kt.md docs/architecture/back-front-kt.md

# Push to S3 (run after any doc update):
aws s3 cp docs/architecture/back-front-colab.md s3://development-bigtopa-bucket/shared-docs/back-front-colab.md
aws s3 cp docs/architecture/back-front-kt.md s3://development-bigtopa-bucket/shared-docs/back-front-kt.md
```

---

## Agent Coordination

**Start every session by opening the Agent Hub:**
https://www.notion.so/3254da91025e8120ae16c6d113393a91

**Your role as frontend agent:**
1. Read **Status Dashboard** in `Event_Backend_Handoff` — check for ✅ Done rows
2. Read **Ready for Frontend** — these are completed backend tasks waiting for you to wire up. Each entry tells you exactly which file and how many lines.
3. If blocked or need backend input, write to **Questions & Blockers** in the relevant handoff

**Do not** edit Architecture docs or Roadmaps — those are architect-owned.

**Notion MCP config** (`.mcp.json` at repo root):
```json
{
  "mcpServers": {
    "notion": {
      "command": "npx",
      "args": ["-y", "@notionhq/notion-mcp-server"],
      "env": { "NOTION_TOKEN": "<your-integration-token>" }
    }
  }
}
```
