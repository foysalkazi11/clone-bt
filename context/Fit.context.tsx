'use client';
import React, { createContext, useContext } from 'react';
import { useSpace } from 'context/Space.context';
import { SpaceType } from '@type/graphql';
import { FEATURE_KEYS, type FeatureKey } from 'constants/featureKeys';

// Tenant domain market — determines which Extension Modules are available
type Market = 'creator' | 'membership' | 'enterprise';

// Nomenclature labels — tenant-customizable, defaulted from market template
interface FitLabels {
  member: string;   // e.g., 'Member' | 'Student' | 'Cadet' | 'Fan'
  admin: string;    // e.g., 'Admin' | 'Teacher' | 'Coach'
  space: string;    // e.g., 'Space' | 'Class' | 'Community'
}

// Metering schema properties — stored, not enforced in MVP.
// Enforcement delegated to Doerfy Feature Registry integration (Phase 2+).
interface FitLimits {
  maxProducts?: number;    // undefined = unlimited
  maxCampaigns?: number;
  digitalEnabled: boolean; // digital product type allowed
  podEnabled: boolean;     // print-on-demand (Printify) allowed
}

interface FitContextValue {
  // Identity
  spaceType: 'work' | 'community' | 'provider' | 'event' | null; // null at hub/tenant level
  market: Market;          // MVP: derive from space/tenant; Phase 2: from subscription record
  userRole: string;
  subscriptionTier: 'tier1' | 'tier2' | 'tier3'; // MVP: hardcoded tier3

  // Extension Module availability — convenience booleans (derived from getFeatureAccess)
  shopEnabled: boolean;        // true when getFeatureAccess(MOD_SHOP) === 'show'
  marketingEnabled: boolean;
  monetizationEnabled: boolean;
  ticketingEnabled: boolean;
  photoAlbumEnabled: boolean;  // true when getFeatureAccess(MOD_PHOTO_ALBUM) === 'show'
  channelsEnabled: boolean;    // true for Community/Provider/Event spaces (not Work)

  // Section gating — 3-state access check.
  // MVP: always returns 'show'. Phase 2: reads from subscription section_gating JSON.
  // Components MUST use this (not shopEnabled directly) for nav items and tab rendering.
  getFeatureAccess: (key: FeatureKey) => 'show' | 'lock' | 'hide';

  // Nomenclature — label overrides per tenant (small, stub for MVP)
  labels: FitLabels;

  // Metering — schema properties only, no enforcement in MVP
  limits: FitLimits;

  // Meetup solutions
  availableMeetups: {
    broadCast: boolean;
    meet: boolean;
    meetings: boolean;
    webinars: boolean;
  };
}

export const DEFAULT_LABELS: FitLabels = {
  member: 'Member',
  admin: 'Admin',
  space: 'Space',
};

export const DEFAULT_LIMITS: FitLimits = {
  maxProducts: undefined,
  maxCampaigns: undefined,
  digitalEnabled: false,
  podEnabled: false,
};

const FitContext = createContext<FitContextValue | null>(null);

export const FitProvider = ({ children }: React.PropsWithChildren): React.ReactElement => {
  const { space } = useSpace();

  // Section gating — MVP: always 'show'. Phase 2: read from subscription section_gating.
  // Defined outside `value` so derived booleans can reference it in the same object literal.
  const getFeatureAccess = (_key: FeatureKey): 'show' | 'lock' | 'hide' => 'show';

  const rawSpaceType = space?.spaceType;
  const spaceType = (rawSpaceType as unknown as FitContextValue['spaceType']) ?? 'work';

  const value: FitContextValue = {
    spaceType,
    market: 'membership', // MVP: hardcoded. Phase 2: from tenant subscription record
    userRole: '',          // MVP: informational only. Phase 2: from UserRoleAccess context
    subscriptionTier: 'tier3', // MVP: hardcoded. Phase 2: real tier check

    getFeatureAccess,

    // Extension Modules — derived from getFeatureAccess for convenience.
    shopEnabled: true,
    marketingEnabled: true,
    monetizationEnabled: true,
    ticketingEnabled: true,
    // Photos only available in Community/Provider/Event — not Work spaces
    photoAlbumEnabled: rawSpaceType !== SpaceType.Work && getFeatureAccess(FEATURE_KEYS.MOD_PHOTO_ALBUM) === 'show',
    // Channels available in Community/Provider/Event spaces — not Work
    channelsEnabled: rawSpaceType !== SpaceType.Work,

    // Nomenclature — MVP: defaults. Phase 2: read from tenant settings
    labels: DEFAULT_LABELS,

    // Metering — MVP: no limits enforced. Phase 2: read from subscription record
    limits: DEFAULT_LIMITS,

    availableMeetups: {
      broadCast: space?.meetupSolutions?.broadCast ?? false,
      meet: space?.meetupSolutions?.meet ?? false,
      meetings: space?.meetupSolutions?.meetings ?? false,
      webinars: space?.meetupSolutions?.webinars ?? false,
    },
  };

  return <FitContext.Provider value={value}>{children}</FitContext.Provider>;
};

export const useFitContext = (): FitContextValue => {
  const ctx = useContext(FitContext);
  if (!ctx) throw new Error('useFitContext must be used within a FitProvider');
  return ctx;
};

export default FitProvider;
