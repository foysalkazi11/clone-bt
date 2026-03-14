/**
 * Event Landing Page Configuration Bridge
 *
 * Bridges Market/Monetize settings → Landing page display via localStorage.
 * Pre-GraphQL solution: settings pages save config, landing page reads it.
 * Will be replaced by GraphQL queries when backend is wired.
 */

import type {
  EventData,
  EventTheme,
  EventStats,
  TicketTier,
  TabAccessConfig,
} from "data/events/types";

// --- Market Settings Config ---
export interface MarketConfig {
  eventName?: string;
  tagline?: string;
  badge?: string;
  shortLocation?: string;
  heroImage?: string;
  theme?: Partial<EventTheme>;
  stats?: EventStats[];
  seo?: {
    title?: string;
    description?: string;
    ogImage?: string;
  };
  tabAccess?: Partial<TabAccessConfig>;
}

// --- Monetize Settings Config ---
export interface MonetizeConfig {
  ticketTiers?: TicketTier[];
  donationsEnabled?: boolean;
  showDonorAmounts?: boolean;
  donorMessages?: boolean;
}

// --- Details Config (from consolidated event form) ---
export interface DetailsConfig {
  eventType?: "in-person" | "virtual" | "hybrid";
  locations?: { name: string; address: string; directionsUrl?: string }[];
  accommodation?: { name: string; rate: string; code?: string; contact?: string };
  schedule?: {
    day: number;
    date: string;
    title: string;
    emoji?: string;
    color: string;
    activities: {
      timeRange: string;
      durationLabel?: string;
      title: string;
      description?: string;
      locationName?: string;
      features?: string[];
      whatToBring?: string[];
    }[];
  }[];
  importantInfo?: { title: string; content: string; type: "info" | "success" | "warning" }[];
  registrationDeadlines?: { earlyBird?: string; final?: string };
  accessCode?: string;
  formFields?: { type: string; label: string; required: boolean; options: { option: string }[] }[];
}

// --- Combined Config ---
export interface EventLandingConfig {
  market?: MarketConfig;
  monetize?: MonetizeConfig;
  details?: DetailsConfig;
  updatedAt?: string;
}

// --- Dynamic Stat Tokens ---
// Users can enter these codes in stat value fields for auto-resolved values.
export const STAT_TOKENS: { token: string; label: string; description: string }[] = [
  { token: "#Attending", label: "#Attending", description: "Number of registered attendees" },
  { token: "#Donors", label: "#Donors", description: "Number of donors" },
  { token: "#Donation_dollar", label: "#Donation_dollar", description: "Total donations in dollars" },
  { token: "#Ticket_tiers", label: "#Ticket_tiers", description: "Number of ticket tiers" },
  { token: "#Schedule_days", label: "#Schedule_days", description: "Number of event days" },
  { token: "#Activities", label: "#Activities", description: "Total scheduled activities" },
  { token: "#Shop_items", label: "#Shop_items", description: "Number of shop items" },
];

/**
 * Resolve a stat value token against live EventData.
 * If the value starts with "#", attempt to resolve it; otherwise return as-is.
 */
export function resolveStatToken(
  value: string | number,
  event: EventData,
): string | number {
  if (typeof value !== "string" || !value.startsWith("#")) return value;

  switch (value) {
    case "#Attending":
      return event.attendees.length;
    case "#Donors":
      return event.donors.length;
    case "#Donation_dollar": {
      const total = event.donors.reduce((sum, d) => sum + d.amount, 0);
      return `$${total.toLocaleString()}`;
    }
    case "#Ticket_tiers":
      return event.ticketTiers.length;
    case "#Schedule_days":
      return event.schedule.length;
    case "#Activities":
      return event.schedule.reduce((sum, day) => sum + day.activities.length, 0);
    case "#Shop_items":
      return event.shopItems.length;
    default:
      return value; // unrecognized token — return raw
  }
}

const STORAGE_KEY_PREFIX = "bigtopa_event_config_";

function getStorageKey(eventId: string): string {
  return `${STORAGE_KEY_PREFIX}${eventId}`;
}

/**
 * Save event landing config to localStorage.
 * Called by Market/Monetize settings pages.
 */
export function saveEventConfig(
  eventId: string,
  config: Partial<EventLandingConfig>
): void {
  if (typeof window === "undefined") return;

  const existing = loadEventConfig(eventId);
  const merged: EventLandingConfig = {
    ...existing,
    ...config,
    market: { ...existing?.market, ...config.market },
    monetize: { ...existing?.monetize, ...config.monetize },
    details: { ...existing?.details, ...config.details },
    updatedAt: new Date().toISOString(),
  };

  try {
    localStorage.setItem(getStorageKey(eventId), JSON.stringify(merged));
  } catch {
    // localStorage full or unavailable — silently fail
  }
}

/**
 * Load event landing config from localStorage.
 */
export function loadEventConfig(
  eventId: string
): EventLandingConfig | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = localStorage.getItem(getStorageKey(eventId));
    if (!raw) return null;
    return JSON.parse(raw) as EventLandingConfig;
  } catch {
    return null;
  }
}

/**
 * Merge stored config overrides onto base EventData.
 * Base data (mock or from GraphQL) is the foundation;
 * config overrides only replace fields that were explicitly set.
 */
export function applyConfigToEvent(
  base: EventData,
  config: EventLandingConfig | null
): EventData {
  if (!config) return base;

  const merged = { ...base };

  // Market overrides
  if (config.market) {
    const m = config.market;
    if (m.eventName) merged.name = m.eventName;
    if (m.tagline) merged.tagline = m.tagline;
    if (m.badge !== undefined) merged.badge = m.badge;
    if (m.shortLocation) merged.shortLocation = m.shortLocation;
    if (m.heroImage !== undefined) merged.heroImage = m.heroImage;
    if (m.theme) {
      merged.theme = { ...merged.theme, ...m.theme };
    }
    if (m.stats && m.stats.length > 0) {
      merged.stats = m.stats.map((s) => ({
        ...s,
        value: resolveStatToken(s.value, merged),
      }));
    }
    if (m.tabAccess) {
      merged.tabAccess = { ...merged.tabAccess, ...m.tabAccess };
    }
  }

  // Monetize overrides
  if (config.monetize) {
    const mon = config.monetize;
    if (mon.ticketTiers && mon.ticketTiers.length > 0) {
      merged.ticketTiers = mon.ticketTiers;
    }
    if (mon.showDonorAmounts !== undefined) {
      merged.showDonorAmounts = mon.showDonorAmounts;
    }
  }

  // Details overrides (from consolidated event form)
  if (config.details) {
    const d = config.details;
    if (d.locations && d.locations.length > 0) merged.locations = d.locations;
    if (d.accommodation) merged.accommodation = d.accommodation;
    if (d.schedule && d.schedule.length > 0) {
      merged.schedule = d.schedule.map((day) => ({
        ...day,
        emoji: day.emoji || "",
        activities: day.activities.map((a) => ({
          ...a,
          durationLabel: a.durationLabel || "",
          description: a.description || "",
          features: a.features || [],
          whatToBring: a.whatToBring || [],
        })),
      }));
    }
    if (d.importantInfo && d.importantInfo.length > 0) merged.importantInfo = d.importantInfo;
    if (d.registrationDeadlines) merged.registrationDeadlines = {
      earlyBird: d.registrationDeadlines.earlyBird || undefined,
      final: d.registrationDeadlines.final || "",
    };
    if (d.accessCode !== undefined) merged.accessCode = d.accessCode;
  }

  return merged;
}
