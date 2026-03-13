# BigTopa Codebase Audit — February 15, 2026

**Audited by:** Claude (Desktop, via MCP Filesystem)
**Project:** `C:\Users\gsbra\Documents\Apps\blending-space`
**Purpose:** Map what's actually built against the ClaudeCode_Plan.md development phases

---

## 1. CRITICAL FINDING: Actual Structure ≠ Planned Structure

The ClaudeCode_Plan.md proposes a `src/features/{feature-name}/` module structure. **The actual codebase does NOT use this pattern.** It uses:

- **Atomic Design** for components (`partials/atoms → molecules → organism → templates → pages`)
- **Next.js App Router parallel routes** for the three-panel layout
- **Flat top-level directories** for cross-cutting concerns (`graphql/`, `hooks/`, `context/`, `utils/`, `types/`)
- **Internal packages** for meetups (`packages/av-meetup-core`, `av-meetup-react`, `av-meetup-layouts`)

**Recommendation:** CLAUDE.md and development plan must reflect the ACTUAL architecture. Don't refactor to `src/features/` — build within the existing patterns.

---

## 2. Routing Architecture — BUILT

The URL hierarchy follows the domain model perfectly:

```
app/
├── account/                         # Account management
│   ├── (auth)/                      # Login/signup
│   └── dashboard/                   # User dashboard
├── embed/
│   └── blog/                        # Blog embed for external sites
├── integration/                     # Third-party integrations
├── [tenant]/                        # Tenant-scoped routing
│   ├── @header/                     # Header parallel route
│   ├── map/                         # Map view
│   ├── user/                        # User profile
│   ├── viewall/[spaceId]/           # Space overview
│   └── [space]/                     # Space page
│       └── [room]/                  # Room with three-panel layout
│           ├── @sidemenu/           # LEFT PANEL (parallel route)
│           ├── @center/             # CENTER PANEL (parallel route)
│           ├── children             # RIGHT PANEL (default slot)
│           ├── stream/              # Stream feature
│           ├── meetups/             # Meetup listing + [meetup]/ dynamic
│           ├── blogs/               # Posts/Blogs
│           ├── messages/            # Direct Messages
│           ├── shelves/             # Shelf content
│           ├── participants/        # Member management
│           ├── mentions/            # @mentions
│           ├── saved/               # Saved items
│           ├── archive/             # Archived content
│           ├── contents/            # Content management
│           ├── settings/            # Room/space settings
│           ├── apps/                # Installed apps
│           ├── rooms/               # Sub-rooms
│           ├── toolbox/             # Library toolbox
│           └── home/                # Room home
```

### Three-Panel Layout Implementation
- **NOT** via custom `AppLayout.tsx` components (as the plan suggested)
- **IS** via Next.js parallel routes: `@sidemenu` (left), `@center` (center), children (right)
- `ChildrenWrapper.tsx` assembles the three slots
- `Panel.context.tsx` manages panel show/hide/resize state
- `layout.tsx` wraps everything in providers: SpaceProvider → RoomProvider → PanelProvider → MuteStatusProvider

---

## 3. Feature Audit — What's Built vs Planned

### ✅ COMPLETE / SUBSTANTIAL

| Feature | Evidence | Notes |
|---------|----------|-------|
| **Stream** | Route, page partials, `useStream` hook, GraphQL ops, `partials/organism/Streams`, `partials/pages/stream` | Core messaging/activity feed is built |
| **Meetups (LiveKit)** | Full `packages/av-meetup-*` packages, routes with `[meetup]` dynamic, contexts, hooks (mute, participant state, whisper, screen share, direct call) | Most mature feature. LiveKit client `^2.13.3`, Krisp noise filter, track processors. Each meetup has its own stream, shelves, blogs, participants, breakout-rooms, agenda |
| **Blogs/Posts** | Route at `/blogs/`, `partials/pages/blog`, `graphql/blog.graphql.ts`, TipTap editor with rich extensions, `useGetBlogDetails` hook, embed route at `app/embed/blog/` | Blog embed for external sites already exists |
| **Direct Messages** | Route at `/messages/`, `partials/templates/messages`, `graphql/direct-message.graphql.ts`, `hooks/api/direct-message/` | |
| **Shelves** | Route at `/shelves/`, `partials/organism/Shelf`, `graphql/shelf.graphql.ts`, `useShelf` hook, center panel shelves view | |
| **Participants** | Route at `/participants/`, `partials/pages/participants`, `graphql/participant.graphql.ts`, `useGetAllSpaceMembers`, `useInviteUser`, `useWithdrawInvite` | Invite system exists |
| **Threading** | `partials/organism/Threads`, `graphql/thread.graphql.ts` | |
| **Mentions** | Route + page + GraphQL | |
| **Auth (Casdoor)** | `Auth.context.tsx`, `hooks/api/auth/`, `utils/auth/`, `partials/ui/auth/`, AWS Amplify + Casdoor integration | |
| **Tenant System** | `Tenant.context.tsx`, `graphql/tenant.graphql.ts`, `[tenant]` route structure | Subdomain routing works |
| **Space Management** | `Space.context.tsx`, `graphql/space.graphql.ts` with spaceType, meetupSolutions, hubSettingInfo (access, permissions, participant access), `useEditSpace` hook | spaceType field exists on Space model! |
| **Room Management** | `Room.context.tsx`, `graphql/room.graphql.ts`, `/rooms/` route | |
| **Role-Based Access** | `UserRoleAccess.context.tsx`, `PageAccess.context.tsx`, `utils/access/` | |
| **Notifications** | `Notification.context.tsx`, `partials/organism/NotificationMenu`, `graphql/notification.graphql.ts`, push notifications atom | |
| **Content Management** | `graphql/contents.graphql.ts`, `partials/pages/contents`, `partials/templates/contents` | |
| **Saved Items** | Route + page + GraphQL | |
| **Archive** | Route + page | |
| **Apps/Integrations** | Route, `graphql/apps.graphql.ts`, `partials/pages/apps`, `partials/templates/manageApps` | |
| **Notion Integration** | `partials/templates/notion/` with hooks, layout, page. `notion-client` + `react-notion-x` in deps | |
| **Google Drive Integration** | `partials/templates/google-drive/` + center template | |
| **Rich Text Editor** | TipTap with: starter-kit, mentions, links, images, code-blocks, text-align, placeholder, text-style | |
| **Storybook** | v7.6.7 configured in `.storybook/` | |
| **Testing** | Vitest + Testing Library + jsdom | |
| **PWA** | `@ducanh2912/next-pwa` configured | |

### 🔧 PARTIALLY BUILT / SCAFFOLDED

| Feature | Evidence | Gap |
|---------|----------|-----|
| **Tasks** | `graphql/tasks.graphql.ts` exists | GraphQL schema only. **Will NOT be built in BigTopa** — Doerfy provides full Tasks module |
| **Collections** | `graphql/collection.graphql.ts` exists | Minimal UI |
| **Toolbox** | Route at `/toolbox/`, `partials/pages/toolbox` | May serve as Doerfy module integration point |
| **Content Flow (early)** | `MessageInheritance` type in `graphql/schema/client.graphql` with `source`, `link`, `breadcrumb` fields | This is the seed of Flow! But no FlowContext, no shelf flow up/down |
| **Canvas** | `@xyflow/react ^12.4.2` in `package.json` | Zero usage in codebase. **Will NOT be built in BigTopa** — Doerfy provides full Canvas module |
| **Meetup Mirror** | `app/[tenant]/[space]/[room]/meetups/mirror/` route exists | Likely for screen mirroring/secondary display |
| **Blog Embed** | `app/embed/blog/` exists | Only blog embeds — no general space/event embed system |

### ❌ NOT BUILT

| Feature | Plan Phase | Notes |
|---------|-----------|-------|
| **FitContext** | Phase 1 | The foundational context that drives space-type-aware UI. `spaceType` field exists in GraphQL but no FitContext provider |
| **FlowContext** | Phase 1 | Content flow up/down system. `MessageInheritance` is the seed but no hooks/context |
| **Notes** (standalone tool) | Phase 2 | No Notes feature beyond what's in Stream/Blog |
| **Canvas** (whiteboard) | Phase 2 | Dependency installed, zero code |
| **Discovery Pages** | Phase 3 | No public-facing space/event browsing |
| **Monetization** | Phase 3 | No Stripe, no subscription management, no ticketing, no revenue dashboard |
| **Marketing** | Phase 3 | No email campaigns, no landing page builder, no automation |
| **Gamification** | Phase 4 | No badges, points, leaderboards |
| **AI Integration** | Phase 4 | No Claude API, no meeting summaries, no content suggestions |
| **Event Lifecycle** | Phase 3 | No time-bound space logic, no pre/during/post states |
| **Broadcast Studio** | Phase 4 | No multi-camera, overlays, simulcast |
| **Digest Notifications** | Phase 3 | Only real-time notifications exist |
| **Community Space Profile Page** | Phase 3 | No public landing page for spaces |
| **Space-type UI Differentiation** | Phase 1 | spaceType field exists but UI doesn't adapt behavior based on it |

---

## 4. Key Technical Details

### Dependencies (confirmed from package.json)
| Category | Package | Version |
|----------|---------|---------|
| Framework | next | ^14.2.25 |
| Language | typescript | ^5 |
| GraphQL | @apollo/client | ^3.13.7 |
| Video | livekit-client | ^2.13.3 |
| Noise Filter | @livekit/krisp-noise-filter | ^0.3.4 |
| Video Processing | @livekit/track-processors | ^0.5.7 |
| Rich Text | @tiptap/* | ^2.1-2.8 |
| Canvas (unused) | @xyflow/react | ^12.4.2 |
| State | rxjs | ^7.8.1 |
| Real-time | socket.io-client | ^4.8.1 |
| Real-time | pusher-js | ^8.4.0 |
| Forms | react-hook-form + zod | ^7.49.2 / ^3.22.4 |
| Tables | @tanstack/react-table | ^8.11.8 |
| DnD | @dnd-kit/core + sortable | ^6.3.1 / ^10.0.0 |
| Auth | aws-amplify | ^6.0.13 |
| Styling | tailwindcss | 3 |
| Styling | sass | ^1.69.7 |
| Testing | vitest | ^1.1.1 |
| Storybook | storybook | 7.6.7 |
| Package Manager | yarn | 4.9.1 |
| Node | 20.x | required |

**Note:** Uses BOTH Tailwind AND SCSS modules (`.module.scss` files throughout). The plan says "no CSS modules" but the codebase uses SCSS modules extensively.

### Real-time Architecture (3 channels)
1. **GraphQL Subscriptions** via AWS AppSync (stream updates, space activity)
2. **Socket.io** via meetup services (meetup state, participant tracking, whisper)
3. **Pusher** (push notifications, presence)

### Data Flow
- GraphQL codegen configured (`codegen.ts`) generating types from schema
- Apollo Client with SSR support (`@apollo/experimental-nextjs-app-support`)
- Server-side data fetching in layouts (see `[room]/layout.tsx` — fetches space data server-side)
- Client-side state via React Context providers

---

## 5. GraphQL Schema — What Exists

The `spaceType` field already exists on the Space type, and spaces already have:
- `meetupSolutions` config (broadCast, meet, meetings, webinars) — per-space meetup type control
- `hubSettingInfo.settings.spaceAccess` — access control
- `hubSettingInfo.settings.profileVisibility` — DM, meet, location, posts visibility
- `hubSettingInfo.settings.participantAccess` — room creation, inviting, publishing, library permissions

This means **FitContext can be built on top of existing GraphQL data** — `spaceType` + `meetupSolutions` + `hubSettingInfo` already provide the raw data that FitContext needs to consume.

---

## 6. Doerfy Integration Strategy — REVISED Feb 15, 2026

**No Library/Productivity tools are built directly in BigTopa.** The Doerfy project (`C:\Users\gsbra\Documents\Apps\doerfy`) provides the entire Productivity Toolbox AND most Marketing modules. Doerfy operates as both a standalone product and a full module within BigTopa.

### What Doerfy Already Has (confirmed via filesystem audit)

**Productivity Toolbox:**
- `modules/tasks/` — Kanban, lists, matrix, timebox, calendar views + contexts, hooks, store, queries
- `modules/canvas/` — Components, elements, hooks, stores, queries
- `modules/notes/` — Components, config, hooks, queries
- `modules/posts/` — API, hooks, partials
- Plus: goals, habits, stories, time-boxes, collaborations, presence, work-tracking, AI conversations

**Marketing (already in Doerfy /admin):**
- `modules/marketing/admin/` — CampaignManager, CampaignDetail, LeadManager, CampaignForm
- `emails/builder/` — Full drag-and-drop EmailBuilder (ComponentPalette, EmailCanvas, PropertiesPanel, EmailPreview, multiple versions)
- `modules/marketing/landing-pages/` — Landing page builder with components and sections
- `modules/admin/email-templates/` — Email template management
- `modules/admin/ai-settings/` — AI configuration

**Doerfy Framework:**
- Dual-Vertical Structure: Outcome Space (Theme → Mega Do → Project → Todo) + Time Space (Do Queue → Do → Doing → Do Today → Do Now → Done)
- Continuous Improvement Method: Planning, doing, reviewing cycles
- Three implementations: Personal, Business, Professional Workspaces

### Tech Stack Bridge Challenge

| Layer | BigTopa | Doerfy |
|-------|---------|--------|
| Frontend | Next.js 14 (App Router) | Vite + React |
| GraphQL Client | Apollo Client | urql |
| GraphQL Server | AWS AppSync | GraphQL Yoga + Express |
| Database | MongoDB + DynamoDB | Prisma + Supabase (PostgreSQL) |
| Auth | Casdoor + AWS Amplify | JWT + Supabase Auth |
| Package Manager | Yarn 4.9 | pnpm |
| Monorepo | None (single app) | Turborepo |

### Integration Approach (Preliminary Analysis Needed)

Possible strategies to evaluate:
1. **Micro-frontend** — Doerfy modules render as independent React apps within BigTopa's layout (Module Federation or iframe)
2. **Shared component library** — Extract Doerfy's `packages/ui` components for use in BigTopa
3. **API gateway federation** — BigTopa's AppSync federates with Doerfy's GraphQL Yoga for unified data layer
4. **Embedded app** — Doerfy runs as a sub-application within BigTopa's Next.js shell
5. **Shared auth** — Unified SSO that both Casdoor and Supabase Auth trust

The beta/VP priority is **preliminary analysis** — not full integration. Determine which approach works, prototype it, then execute in post-beta phase.

---

## 7. Actionable Recommendations

### Immediate (for CLAUDE.md and plan updates)

1. **Correct the file structure in CLAUDE.md** — replace `src/features/` with actual Atomic Design + flat directories
2. **Acknowledge SCSS modules** — the plan says "no CSS modules" but the codebase uses them everywhere. Either adopt this as convention or plan a migration to pure Tailwind
3. **FitContext is the #1 priority** — the GraphQL data already supports it. Build `useFitContext()` that reads `spaceType`, `meetupSolutions`, and `hubSettingInfo` from `Space.context.tsx`
4. **FlowContext seed exists** — `MessageInheritance` (source, link, breadcrumb) in client schema is the beginning of Flow. Build on this
5. **Don't restructure the project** — the Atomic Design + parallel routes pattern works. New features should follow existing patterns

### Phase-Specific Adjustments — REVISED (Community + Event + Monetization VP)

**Phase 1 (Foundation) — Mostly DONE, needs FitContext:**
- ✅ Space/Room/Tenant CRUD — exists
- ✅ Stream — exists  
- ✅ Tri-panel — exists (parallel routes)
- ❌ FitContext — build this FIRST, it gates everything else
- ❌ FlowContext — build on MessageInheritance (lower priority than Community/Event features)

**Phase 2 (VP Core) — Community + Event Spaces:**
- ✅ Meetups — substantial (LiveKit packages)
- ❌ Community Space features — discovery, public profiles, engagement-weighted streams, extended roles
- ❌ Event Space features — time-bound lifecycle, ticketing, capacity, event calendar
- ❌ Doerfy integration analysis — preliminary tech stack bridge evaluation
- Library tools (Notes, Tasks, Canvas, Posts) — NOT built in BigTopa, provided by Doerfy

**Phase 3 (VP Monetization + Marketing) — Mixed build + integration:**
- ❌ Monetization — Green field in BigTopa (Stripe Connect, subscriptions, gated rooms, revenue dashboard)
- 🟡 Marketing — Mostly exists in Doerfy (CampaignManager, EmailBuilder, LandingPages, LeadManager). Work is integration, not building.
- ❌ Discovery pages — Public-facing space/event browse and search

**Phase 4 (Extensions) — Partially started:**
- ✅ Notion integration template exists
- ✅ Google Drive integration template exists
- ❌ Deep Doerfy integration — Full Productivity Toolbox embedded in BigTopa spaces
- ❌ AI, Gamification, Broadcast, Plugin marketplace all unbuilt

---

## 8. File Count Summary

| Directory | Purpose | State |
|-----------|---------|-------|
| `app/` | Next.js routes | Mature — full tenant/space/room hierarchy |
| `partials/atoms/` | ~22 base components | Solid foundation |
| `partials/molecules/` | ~25 composite components | Editor, Panel, Table, Modal, etc. |
| `partials/organism/` | ~20 complex sections | Streams, Threads, Shelf, Cards, etc. |
| `partials/templates/` | ~10 page templates | Messages, contents, Notion, Google Drive |
| `partials/pages/` | ~12 page compositions | All main views |
| `partials/ui/` | ~7 specialized UI groups | Auth, meetup, forms, buttons |
| `graphql/` | ~18 operation files + schema | Comprehensive |
| `context/` | ~15 React contexts | Core state management |
| `hooks/` | ~20+ custom hooks | API, navigation, utilities |
| `packages/` | 3 internal meetup packages | LiveKit integration |
| `utils/` | ~15 utility modules | Auth, date, image, meetup, storage |

---

*This audit informs the CLAUDE.md update and all future Claude Code sessions. Reference this document when scoping work.*
