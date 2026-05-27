# Event Config Sync Architecture

## Problem Statement

Event config data (theme, tickets, schedule, details) must be visible to all visitors on the public landing page. Currently, different browsers show different data because the server-side GraphQL fetch fails silently and the client falls back to localStorage, which is per-browser.

## Current Status (2026-03-20)

| Component | Status | Blocker |
|-----------|--------|---------|
| Form save to localStorage | Working | None |
| Form save to DB via `editASpaceEvent` | Working on dev | Backend deployed resolver fix (Mongoose `.toObject()`) |
| Landing page server fetch via `getASpaceEvent` | Failing on dev | `UnauthorizedException` — API_KEY auth not working |
| Landing page server fetch via `getSpaceEventBySlug` | Failing on prod | Query not deployed to prod AppSync |
| Client `useEventConfig` timestamp logic | Working | No DB data to compare against (fetch fails) |
| REST fallback `/api/events/save-config` | Working | Same resolver as GQL |

**Root cause of per-browser divergence:** The server-side fetch returns `UnauthorizedException`, so `fetchEvent()` falls back to mock data. Mock data has no `configUpdatedAt`, so `useEventConfig` always applies localStorage. Each browser has its own localStorage = different data per browser.

---

## Data Flow: Form to Landing Page

```
ADMIN SAVES EVENT CONFIG
│
├─ 1. Form converts values → EventLandingConfig (with updatedAt timestamp)
├─ 2. Saves to localStorage: bigtopa_event_config_${eventId}
├─ 3. Sends GraphQL editASpaceEvent mutation
│     Input: { editId, editableObject: { configJson: JSON.stringify(config), ...fields } }
│     ├─ Success → configJson stored in MongoDB SpaceEvent document
│     └─ Failure → REST fallback POST /api/events/save-config (same mutation, API_KEY auth)
│
VISITOR OPENS LANDING PAGE
│
├─ 4. Server component fetches event (page.tsx fetchEvent)
│     ├─ If ObjectId → getASpaceEvent(spaceEventId) with API_KEY
│     └─ If slug → getSpaceEventBySlug(spaceSlug) with API_KEY
│
├─ 5. mapSpaceEventToEventData() processes response
│     ├─ Parses configJson → EventLandingConfig
│     ├─ Calls applyConfigToEvent(baseEvent, config)
│     └─ Sets configUpdatedAt from config.updatedAt
│
├─ 6. Server renders HTML with DB data (correct, same for all visitors)
│
├─ 7. Client hydration: useEventConfig(serverEvent)
│     ├─ Loads localStorage config for this eventId
│     ├─ If serverEvent.configUpdatedAt exists (DB config was applied):
│     │   └─ Only use localStorage if localStorage.updatedAt > configUpdatedAt
│     └─ If no DB config → use localStorage (backward compat)
│
└─ 8. Renders final merged EventData
```

---

## Key Files

| File | Purpose |
|------|---------|
| `app/[tenant]/[space]/[room]/settings/(space)/events/partials/form/Form.component.tsx` | Admin form; saves to localStorage (debounced 500ms) + GraphQL + REST fallback |
| `utils/eventConfig.ts` | `saveEventConfig()`, `loadEventConfig()`, `applyConfigToEvent()`, `EventLandingConfig` type |
| `hooks/utils/useEventConfig.ts` | Client hook: timestamp comparison, cross-tab sync, 2s polling for live preview |
| `app/[tenant]/event/[eventId]/page.tsx` | Server component: fetches from GraphQL with API_KEY, falls back to mock data |
| `utils/events/mapSpaceEvent.ts` | `mapSpaceEventToEventData()`: parses configJson, sets configUpdatedAt |
| `data/events/types.ts` | `EventData`, `EventLandingConfig`, `TicketTier`, `ScheduleDay` types |
| `data/events/meeks-reunion.ts` | Seed mock data — used as fallback when server fetch fails |
| `graphql/event.graphql.ts` | All event GraphQL operations |
| `app/api/events/save-config/route.ts` | REST fallback: POST configJson via AppSync API_KEY |
| `app/api/events/check-config/route.ts` | Diagnostic: verify configJson exists in DB |

---

## Backend Requirements

### 1. API_KEY Auth on Event Queries (CRITICAL)

The landing page server component uses API_KEY auth (no user session on SSR). These queries MUST allow `@aws_api_key`:

```graphql
# Required for public landing pages:
getASpaceEvent(spaceEventId: ID!): SpaceEvent!           @aws_api_key
getSpaceEventBySlug(spaceSlug: String!): SpaceEvent!     @aws_api_key

# Required for public attendee/donor display:
getEventRegistrations(eventId: ID!): [EventRegistration!] @aws_api_key
getEventDonations(eventId: ID!): [EventDonation!]         @aws_api_key
```

**Current state:** Backend says `@aws_api_key` is enabled on dev, but the diagnostic endpoint (`/api/events/check-config`) returns `UnauthorizedException` when calling `getASpaceEvent` with API_KEY. Need to verify:
- Is the API key in the frontend env (`NEXT_PUBLIC_APPSYNC_API_KEY`) the correct key for the dev AppSync API?
- Is the `@aws_api_key` directive on the resolver template (VTL), not just the schema type?

**Test command:**
```bash
curl -X POST https://mxfslocnfrgffhnq54t54k7lb4.appsync-api.us-east-1.amazonaws.com/graphql \
  -H "Content-Type: application/json" \
  -H "x-api-key: <DEV_API_KEY>" \
  -d '{"query": "{ getASpaceEvent(spaceEventId: \"69bc8331cdd0bb915c2d8b34\") { _id name configJson } }"}'
```

### 2. getSpaceEventBySlug Must Be Deployed to Production

Production AppSync endpoint returns `FieldUndefined` for `getSpaceEventBySlug`. The landing page URL uses slugs (e.g., `/meeks-reunion/event/69bc...`), so this query is needed for slug-based lookups.

### 3. editASpaceEvent Must Accept and Return configJson

**Status:** Backend fixed (Mongoose `.toObject()` conversion). Verify:
- `configJson` field in `CreateEditSpaceEvent` input type
- `configJson` field in `SpaceEvent` and `SimpleSpaceEvent` return types
- Resolver stores and returns `configJson` string as-is (no parsing/validation)

### 4. Environment Variables

The frontend SSR Lambda needs these env vars to call AppSync:

| Var | Used For | Set In |
|-----|----------|--------|
| `NEXT_PUBLIC_GRAPHQL_ENDPOINT` | AppSync URL | `.env.*` and Amplify Console |
| `NEXT_PUBLIC_APPSYNC_API_KEY` | API_KEY auth for public queries | `.env.*` and Amplify Console |
| `NEXT_PUBLIC_TOKEN` | Cognito JWT for authenticated queries | `.env.*` and Amplify Console |

**Important:** Amplify SSR (Lambda@Edge) does NOT inject Amplify Console env vars into the runtime. They must be written to `.env.production` during the build phase in `amplify.yml`:

```yaml
build:
  commands:
    - echo "NEXT_PUBLIC_APPSYNC_API_KEY=$NEXT_PUBLIC_APPSYNC_API_KEY" >> .env.production
    - echo "NEXT_PUBLIC_GRAPHQL_ENDPOINT=$NEXT_PUBLIC_GRAPHQL_ENDPOINT" >> .env.production
    - yarn run build
```

---

## How fetchEvent() Works (page.tsx)

```typescript
async function fetchEvent(eventId: string): Promise<EventData | null> {
  const endpoint = process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT;
  const apiKey = process.env.NEXT_PUBLIC_APPSYNC_API_KEY;

  // Determine query based on eventId format
  const isObjectId = /^[a-f\d]{24}$/i.test(eventId);
  const query = isObjectId ? GET_SPACE_EVENT : GET_SPACE_EVENT_BY_SLUG;
  const variables = isObjectId
    ? { spaceEventId: eventId }
    : { spaceSlug: eventId };

  // Call AppSync with API_KEY auth
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
    },
    body: JSON.stringify({ query: print(query), variables }),
  });

  const result = await response.json();
  const event = result.data?.getASpaceEvent || result.data?.getSpaceEventBySlug;

  if (!event) return fallbackToMockData(eventId);

  return mapSpaceEventToEventData(event);
  // mapSpaceEventToEventData parses configJson and sets configUpdatedAt
}
```

---

## How useEventConfig() Works (Client Hook)

```typescript
function useEventConfig(baseEvent: EventData): EventData {
  const [event, setEvent] = useState(baseEvent);

  useEffect(() => {
    const stored = loadEventConfig(baseEvent.id);
    if (!stored) return; // No localStorage, use server data as-is

    if (baseEvent.configUpdatedAt) {
      // DB config exists — only override if localStorage is newer
      const dbTime = new Date(baseEvent.configUpdatedAt).getTime();
      const localTime = new Date(stored.updatedAt).getTime();
      if (localTime <= dbTime) return; // DB wins, ignore stale localStorage
    }

    // Apply localStorage config
    const merged = applyConfigToEvent(baseEvent, stored);
    setEvent(merged);
  }, [baseEvent]);

  // Also: cross-tab storage event listener + 2s polling for live preview
  return event;
}
```

**Why this matters:** If the server fetch fails and falls back to mock data, `configUpdatedAt` is undefined. The hook then ALWAYS applies localStorage. Each browser has different localStorage = different data per browser.

---

## How to Verify the Fix

### Step 1: Verify API_KEY auth works

```
GET https://dev.bigtopa.com/api/events/check-config?eventId=69bc8331cdd0bb915c2d8b34
```

Expected: `{ hasConfigJson: true, configJsonLength: ..., updatedAt: "..." }`
Current: `{ error: "UnauthorizedException" }`

### Step 2: Verify save works

1. Open event settings form
2. Edit any field
3. Click Save
4. Check response — should return event with `_id` (not null/error)

### Step 3: Verify cross-browser consistency

1. Open landing page in Chrome (where admin edited)
2. Open landing page in Edge/Incognito (fresh browser, no localStorage)
3. Both should show identical data (from database)

### Step 4: Verify timestamp priority

1. Save from settings (DB gets timestamp T1)
2. Open landing page in fresh browser → shows DB data
3. Edit form again (localStorage gets timestamp T2 > T1)
4. Landing page in editing browser → shows newer localStorage (live preview)
5. Landing page in other browser → still shows DB data (T1)
6. Save again → DB gets T3, all browsers converge

---

## Architecture Diagram

```
┌─────────────────┐     localStorage      ┌──────────────────────┐
│   Settings Form │ ───(auto-save 500ms)──▶│ bigtopa_event_config │
│  (Admin browser) │                        │    _${eventId}       │
└────────┬────────┘                        └──────────┬───────────┘
         │                                            │
         │ Save button                                │ useEventConfig
         │ click                                      │ reads on hydration
         ▼                                            ▼
┌─────────────────┐                        ┌──────────────────────┐
│    GraphQL       │                        │  Landing Page Client │
│ editASpaceEvent  │                        │  (any browser)       │
│  (configJson)    │                        └──────────┬───────────┘
└────────┬────────┘                                    │
         │                                             │ compares timestamps
         ▼                                             │ DB wins unless
┌─────────────────┐     getASpaceEvent     ┌───────────┴──────────┐
│    MongoDB       │◀───(API_KEY auth)─────│  Landing Page Server  │
│  SpaceEvent doc  │                        │  (SSR fetchEvent)    │
│  { configJson }  │───────────────────────▶│  mapSpaceEventTo     │
└─────────────────┘     returns data        │  EventData()         │
                                            └──────────────────────┘
```

---

## What Breaks Without API_KEY Auth

Without working API_KEY auth on `getASpaceEvent`:

1. Server fetch fails → returns mock data (no configUpdatedAt)
2. useEventConfig sees no DB timestamp → always applies localStorage
3. Each browser shows its own stale localStorage
4. Anonymous visitors (no localStorage at all) see mock/seed data
5. **Result:** Different data per browser, visitors see wrong content

**This is the single blocker.** Everything else (form save, localStorage bridge, timestamp logic, mapper) is working correctly. The pipeline just needs the server to successfully read from GraphQL with API_KEY auth.
