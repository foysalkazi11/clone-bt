# BigTopa — Photo Album Extension: Implementation Handoff
**Date:** 2026-04-08
**Branch:** `feature/photo-album` (create from dev)
**Prerequisite reading:** `CLAUDE.md`, `docs/Plans/Shop_Implementation_Handoff.md` (reference for Fit architecture patterns)

---

## 0. Read This First

Photo Album is a space Extension Module following the same Fit Architecture as Shop. Read `CLAUDE.md` for project conventions and the Shop handoff for the established patterns this feature mirrors. This doc is self-contained — you do not need to build Shop first.

**Do not** modify any existing files until you have read the key files listed in Section 4.

---

## 1. Feature Overview

### Two Entities — Different Purposes

| Entity | Scope | Rich Link | Stream Pin | Landing Page | Viewer |
|--------|-------|-----------|------------|--------------|--------|
| **Photo Album** | Space only | No | No | No | In-space (center panel) |
| **Gallery** | Space (shareable) | Yes | Yes | Yes | In-space + embed |

**Photo Album** = the space's full media pool. Every photo uploaded to a space lives here. Members browse it in-space. It has no external sharing. One album per space.

**Gallery** = a curated subset of album photos built for a specific purpose (event highlight reel, welcome gallery, family portraits). Galleries are shareable as rich links, pinnnable to the stream, and embeddable in event landing pages.

### Presentation Modes

Three panel states for the gallery viewer:

**Mode 1 — Browse** (default when "Photo Album" nav item clicked):
- Left panel: open — album/gallery nav list + settings icon
- Center panel: photo thumbnail grid (all album photos or selected gallery)
- Right panel: open — upload area (admin) or filter/details

**Mode 2 — Viewer** (when user clicks a photo):
- Left panel: open or collapsed
- Center panel: active full-size photo with left/right nav arrows always visible
- Right panel (if open): vertical scrollable thumbnail strip — clicking a thumbnail navigates to that photo
- Navigation is dual: left/right arrows in center panel OR thumbnail click in right panel — both work simultaneously

**Mode 3 — Near Full-Screen** (user collapses left + right panels):
- Left panel: collapsed
- Center panel: near full-screen photo, left/right arrows remain visible
- Right panel: collapsed
- Thumbnail navigation unavailable (right panel closed) — arrow-only navigation

Viewer mode is triggered by clicking any thumbnail. Closing the viewer returns to Mode 1. Panel collapse uses existing `PanelContext` `toggle()`.

---

## 2. Fit Architecture

### Feature Registry Keys

```
mod_photo_album              [module, boolean]    → is Photo Album available for this tenant
├── album_add_photos         [capability, boolean] → who can upload to the album
└── album_create_gallery     [capability, boolean] → who can create/edit galleries
```

Add to `constants/featureKeys.ts`:
```typescript
MOD_PHOTO_ALBUM:          'mod_photo_album',
ALBUM_ADD_PHOTOS:         'album_add_photos',
ALBUM_CREATE_GALLERY:     'album_create_gallery',
```

Add to `FitContextValue` in `context/Fit.context.tsx`:
```typescript
photoAlbumEnabled: boolean; // true when getFeatureAccess(MOD_PHOTO_ALBUM) === 'show'
```
MVP: hardcoded `true`. Phase 2: reads from subscription Extension list.

### Photo Album is visible in the Membership market Extensions
(confirmed from Fit Architecture diagram — same market as Shop)

### Tenant Owner Enablement (Space Settings)
Space admin enables Photo Album via space settings toggle: `albumEnabled: boolean` on Space record.
Left panel nav item only appears when BOTH `photoAlbumEnabled` (plan) AND `albumEnabled` (space setting) are true.

```typescript
const { getFeatureAccess } = useFitContext();
const albumAccess = getFeatureAccess(FEATURE_KEYS.MOD_PHOTO_ALBUM);
const spaceAlbumEnabled = space?.albumEnabled ?? false;

if (albumAccess === 'hide' || !spaceAlbumEnabled) return null;
if (albumAccess === 'lock') return <NavItem label="Photo Album" badge="Upgrade" />;
return <NavItem href="album" label="Photo Album" icon={faImages} />;
```

---

## 3. Data Models

### `types/album.types.ts` — create this file

```typescript
export type PhotoStatus = 'active' | 'deleted';
export type GalleryTransition = 'fade' | 'slide' | 'none';
export type GalleryLayout = 'grid' | 'masonry' | 'carousel';
export type GalleryDeploymentChannel = 'stream' | 'landing_page' | 'email' | 'external';

export interface Photo {
  _id: string;
  spaceId: string;
  tenantId: string;
  url: string;              // returned from uploadImageByPath()
  blurhash?: string;        // returned from uploadImage()
  caption?: string;
  uploadedBy: string;       // userId
  uploadedAt: string;       // ISO
  status: PhotoStatus;
}

export interface GalleryDeployment {
  _id: string;
  channel: GalleryDeploymentChannel;
  channelId?: string;       // landingPageEventId, emailId, etc.
  channelLabel?: string;    // "Family Reunion Landing Page"
  deployedAt: string;
  // Phase 2+:
  viewCount?: number;
}

export interface GalleryLandingPageConfig {
  position: 'before' | 'after';
  relativeTo: string;        // section id it is positioned relative to (e.g. 'schedule', 'tickets')
  autoplay: boolean;
  transition: GalleryTransition;
  speed: number;             // ms between slides when autoplay is true
  layout: GalleryLayout;
}

export interface Gallery {
  _id: string;
  spaceId: string;
  tenantId: string;
  name: string;
  description?: string;
  coverPhotoId?: string;    // used as thumbnail in rich links and stream pin
  photoIds: string[];       // ordered list of photo _ids from the space album
  isPublished: boolean;     // true = shareable as rich link, pinnnable to stream
  deployments?: GalleryDeployment[];
  landingPageConfig?: GalleryLandingPageConfig; // set when deployed to event landing page
  createdBy: string;        // userId
  createdAt: string;
  updatedAt: string;
}

// Album — one per space, implicit (no explicit create needed)
export interface SpaceAlbum {
  spaceId: string;
  tenantId: string;
  photoCount: number;
  photos: Photo[];
}

// Permissions — stored on Space hubSettingInfo.participantAccess
// Extend existing participantAccess with two new fields:
export interface AlbumParticipantAccess {
  addingToAlbum: string;      // RoleType minimum — e.g. 'Member'
  creatingGallery: string;    // RoleType minimum — e.g. 'Organizer'
}
```

### Participant Access — extend existing pattern

`ParticipantAccess.component.tsx` already has entries for Publish Post, Library Collections, etc. Add two new `<SingleAccess>` entries:

```tsx
<SingleAccess
  name="Add to Photo Album"
  inputName="participantAccess.addingToAlbum"
  value={RoleType.Member}
  onChange={onChange}
  role={role}
/>
<SingleAccess
  name="Create Gallery"
  inputName="participantAccess.creatingGallery"
  value={RoleType.Organizer}
  onChange={onChange}
  role={role}
/>
```

These persist via `hubSettingInfo.participantAccess` on the Space record — same path as existing access fields.

---

## 4. GraphQL Operations — `graphql/album.graphql.ts`

Create this file. All operations use `import gql from "graphql-tag"` (not `@type/gql` — see CLAUDE.md).

```typescript
// Album
GET_SPACE_ALBUM          // (spaceId) → SpaceAlbum with photos[]
ADD_PHOTOS_TO_ALBUM      // (spaceId, files[]) → Photo[]  // BACKEND NEEDED
DELETE_PHOTO             // (photoId) → Boolean           // BACKEND NEEDED

// Galleries
GET_SPACE_GALLERIES      // (spaceId) → Gallery[]
GET_GALLERY              // (galleryId) → Gallery with photos[]
CREATE_GALLERY           // (spaceId, name, photoIds[]) → Gallery  // BACKEND NEEDED
UPDATE_GALLERY           // (galleryId, input) → Gallery            // BACKEND NEEDED
DELETE_GALLERY           // (galleryId) → Boolean                   // BACKEND NEEDED
PUBLISH_GALLERY          // (galleryId, isPublished) → Gallery      // BACKEND NEEDED
// isPublished: true = can be pinned to stream / shared as rich link

// Landing page config — stored in gallery.landingPageConfig
// Updated via UPDATE_GALLERY with landingPageConfig input
// Also added as a section reference in EventLandingConfig (see Section 7)
```

All mutations that write to MongoDB need `// BACKEND NEEDED:` comments explaining what the resolver must do.

---

## 5. Build Order

Build sequentially — each phase unblocks the next. Stop after Phase 1 and report back before continuing.

---

### Phase 1 — Foundation (no UI yet)

**Step 1: `types/album.types.ts`**
Use interfaces from Section 3 exactly. No deviation.

**Step 2: `constants/featureKeys.ts`**
Add `MOD_PHOTO_ALBUM`, `ALBUM_ADD_PHOTOS`, `ALBUM_CREATE_GALLERY`.

**Step 3: `context/Fit.context.tsx`**
Add `photoAlbumEnabled: boolean` to `FitContextValue` interface and value object. MVP: `true`.

**Step 4: `graphql/album.graphql.ts`**
Stub all operations from Section 4 with `// BACKEND NEEDED:` on write operations.

**Step 5: `hooks/api/useAlbum.ts`**
Wraps `GET_SPACE_ALBUM`, `ADD_PHOTOS_TO_ALBUM`, `DELETE_PHOTO`.

**Step 6: `hooks/api/useGallery.ts`**
Wraps all gallery operations: `GET_SPACE_GALLERIES`, `GET_GALLERY`, `CREATE_GALLERY`, `UPDATE_GALLERY`, `DELETE_GALLERY`, `PUBLISH_GALLERY`.

---

### Phase 2 — Space Album UI

**Step 7: Album route**

Pattern: mirror `app/[tenant]/[space]/[room]/shelves/page.tsx` exactly for panel structure.

```
app/[tenant]/[space]/[room]/album/
  page.tsx                              → AlbumShell (panel layout + mode state)
  @sidemenu/album/page.tsx             → Left panel nav item
  partials/
    AlbumBrowser.component.tsx         → Mode 1: thumbnail grid of all album photos
    GalleryList.component.tsx          → Left panel: list of galleries + "New Gallery" button
    AlbumSettings.component.tsx        → Settings icon panel (permissions + layout options)
    GalleryViewer.component.tsx        → Mode 2/3: active photo + thumbnail nav
    GalleryThumbnailStrip.component.tsx → Right panel thumbnail nav in viewer mode
    PhotoUploader.component.tsx        → Upload drop zone (admin/authorized users only)
    GalleryEditor.component.tsx        → Create/edit gallery (select photos from album)
```

**Panel layout for album page:**

```typescript
// page.tsx
type AlbumMode = 'browse' | 'viewer';

// Mode 1 (browse): center = thumbnail grid, right = upload/filter
// Mode 2 (viewer): center = active photo, right = thumbnail strip
// Mode 3 (near full-screen): triggered by user collapsing panels via PanelContext
```

**Step 8: PhotoUploader**

Use existing `uploadImageByPath(file, `albums/${spaceId}`)`. Returns `{ file_url, blurhash_code }`. Call `ADD_PHOTOS_TO_ALBUM` mutation after successful upload. Respect `participantAccess.addingToAlbum` role check before rendering upload button.

**Step 9: GalleryEditor**

Admin-only component for creating/editing galleries:
- Name + description fields
- Photo picker: displays all album photos as checkable thumbnails
- Cover photo selector: click any selected photo to set as cover
- Publish toggle: `isPublished` — when true, gallery can be pinned to stream / shared as rich link

**Step 10: AlbumSettings panel**

Revealed by settings icon (gear) in the top right of the right panel. Contains:
- **Who can add photos:** `<SingleAccess>` dropdown → `participantAccess.addingToAlbum`
- **Who can create galleries:** `<SingleAccess>` dropdown → `participantAccess.creatingGallery`
- **Default view:** grid | masonry | carousel (stored on Space record)
- Saves via existing space settings mutation

---

### Phase 3 — Gallery Viewer

**Step 11: GalleryViewer**

Full viewer implementation. Triggered when user clicks any thumbnail in `AlbumBrowser`.

```typescript
interface GalleryViewerProps {
  photos: Photo[];
  initialIndex: number;
  onClose: () => void;    // returns to Mode 1
}
```

- Center panel: active photo, left/right arrow buttons always visible, photo caption below
- Right panel (if open): `GalleryThumbnailStrip` — scrollable vertical strip of thumbnails, active photo highlighted
- **Dual navigation:** arrow buttons in center panel OR thumbnail click in right panel — both update active index
- Keyboard: `←` `→` arrows navigate, `Escape` closes viewer (returns to Mode 1)
- Panel collapse (via PanelContext toggle): Mode 3 near full-screen — arrows remain, thumbnail strip unavailable

```typescript
// GalleryViewer manages activeIndex state
// Arrow buttons: setActiveIndex(prev => prev ± 1)
// GalleryThumbnailStrip: onThumbnailClick(index) → setActiveIndex(index)
// Active thumbnail auto-scrolls into view in the strip
// Strip: scrollable, max-height: calc(100vh - 60px)
// Right panel open/closed state from PanelContext — strip renders only when right panel open
```

---

### Phase 4 — Stream Integration

**Step 12: Gallery stream pin**

Pattern: mirrors `RSVPCard.tsx` exactly. Gallery `isPublished: true` IS the pin flag.

`StreamGalleryCard.component.tsx`:
- Shows: cover photo, gallery name, photo count, "View Gallery" button
- Clicking "View Gallery" → opens album panel with that gallery active (viewer mode)
- Rendered by the stream when it fetches published galleries for the space

How stream fetches: same pattern as RSVP — `GET_SPACE_GALLERIES(spaceId)`, filter `g.isPublished`, render `<StreamGalleryCard>` for each.

**Rich link in chat:**
When admin pastes `/[tenant]/gallery/[id]` URL in TipTap:
- Renders inline `StreamGalleryCard` preview instead of plain link
- URL structure: `/[tenant]/gallery/[id]` (tenant-scoped)
- Attribution: `/[tenant]/gallery/[id]?ref=[deploymentId]` (for Phase 2 view tracking)

---

### Phase 5 — Event Landing Page

**Step 13: Gallery section in EventLandingConfig**

Add gallery section support to `EventLandingConfig` in `utils/eventConfig.ts`:

```typescript
// Add to EventLandingConfig interface:
gallery?: {
  galleryId: string;
  position: 'before' | 'after';
  relativeTo: string;         // 'overview' | 'schedule' | 'tickets' | 'attendees' | 'shop'
  autoplay: boolean;
  transition: GalleryTransition;  // 'fade' | 'slide' | 'none'
  speed: number;              // ms, e.g. 3000
  layout: GalleryLayout;      // 'grid' | 'masonry' | 'carousel'
};
```

**Step 14: Gallery section admin UI (Edit Event → Landing Page tab)**

The Edit Event Landing Page tab (same form that manages hero, colors, etc.) gets a new "Gallery" section. The form already persists via `editASpaceEvent` → `configJson`.

Add to the Landing Page tab:
```
Gallery Section
  [ ] Include photo gallery
  Gallery: [dropdown — GET_SPACE_GALLERIES for this event's space]
  Position: Before [section dropdown] | After [section dropdown]
  Layout: Grid | Masonry | Carousel
  [ ] Autoplay
  Speed: [slider: 2s – 8s]  (only if autoplay checked)
  Transition: Fade | Slide | None
```

Persisted in `configJson.gallery`. Loaded via existing `useEventConfig` hook.

**Step 15: `EventGallery.tsx` landing page section**

New file: `partials/pages/event-landing/partials/EventGallery.tsx`

- Rendered by `partials/pages/event-landing/index.tsx` when `event.configJson?.gallery` is set
- Inserted before/after the specified section using the `position` + `relativeTo` config
- Renders photos from `GET_GALLERY(galleryId)` in the configured layout
- Autoplay cycles photos when `autoplay: true` at configured `speed`
- Clicking a photo opens a lightbox (full-screen overlay, left/right nav) — NOT the 3-panel viewer

Add `EventGallery` to `ALL_TABS` in `index.tsx` — actually it's not a tab, it's an inline section. It renders between sections based on config, not as a separate tab.

---

## 6. Architectural Rules

1. **Fit gate on everything** — `useFitContext().getFeatureAccess(FEATURE_KEYS.MOD_PHOTO_ALBUM)` before any album UI renders. Three states: `show | lock | hide`.
2. **Space-scoped media** — photos belong to `spaceId`. Never inherit from hub. One album per space.
3. **Gallery sharing** — galleries are shareable, albums are not. Never add rich link support to the album itself.
4. **Upload utility** — use `uploadImageByPath(file, \`albums/${spaceId}\`)` from `utils/image/uploadImage.ts`. Do not create a new upload path.
5. **Viewer mode** — GalleryViewer replaces center panel content. Uses existing `PanelContext` for panel collapse. Does NOT navigate to a new route.
6. **Rich link URL** — `/[tenant]/gallery/[id]` (tenant-scoped, not space-scoped — works in any context).
7. **isPublished = pin flag** — `PUBLISH_GALLERY` mutation sets `isPublished`. Stream queries published galleries. No separate pin mutation.
8. **Participant access** — `participantAccess.addingToAlbum` and `participantAccess.creatingGallery` follow the existing role-dropdown pattern in `ParticipantAccess.component.tsx`. Never hardcode role checks.
9. **Atomic Design** — `GalleryViewer/AlbumBrowser` → `organism/`, `StreamGalleryCard/PhotoThumbnail` → `molecules/`, `PhotoCaption/ThumbnailGrid` → `atoms/`
10. **SCSS modules + Tailwind** — `.module.scss` for component-scoped styles
11. **TypeScript strict** — zero `any`, explicit return types on exported functions
12. **Mirror Shelves** — panel layout follows `app/[tenant]/[space]/[room]/shelves/page.tsx` exactly
13. **Mirror RSVPCard** — stream pin card follows `RSVPCard.tsx` exactly
14. **BACKEND NEEDED comments** — every write mutation that needs a resolver gets `// BACKEND NEEDED:` explaining what MongoDB collection it must write to

---

## 7. Key Files to Read Before Starting

| File | Why |
|------|-----|
| `app/[tenant]/[space]/[room]/shelves/page.tsx` | Panel layout pattern to mirror exactly |
| `partials/pages/event-interior/RSVPCard.tsx` | Stream pin card pattern |
| `partials/pages/event-interior/EventCenterPanel.tsx` | How pinned cards render in stream |
| `app/[tenant]/[space]/[room]/settings/(space)/access/partials/participantAccess/ParticipantAccess.component.tsx` | Role access pattern to extend |
| `utils/image/uploadImage.ts` | `uploadImageByPath()` — use for photo upload |
| `utils/eventConfig.ts` | `EventLandingConfig` interface to extend |
| `partials/pages/event-landing/index.tsx` | Event landing page sections — add EventGallery here |
| `context/Fit.context.tsx` | Add `photoAlbumEnabled` here |
| `constants/featureKeys.ts` | Add album feature keys here |
| `graphql/space.graphql.ts` | `hubSettingInfo.participantAccess` — album permissions persist here |
| `docs/Plans/Shop_Implementation_Handoff.md` | Campaign/gallery pattern reference, Fit architecture |

---

## 8. What Already Exists

### ✅ Reuse without modification
| Item | File |
|------|------|
| Panel layout (center + right) | `app/[tenant]/[space]/[room]/shelves/page.tsx` |
| PanelContext (toggle, open/close) | `context/Panel.context.tsx` |
| Image upload utility | `utils/image/uploadImage.ts` → `uploadImageByPath()` |
| Stream pin pattern | `partials/pages/event-interior/RSVPCard.tsx` |
| ParticipantAccess component | `...access/partials/participantAccess/ParticipantAccess.component.tsx` |
| EventLandingConfig pattern | `utils/eventConfig.ts` |
| Event landing page form | `partials/pages/event-landing/index.tsx` |
| FitContext + featureKeys | `context/Fit.context.tsx`, `constants/featureKeys.ts` |

### ❌ Must Build
| Item | Blocks |
|------|--------|
| `types/album.types.ts` | Everything |
| `graphql/album.graphql.ts` | All hooks |
| `hooks/api/useAlbum.ts` | Album UI |
| `hooks/api/useGallery.ts` | Gallery UI, stream, landing page |
| `app/[tenant]/[space]/[room]/album/` route | Space album surface |
| `GalleryViewer.component.tsx` | Mode 2/3 viewer |
| `StreamGalleryCard.component.tsx` | Stream integration |
| `EventGallery.tsx` | Landing page section |
| Album section in Edit Event Landing Page tab | Admin gallery config |

---

## 9. Decisions Made

| Question | Decision |
|----------|----------|
| Album vs Gallery | Album = full space media pool (no sharing). Gallery = curated subset (shareable, pinnable, embeddable). |
| Video? | Image only — MVP. Video is Phase 2+. |
| Hub-wide galleries? | No hub-wide gallery entity. Hub admin can POST/share a gallery to stream like any other member. |
| Album scope | Space-scoped only. Media does NOT flow from hub (unlike Shop products). |
| Viewer mode | Replaces center panel content — no page navigation. PanelContext handles panel collapse. |
| Near full-screen | User collapses left + right panels via existing panel toggles. No special mode needed. |
| Permission model | Extends existing `participantAccess` pattern with `addingToAlbum` + `creatingGallery` role dropdowns. |
| Fit plan gating | `mod_photo_album` Extension Module. Available across all Market Domains when included in subscription. |
| Stream pin mechanism | `isPublished: true` on Gallery IS the pin. `PUBLISH_GALLERY` mutation sets it. No separate pin mutation. |
| Rich link URL structure | `/[tenant]/gallery/[id]` — tenant-scoped, works in all contexts. |
| Landing page positioning | Before/after a named section (relativeTo: 'overview'|'schedule'|'tickets'|etc.) |
| Landing page persistence | `configJson.gallery` via `editASpaceEvent` — same as all event config. |
| Landing page lightbox | Full-screen overlay lightbox for landing page photo clicks — NOT the 3-panel viewer. |
| Settings location | Settings icon in right panel top-right reveals AlbumSettings inline panel. |
| One album per space | Yes — album is implicit, no explicit create needed. First photo upload creates it. |

---

## 10. MVP Definition

Photo Album MVP is live when:
1. `mod_photo_album` in `featureKeys.ts`, `photoAlbumEnabled` in `FitContext`
2. Space admin can enable Photo Album in space settings
3. "Photo Album" appears in left panel nav (when plan + space toggle both enabled)
4. Authorized members can upload photos to the space album
5. All space members can browse the album thumbnail grid
6. Admin can create a gallery from album photos
7. Gallery stream pin renders as `StreamGalleryCard` in space stream
8. Gallery viewer (Mode 2) opens when clicking a thumbnail — active photo in center, thumbnails in right panel
9. Panels can be collapsed for near full-screen view

Event landing page gallery section is Phase 3 (after stream is working).

---

## 11. Backend Collaboration

### How This Works

The frontend and backend teams coordinate via a shared doc synced to S3. The file at `docs/architecture/back-front-colab.md` is the single source of truth for what the backend team needs to build and what they have shipped.

**S3 bucket:** `development-bigtopa-bucket/shared-docs/`

```bash
# Pull latest from S3 (run at the START of your session before reading the doc):
aws s3 cp s3://development-bigtopa-bucket/shared-docs/back-front-colab.md docs/architecture/back-front-colab.md

# Push to S3 (run AFTER you update the doc):
aws s3 cp docs/architecture/back-front-colab.md s3://development-bigtopa-bucket/shared-docs/back-front-colab.md
```

### What You Must Do After Phase 1

After completing Phase 1 (types + GraphQL stubs + hooks), you have enough context to write the backend asks. Do the following:

1. Pull the latest `back-front-colab.md` from S3
2. Add a `## Photo Album` section following the exact format of existing sections in that doc
3. Push the updated doc back to S3

The backend team reads `back-front-colab.md` and will not pick up work unless it appears there with the correct format.

### Pre-Written Backend Asks

Copy the block below into `back-front-colab.md` as a new `## Photo Album` section. Adjust status fields as work progresses.

---

```markdown
## Photo Album

**Frontend Status:** Phase 1 complete — types, GraphQL stubs, hooks built. Waiting on resolvers.
**Backend Status:** Not started.

### Architecture Decisions

- Photos belong to a space (`spaceId` + `tenantId`). One implicit album per space — no explicit album create operation.
- First `addPhotosToAlbum` call creates the album record if it does not exist.
- Gallery = curated ordered subset of photo `_id`s from the space album. `isPublished: true` = shareable + stream-pinnable.
- Upload to S3 is handled client-side via `uploadImageByPath()` (existing utility). Backend receives `url` + `blurhash` only — it does NOT handle the S3 upload.
- `participantAccess.addingToAlbum` and `participantAccess.creatingGallery` are stored on the existing `Space.hubSettingInfo.settings.participantAccess` object. Extend that object, do not create a new collection.

### MongoDB Collections Needed

| Collection | Description |
|------------|-------------|
| `space_photos` | Individual photo records — one doc per photo |
| `space_galleries` | Gallery records — photoIds is an ordered array of `space_photos._id` values |

`space_albums` is not needed as a separate collection — album is just the full set of `space_photos` for a given `spaceId`.

### Backend Asks

**1. `addPhotosToAlbum` mutation**

```graphql
addPhotosToAlbum(spaceId: ID!, tenantId: ID!, photos: [PhotoInput!]!): [Photo!]!

input PhotoInput {
  url: String!
  blurhash: String
  caption: String
  uploadedBy: ID!
}
```

Resolver: insert one `space_photos` doc per photo with `spaceId`, `tenantId`, `status: "active"`, `uploadedAt: now`. Return inserted docs.

---

**2. `deletePhoto` mutation**

```graphql
deletePhoto(photoId: ID!): Boolean!
```

Resolver: set `space_photos[photoId].status = "deleted"`. Do NOT hard-delete — photos may be referenced in galleries. Return `true`.

---

**3. `createGallery` mutation**

```graphql
createGallery(spaceId: ID!, tenantId: ID!, name: String!, description: String, photoIds: [ID!]!, coverPhotoId: ID): Gallery!
```

Resolver: insert one `space_galleries` doc. `isPublished: false` by default. `photoIds` is an ordered array — preserve insertion order.

---

**4. `updateGallery` mutation**

```graphql
updateGallery(galleryId: ID!, input: UpdateGalleryInput!): Gallery!

input UpdateGalleryInput {
  name: String
  description: String
  photoIds: [ID!]
  coverPhotoId: ID
  landingPageConfig: GalleryLandingPageConfigInput
}

input GalleryLandingPageConfigInput {
  position: String!         # "before" | "after"
  relativeTo: String!       # section id: "overview" | "schedule" | "tickets" | etc.
  autoplay: Boolean!
  transition: String!       # "fade" | "slide" | "none"
  speed: Int!               # milliseconds
  layout: String!           # "grid" | "masonry" | "carousel"
}
```

Resolver: partial update — only overwrite provided fields. `updatedAt: now`.

---

**5. `deleteGallery` mutation**

```graphql
deleteGallery(galleryId: ID!): Boolean!
```

Resolver: hard-delete `space_galleries` doc. Return `true`.

---

**6. `publishGallery` mutation**

```graphql
publishGallery(galleryId: ID!, isPublished: Boolean!): Gallery!
```

Resolver: set `space_galleries[galleryId].isPublished = isPublished`. `updatedAt: now`. Return updated gallery.

When `isPublished: true`, this gallery becomes queryable by `getSpaceGalleries(spaceId, publishedOnly: true)` — the stream uses this query to find gallery cards to display.

---

**7. `getSpaceAlbum` query**

```graphql
getSpaceAlbum(spaceId: ID!): SpaceAlbum!

type SpaceAlbum {
  spaceId: ID!
  tenantId: ID!
  photoCount: Int!
  photos: [Photo!]!
}
```

Resolver: query `space_photos` where `spaceId = $spaceId AND status = "active"`, sorted by `uploadedAt DESC`. Return wrapped in `SpaceAlbum`.

---

**8. `getSpaceGalleries` query**

```graphql
getSpaceGalleries(spaceId: ID!, publishedOnly: Boolean): [Gallery!]!
```

Resolver: query `space_galleries` where `spaceId = $spaceId`. If `publishedOnly: true`, additionally filter `isPublished: true`. Sorted by `createdAt DESC`.

---

**9. `getGallery` query**

```graphql
getGallery(galleryId: ID!): Gallery!
```

Resolver: fetch `space_galleries[galleryId]`. The `photoIds` field is an ordered array of `space_photos._id` values — the frontend will resolve photo details separately or you can populate them inline (confirm with frontend which is preferred). Prefer **inline population** (return resolved `Photo[]` alongside `photoIds`) so the viewer doesn't need a second query.
```

---

### Tracking Progress

After backend ships each resolver, update the **Backend Status** line in the `back-front-colab.md` Photo Album section and push to S3. The format used by other sections in that doc is:

```
✅ Done — [mutation name] — [date]
🔧 In Progress — [mutation name]
⏳ Queued
```

Frontend hooks are stubbed and will activate automatically once the AppSync resolvers respond. You do not need to notify the frontend agent — they will see the status update in `back-front-colab.md` on their next session pull.
