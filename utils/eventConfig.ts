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
  description?: string;
  startDate?: string; // ISO date string
  endDate?: string;   // ISO date string
  locations?: { name: string; address: string; directionsUrl?: string }[];
  accommodation?: { description?: string; contact?: string };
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

/**
 * Convert EventData → EventLandingConfig.
 * Used to seed localStorage from mock/template data on first form load.
 */
export function eventDataToConfig(data: EventData): EventLandingConfig {
  return {
    market: {
      eventName: data.name,
      tagline: data.tagline,
      badge: data.badge,
      shortLocation: data.shortLocation,
      heroImage: data.heroImage,
      theme: data.theme,
      stats: data.stats.map((s) => ({
        label: String(s.label),
        value: String(s.value),
      })),
      tabAccess: data.tabAccess,
    },
    monetize: {
      ticketTiers: data.ticketTiers,
      donationsEnabled: true,
      showDonorAmounts: data.showDonorAmounts,
    },
    details: {
      startDate: data.dates.start,
      endDate: data.dates.end,
      locations: data.locations,
      accommodation: data.accommodation,
      schedule: data.schedule.map((day) => ({
        day: day.day,
        date: day.date,
        title: day.title,
        emoji: day.emoji || "",
        color: day.color,
        activities: day.activities.map((a) => ({
          timeRange: a.timeRange,
          durationLabel: a.durationLabel,
          title: a.title,
          description: a.description,
          locationName: a.location?.name || "",
          features: a.features || [],
          whatToBring: a.whatToBring || [],
        })),
      })),
      importantInfo: data.importantInfo,
      registrationDeadlines: data.registrationDeadlines,
      accessCode: data.accessCode,
    },
    updatedAt: new Date().toISOString(),
  };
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
  } catch (e) {
    console.warn("Failed to save event config to localStorage:", e);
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
 * Scan all localStorage keys for event config.
 * Fallback when the landing page doesn't know the exact key
 * that settings pages saved under (e.g. space.slug vs event.id).
 * Returns the most recently updated config, or null.
 */
export function findEventConfig(): EventLandingConfig | null {
  if (typeof window === "undefined") return null;

  try {
    let best: EventLandingConfig | null = null;
    let bestTime = 0;

    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!key?.startsWith(STORAGE_KEY_PREFIX)) continue;

      const raw = localStorage.getItem(key);
      if (!raw) continue;

      const config = JSON.parse(raw) as EventLandingConfig;
      const time = config.updatedAt ? new Date(config.updatedAt).getTime() : 0;
      if (time > bestTime) {
        best = config;
        bestTime = time;
      }
    }

    return best;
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
    if (d.description) merged.tagline = merged.tagline; // description used elsewhere
    if (d.startDate || d.endDate) {
      merged.dates = {
        start: d.startDate || merged.dates.start,
        end: d.endDate || merged.dates.end,
      };
    }
    if (d.locations && d.locations.length > 0) merged.locations = d.locations;
    if (d.accommodation) {
      merged.accommodation = d.accommodation;
      // Update the importantInfo "Hotel Accommodations" entry
      const desc = d.accommodation.description;
      const contact = d.accommodation.contact;
      if (desc || contact) {
        const idx = merged.importantInfo.findIndex((i) => i.title === "Hotel Accommodations");
        if (idx >= 0) {
          merged.importantInfo = [...merged.importantInfo];
          merged.importantInfo[idx] = {
            ...merged.importantInfo[idx],
            content: desc || merged.importantInfo[idx].content,
            details: contact ? `Contact ${contact}` : merged.importantInfo[idx].details,
          };
        }
      }
    }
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
    if (d.registrationDeadlines) {
      merged.registrationDeadlines = {
        earlyBird: d.registrationDeadlines.earlyBird || undefined,
        final: d.registrationDeadlines.final || "",
      };
      // Update the importantInfo "Registration Deadline" entry with new dates
      const earlyBird = d.registrationDeadlines.earlyBird;
      const final = d.registrationDeadlines.final;
      if (earlyBird || final) {
        const fmtDate = (dateStr: string): string => {
          // Parse YYYY-MM-DD as local time (not UTC) to avoid off-by-one day shift
          const [y, m, d2] = dateStr.split("-").map(Number);
          const dt = new Date(y, m - 1, d2);
          return dt.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
        };
        const lines: string[] = [];
        if (earlyBird) lines.push(`Early Bird: ${fmtDate(earlyBird)}`);
        if (final) lines.push(`Final Cutoff: ${fmtDate(final)}`);
        const idx = merged.importantInfo.findIndex((i) => i.title === "Registration Deadline");
        if (idx >= 0) {
          merged.importantInfo = [...merged.importantInfo];
          merged.importantInfo[idx] = { ...merged.importantInfo[idx], content: lines.join("\n") };
        }
      }
    }
    if (d.accessCode !== undefined) merged.accessCode = d.accessCode;
  }

  return merged;
}
