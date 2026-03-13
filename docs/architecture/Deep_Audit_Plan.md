# Deep Codebase Audit Plan — Handoff Document

**Created:** February 15, 2026
**Context:** A structural audit has been completed (see `Codebase_Audit_Feb2026.md`). That audit mapped what exists at the directory/file level, verified dependencies, and identified gaps against the development plan. This document scopes a **deeper audit** that reads into individual files for code quality, patterns, technical debt, and readiness for the next development phase.

**Project:** `C:\Users\gsbra\Documents\Apps\blending-space`
**Prerequisites:** Read `CLAUDE.md` (project root) and `docs/Plans/Codebase_Audit_Feb2026.md` first.

---

## Why This Audit Matters

FitContext is the next build priority. Before building new systems on top of existing code, we need to understand the quality and consistency of what's already there — provider patterns, hook conventions, GraphQL usage, error handling, and where technical debt could slow us down.

---

## Audit Sections

Run these as independent passes. Each can be a separate session if context gets tight. Output findings into `docs/Plans/Deep_Audit_Findings.md` — append each section as you complete it.

### Pass 1: Context Provider Patterns

**Read all 15 files in `context/`**

Questions to answer:
- What data does each provider hold and expose?
- Are providers consistently structured (same patterns for state, actions, selectors)?
- Which providers depend on others? Map the dependency graph.
- Where does Space.context.tsx get `spaceType` — is it reliably available for FitContext to consume?
- Does UserRoleAccess.context.tsx expose role data that FitContext can compose with?
- Are there any providers doing too much (god contexts that should be split)?
- Are there duplicate or overlapping providers (e.g., two notification contexts)?
- How is loading/error state handled — consistently or ad hoc?

**Key files:**
- `context/Space.context.tsx` — most critical for FitContext design
- `context/UserRoleAccess.context.tsx` — role data source
- `context/Panel.context.tsx` — three-panel state
- `context/Meetup.context.tsx` — meetup lifecycle state
- `context/Auth.context.tsx` — user session

**Deliverable:** Provider dependency diagram + FitContext integration plan showing exactly which existing providers it wraps and what data it derives.

---

### Pass 2: GraphQL Layer Quality

**Read all 18 files in `graphql/` plus `codegen.ts`**

Questions to answer:
- Are queries well-scoped or over-fetching?
- Are fragments reused properly (e.g., SPACE_FRAGMENT usage)?
- Do mutations use optimistic updates anywhere? Where should they?
- Are subscriptions implemented? Which entities are real-time?
- Is the codegen pipeline working — are generated types in `types/` current?
- How is the Apollo client configured (`library/apollo/`)? Caching strategy?
- Are there unused queries/mutations (dead GraphQL)?
- What's the error handling pattern for failed queries?

**Key files:**
- `graphql/space.graphql.ts` — Space model completeness
- `graphql/meetup.graphql.ts` — Meetup operations
- `graphql/thread.graphql.ts` — Threading model
- `graphql/tasks.graphql.ts` — How much of Tasks is schema-ready?
- `library/apollo/` — Client config, caching, SSR setup
- `codegen.ts` — Generation config

**Deliverable:** GraphQL health report — over-fetching issues, missing subscriptions, dead queries, and schema gaps for upcoming features (FitContext, FlowContext, Notes, Canvas).

---

### Pass 3: Meetup Packages (LiveKit)

**Read through `packages/av-meetup-core/`, `av-meetup-react/`, `av-meetup-layouts/`**

Questions to answer:
- How is the LiveKit connection managed? Token generation, room joining, disconnection?
- What meetup types are actually implemented vs just typed?
- How does recording work (server-side via LiveKit egress, or client-side)?
- Skin tone enhancement — what's the approach and current state?
- What's the socket.io layer doing vs the LiveKit signaling?
- How are breakout rooms implemented?
- Is there error recovery for dropped connections?
- How does the meetup-to-stream integration work (meetup becomes thread in parent space)?
- What's the state of the whisper/direct call features?
- Are there hardcoded values that should be configurable (e.g., max participants, recording settings)?

**Key files:**
- `packages/av-meetup-core/services/meetup-service.ts` — core meetup lifecycle
- `packages/av-meetup-core/services/meetup-guest-socket-service.ts` — guest access
- `packages/av-meetup-react/hooks/` — all 18 hooks
- `packages/av-meetup-react/components/` — UI components
- `packages/av-meetup-react/contexts/` — meetup-specific state

**Deliverable:** Meetup readiness report — what works, what's fragile, what blocks beta launch, and what the permalink/recurring meeting bugs look like in code.

---

### Pass 4: Component Library & Consistency

**Sample-read across Atomic Design layers**

Questions to answer:
- Are atoms truly atomic (no business logic, purely presentational)?
- Do molecules compose atoms consistently?
- Are organisms reusable or page-coupled?
- Is the Storybook coverage meaningful or abandoned?
- Accessibility: Do interactive atoms have ARIA labels? Keyboard navigation?
- Are there duplicate components (e.g., multiple button implementations)?
- Is the SCSS module usage consistent — class naming conventions, variable usage?
- How much Tailwind vs SCSS? Is there a pattern or is it random per component?
- Are Font Awesome icons used consistently (solid vs regular vs light)?

**Sample files (read 2-3 from each layer):**
- `partials/atoms/` — Avatar, Forms, Loader
- `partials/molecules/` — Editor, Panel, Modal
- `partials/organism/` — Streams, Shelf, Cards
- `partials/templates/` — messages, notion
- `partials/pages/` — stream, blog

**Deliverable:** Component health report — consistency score, duplicate inventory, accessibility gaps, Storybook status, styling convention recommendation (pure Tailwind vs SCSS hybrid going forward).

---

### Pass 5: Hooks & Utilities

**Read all hooks in `hooks/api/` and key utilities**

Questions to answer:
- Do API hooks follow a consistent pattern (loading, error, data return shape)?
- Are hooks using Apollo's `useQuery`/`useMutation` directly or through wrappers?
- Is there a pattern for cache invalidation after mutations?
- Are there hooks that should exist but don't (gaps for upcoming features)?
- `useStream` — how does it work? Real-time updates via subscription?
- `useShelf` — does it handle Flow patterns at all?
- `useNavigation` / `usePanelNavigation` — how does three-panel navigation work?
- Are there utility functions that duplicate lodash or standard library?

**Key files:**
- `hooks/api/useStream.ts`
- `hooks/api/useShelf.ts`
- `hooks/api/useEditSpace.ts`
- `hooks/useNavigation.ts`
- `hooks/usePanelNavigation.ts`
- `utils/access/` — access control utilities

**Deliverable:** Hook patterns guide — standard return shape, cache strategy, gaps, and conventions to follow for new hooks (FitContext hook, FlowContext hook, Notes hooks, Canvas hooks).

---

### Pass 6: Technical Debt & Risks

**Scan for common issues across the codebase**

Look for:
- `any` types — how many, where?
- `// TODO` or `// FIXME` or `// HACK` comments
- Commented-out code blocks (e.g., the `MeetupContextProvider` commented out in layout.tsx)
- Console.log statements left in
- Unused imports
- Files with no exports (dead code)
- Inconsistent error handling (try/catch vs Apollo error callbacks vs nothing)
- Hardcoded URLs or IDs
- Environment variable usage — are `.env.*` files properly structured?
- SCSS files with no corresponding component (orphaned styles)
- Naming inconsistencies (e.g., `useActivitiyStatus.ts` has a typo)

**Search patterns:**
```
Search for: "any" in .ts/.tsx files
Search for: "TODO", "FIXME", "HACK"
Search for: "console.log"
Search for: commented-out imports and JSX
```

**Deliverable:** Tech debt inventory with severity ratings (blocker, should-fix, nice-to-fix) and recommended cleanup priorities before FitContext build.

---

## Output Format

Append all findings to a single file: `docs/Plans/Deep_Audit_Findings.md`

Structure each pass as:

```markdown
## Pass N: [Title]
**Audited:** [date]
**Files read:** [count]

### Findings
[details]

### Recommendations
[prioritized actions]

### Impact on FitContext Build
[specific implications]
```

---

## Priority Order

If time is limited, run passes in this order:

1. **Pass 1 (Context Providers)** — Directly blocks FitContext design
2. **Pass 2 (GraphQL)** — Determines what data is available without backend changes
3. **Pass 6 (Tech Debt)** — Catch blockers before building on shaky ground
4. **Pass 5 (Hooks)** — Establishes conventions for new hook development
5. **Pass 3 (Meetups)** — Beta readiness assessment
6. **Pass 4 (Components)** — Informs UI development standards

Passes 1 + 2 together are enough to confidently start building FitContext. The rest can run in parallel or after.

---

*Hand this document to any Claude Code or Claude Desktop session. They should read CLAUDE.md first, then this plan, then start executing passes.*
