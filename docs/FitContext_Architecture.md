# BigTopa — FitContext Architecture
## Composable Entitlements, Not Hardcoded Tiers

**Date:** March 14, 2026
**Project:** C:\Users\gsbra\Documents\Apps\blending-space
**Prerequisite reading:** CLAUDE.md (root), docs/architecture/Codebase_Audit_Feb2026.md
**Referenced by:** Shop_Extension_Handoff.md, Stripe_Monetization_MVP_Handoff.md

---

## The Core Principle — Read This Before Writing Any Entitlement Check

Fit is not a tier string. Tier labels like "Tier 1", "Tier 2", "Tier 3" are human-readable plan names assembled in the admin. They are not values that code checks against. What the code checks is whether a specific entitlement is present in the tenant's active plan.

WRONG:
```typescript
// NEVER do this — tier strings are not the source of truth
if (subscriptionTier === 'tier3') { showShop(); }
if (subscriptionTier === 'tier2') { showMonetization(); }
```

RIGHT:
```typescript
// Always do this — entitlements are the source of truth
const { entitlements } = useFitContext();
if (entitlements.shop) { showShop(); }
if (entitlements.monetization) { showMonetization(); }
```

Why this matters: A Membership market Tier 1 plan might include Shop. A Family market Tier 3 plan might exclude Meetups. A Creator plan might include Monetization but not Marketing. Tier labels are just convenient groupings — the actual entitlements within any tier can be composed and recomposed at any time without touching application code. Only the entitlement registry changes.

---

## Fit Architecture — Four Layers

```
+--------------------------------------------------------------+
|  MARKET PLUGINS                                              |
|  Family Hub | Creator | Membership | Event | Professional    |
|  Each market assembles its own plan tiers from entitlements  |
+--------------------------------------------------------------+
|  CORE EXTENSION MODULES (entitlement-gated)                  |
|  shop | blog | gamification | scheduler | courses            |
|  social | enterprise | privacy | voting | booking | ...      |
+--------------------------------------------------------------+
|  CORE MODULES (entitlement-gated within Core)                |
|  marketing | monetization                                    |
+--------------------------------------------------------------+
|  CORE PLATFORM (always on — no entitlement check needed)     |
|  spaces | streams | participants | accessSecurity            |
|  meetups (presence and depth are entitlement-controlled)     |
+--------------------------------------------------------------+
```

### Meetups — Composable Depth, Not Binary

Meetups sit in Core but their depth is entitlement-controlled. A plan can include any combination:

```typescript
meetups: {
  meetNow: boolean     // instant one-click call
  meet: boolean        // scheduled 1-on-1
  meetings: boolean    // multi-participant group
  webinars: boolean    // host-to-audience presentation
  broadcast: boolean   // studio streaming
}
```

A Family Tier 1 plan could set all to false — chat-only via Streams.
A Family Tier 2 plan could enable meetNow, meet, and meetings.
A Creator plan could enable webinars and broadcast.
None of this requires a code change — only plan configuration changes.

---

## FitContext — Correct Implementation

### The Entitlement Shape

```typescript
// context/Fit.context.tsx

interface TenantEntitlements {
  // Core modules (always available to enable — off by default)
  marketing: boolean
  monetization: boolean

  // Meetup depth (each independently composable)
  meetups: {
    meetNow: boolean
    meet: boolean
    meetings: boolean
    webinars: boolean
    broadcast: boolean
  }

  // Core Extension modules
  shop: boolean
  blog: boolean
  gamification: boolean
  scheduler: boolean
  courses: boolean
  social: boolean
  voting: boolean
  booking: boolean
  enterprise: boolean
  privacy: boolean
}

interface SpacePermissions {
  canCreateRooms: boolean
  canInviteParticipants: boolean
  canPublishPosts: boolean
  canCreateMeetups: boolean
  libraryCollection: boolean
}

interface FitContext {
  spaceType: 'work' | 'community' | 'provider' | 'event'
  userRole: 'admin' | 'organizer' | 'facilitator' | 'moderator' | 'member' | 'subscriber' | 'visitor'
  entitlements: TenantEntitlements    // source of truth for module availability
  spacePermissions: SpacePermissions  // finer-grained, admin-configured per space
}
```

### How Entitlements Are Resolved

```
Tenant subscribes to a plan
  |
Plan record in DB contains entitlement set
  |
AppSync query returns tenant active entitlements
  |
FitContext consumes and exposes them
  |
All components read from FitContext — never from plan name or tier string
```

### FitProvider — Correct Implementation

```typescript
// context/Fit.context.tsx
'use client';
import { createContext, useContext, useMemo } from 'react';
import { useSpace } from 'context/Space.context';
import { useUserRoleAccess } from 'context/UserRoleAccess.context';
import { useTenantEntitlements } from 'hooks/api/useTenantEntitlements';

const FitContextValue = createContext<FitContext | undefined>(undefined);

export const FitProvider = ({ children }: { children: React.ReactNode }) => {
  const { space } = useSpace();
  const { userRole } = useUserRoleAccess();
  const { entitlements } = useTenantEntitlements();

  const fit = useMemo((): FitContext => ({
    spaceType: space.spaceType,
    userRole,
    entitlements,
    spacePermissions: {
      canCreateRooms: space.hubSettingInfo?.settings?.participantAccess?.creatingRoom ?? false,
      canInviteParticipants: space.hubSettingInfo?.settings?.participantAccess?.invitingParticipants ?? false,
      canPublishPosts: space.hubSettingInfo?.settings?.participantAccess?.publishingPosts ?? false,
      canCreateMeetups: space.hubSettingInfo?.settings?.participantAccess?.creatingMeetups ?? false,
      libraryCollection: space.hubSettingInfo?.settings?.participantAccess?.libraryCollection ?? false,
    },
  }), [space, userRole, entitlements]);

  return <FitContextValue.Provider value={fit}>{children}</FitContextValue.Provider>;
};

export const useFitContext = (): FitContext => {
  const context = useContext(FitContextValue);
  if (!context) throw new Error('useFitContext must be used within FitProvider');
  return context;
};
```

### useTenantEntitlements — MVP Stub, Phase 2 Wires to Plan System

```typescript
// hooks/api/useTenantEntitlements.ts

// MVP STUB — entitlements hardcoded for reunion MVP
// Phase 2: replace body with live GET_MY_FEATURE_ACCESS query
// This is the ONLY file that changes when plan wiring goes live
// Zero component refactoring required anywhere in the codebase

export const useTenantEntitlements = (): { entitlements: TenantEntitlements } => {
  return {
    entitlements: {
      marketing: true,
      monetization: true,
      meetups: {
        meetNow: true,
        meet: true,
        meetings: true,
        webinars: true,
        broadcast: false,
      },
      shop: true,
      blog: false,
      gamification: false,
      scheduler: false,
      courses: false,
      social: false,
      voting: false,
      booking: false,
      enterprise: false,
      privacy: false,
    }
  };
};

// Phase 2 replacement (swap stub above for this):
//
// import { useQuery } from '@apollo/client';
// import { GET_MY_FEATURE_ACCESS } from '@graphql/subscription.graphql';
//
// export const useTenantEntitlements = () => {
//   const { data } = useQuery(GET_MY_FEATURE_ACCESS);
//   const access = data?.getMyFeatureAccess ?? [];
//   const has = (key: string) => access.find((f: any) => f.featureKey === key)?.hasAccess ?? false;
//
//   return {
//     entitlements: {
//       marketing: has(FEATURE_KEYS.MOD_MARKETING),
//       monetization: has(FEATURE_KEYS.MOD_MONETIZATION),
//       meetups: {
//         meetNow: has(FEATURE_KEYS.MEETUP_MEET_NOW),
//         meet: has(FEATURE_KEYS.MEETUP_MEET),
//         meetings: has(FEATURE_KEYS.MEETUP_MEETINGS),
//         webinars: has(FEATURE_KEYS.MEETUP_WEBINARS),
//         broadcast: has(FEATURE_KEYS.MEETUP_BROADCAST),
//       },
//       shop: has(FEATURE_KEYS.MOD_SHOP),
//       blog: has(FEATURE_KEYS.MOD_BLOG),
//       gamification: has(FEATURE_KEYS.MOD_GAMIFICATION),
//       scheduler: has(FEATURE_KEYS.MOD_SCHEDULER),
//       courses: has(FEATURE_KEYS.MOD_COURSES),
//       social: has(FEATURE_KEYS.MOD_SOCIAL),
//       voting: has(FEATURE_KEYS.MOD_VOTING),
//       booking: has(FEATURE_KEYS.MOD_BOOKING),
//       enterprise: has(FEATURE_KEYS.MOD_ENTERPRISE),
//       privacy: has(FEATURE_KEYS.MOD_PRIVACY),
//     }
//   };
// };
```

---

## How Components Use FitContext

### Module presence check

```typescript
const { entitlements } = useFitContext();

{entitlements.shop && <NavItem href="settings/shop" label="Shop" />}
{entitlements.monetization && <NavItem href="settings/monetize" label="Monetize" />}
{entitlements.marketing && <NavItem href="settings/market" label="Marketing" />}
```

### Meetup type availability

```typescript
const { entitlements, spaceType } = useFitContext();

const availableMeetupTypes = [
  entitlements.meetups.meetNow && 'Meet Now',
  entitlements.meetups.meet && 'Meet',
  entitlements.meetups.meetings && 'Meetings',
  (entitlements.meetups.webinars && ['community', 'event'].includes(spaceType)) && 'Webinars',
  (entitlements.meetups.broadcast && spaceType === 'event') && 'Broadcast',
].filter(Boolean);
```

### Role + entitlement combined check

```typescript
const { entitlements, userRole } = useFitContext();

const canManageShop = entitlements.shop && ['admin', 'organizer'].includes(userRole);
const canViewOrders = entitlements.shop && ['admin', 'organizer', 'facilitator'].includes(userRole);
```

---

## Feature Key Registry

```typescript
// constants/featureKeys.ts
export const FEATURE_KEYS = {
  MOD_MARKETING: 'MOD_MARKETING',
  MOD_MONETIZATION: 'MOD_MONETIZATION',
  MEETUP_MEET_NOW: 'MEETUP_MEET_NOW',
  MEETUP_MEET: 'MEETUP_MEET',
  MEETUP_MEETINGS: 'MEETUP_MEETINGS',
  MEETUP_WEBINARS: 'MEETUP_WEBINARS',
  MEETUP_BROADCAST: 'MEETUP_BROADCAST',
  MOD_SHOP: 'MOD_SHOP',
  MOD_BLOG: 'MOD_BLOG',
  MOD_GAMIFICATION: 'MOD_GAMIFICATION',
  MOD_SCHEDULER: 'MOD_SCHEDULER',
  MOD_COURSES: 'MOD_COURSES',
  MOD_SOCIAL: 'MOD_SOCIAL',
  MOD_VOTING: 'MOD_VOTING',
  MOD_BOOKING: 'MOD_BOOKING',
  MOD_ENTERPRISE: 'MOD_ENTERPRISE',
  MOD_PRIVACY: 'MOD_PRIVACY',
} as const;

export type FeatureKey = typeof FEATURE_KEYS[keyof typeof FEATURE_KEYS];
```

Keys must align with Doerfy PlanManager feature registry when ported.
Doerfy source: apps/web/src/constants/featureKeys.ts

---

## Example Plan Compositions

These are admin configurations — not code. The same entitlement system
produces different market plans without any code changes.

```
Family Hub — Tier 1 (chat-only)
  meetups: all false (Streams provides chat)
  all modules: false

Family Hub — Tier 2 (events + payments)
  MOD_MARKETING, MOD_MONETIZATION
  meetups: { meetNow, meet, meetings: true | webinars, broadcast: false }

Family Hub — Tier 3 (full family platform)
  + MOD_SHOP
  + meetups.webinars: true

Creator — Tier 1
  MOD_MARKETING, MOD_MONETIZATION
  meetups: { meetNow, meet, webinars, broadcast: true | meetings: false }

Creator — Tier 2
  + MOD_SHOP, MOD_BLOG, MOD_COURSES

Membership — Tier 1
  MOD_MARKETING, MOD_MONETIZATION, MOD_SHOP
  meetups: { meetings, webinars: true }
  (Shop from Tier 1 in Membership — different composition from Family)
```

Application code is identical across all of these. Only the registry differs.

---

## SpaceType + Entitlement — Two Orthogonal Axes

Both must be true for a feature to render.

```
                    SpaceType
              Work | Community | Event | Provider
             ------+-----------+-------+---------
monetization   off | full      | full  | full
shop widget    off | on        | on    | off
webinars       off | on        | on    | off
broadcast      off | off       | on    | off
tasks          full| limited   | off   | off
```

entitlement.shop true + spaceType === 'work' = no shop widget (work spaces don't surface shop)
entitlement.shop true + spaceType === 'event' = shop widget available for assignment

---

## Files This Document Creates or Affects

### New files to create:
```
context/Fit.context.tsx                ← Build per this spec (Deep_Audit_Plan.md Pass 1 unblocks)
hooks/api/useTenantEntitlements.ts     ← MVP stub — single file change when plan system goes live
constants/featureKeys.ts               ← Canonical entitlement key registry
```

### Files to update:
```
app/[tenant]/[space]/[room]/layout.tsx
  → Add FitProvider to provider chain after SpaceProvider, before PanelProvider

graphql/subscription.graphql.ts
  → GET_MY_FEATURE_ACCESS already stubbed — implement body in Phase 2
```

### Correction to earlier handoff docs:
Shop_Extension_Handoff.md and Stripe_Monetization_MVP_Handoff.md both reference
subscriptionTier === 'tier3' as the shopEnabled check. That pattern is wrong.
Correct pattern: entitlements.shop from FitContext resolved via useTenantEntitlements.
The MVP stub in useTenantEntitlements handles this transparently.
No component changes needed at Phase 2 — only useTenantEntitlements changes.

---

## Developer Rules — Non-Negotiable

1. Never check a tier string in application code.
2. Always read from useFitContext().entitlements for module presence.
3. Always read from useFitContext().spaceType for space-type behavior.
4. Always read from useFitContext().userRole for permission checks.
5. All three axes combine: entitlement + spaceType + userRole.
6. The MVP stub lives in useTenantEntitlements only. One file. Zero component changes at Phase 2.
7. Feature keys live in constants/featureKeys.ts. Use constants, never raw strings in components.
8. Plan composition lives in the plan admin. Application code is blind to how plans are assembled.
