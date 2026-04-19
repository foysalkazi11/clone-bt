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
  DonationTier,
  ShopItem,
  TabAccessConfig,
} from "data/events/types";
import type { GalleryEventConfig } from "types/album.types";
export type { GalleryEventConfig };

// --- Market Settings Config ---
export interface MarketConfig {
  eventName?: string;
  tagline?: string;
  badge?: string;
  shortLocation?: string;
  heroImage?: string;
  theme?: Partial<EventTheme>;
  stats?: EventStats[];
  logo?: string;
  seo?: {
    title?: string;
    description?: string;
    ogImage?: string;
  };
  tabAccess?: Partial<TabAccessConfig>;
  whatsIncluded?: string[];
  contactEmail?: string;
  contactPhone?: string;
  shopSubtitle?: string;
  shopCampaignIds?: string[];
}

// --- Monetize Settings Config ---
export interface MonetizeConfig {
  ticketTiers?: TicketTier[];
  donationTiers?: DonationTier[];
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
  enterEventDate?: string; // ISO date string — when virtual/hybrid attendees can enter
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
      subSchedule?: { time: string; title: string }[];
    }[];
  }[];
  importantInfo?: { title: string; content: string; type?: "info" | "success" | "warning"; color?: string }[];
  registrationDeadlines?: { earlyBird?: string; final?: string };
  accessCode?: string;
  formFields?: { type: "Short Textfield" | "Long Textfield" | "Dropdown"; label: string; required: boolean; options: { option: string }[] }[];
  shopItems?: ShopItem[];
  relationshipOptions?: string[];
  tshirtSizes?: string[];
}

// --- Combined Config ---
export interface EventLandingConfig {
  tenantId?: string; // Owning tenant ID — written on event save, used for Stripe Connect routing
  market?: MarketConfig;
  monetize?: MonetizeConfig;
  details?: DetailsConfig;
  gallery?: GalleryEventConfig; // Photo gallery deployed to the event landing page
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
      return event.attendeeCount ?? event.attendees.length;
    case "#Donors":
      return event.donors.length;
    case "#Donation_dollar": {
      const total = event.totalDonations ?? event.donors.reduce((sum, d) => sum + d.amount, 0);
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
      whatsIncluded: data.whatsIncluded,
      contactEmail: data.contactEmail,
      contactPhone: data.contactPhone,
    },
    monetize: {
      ticketTiers: data.ticketTiers,
      donationTiers: data.donationTiers || [],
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
          subSchedule: a.subSchedule?.map((s) => ({ time: s.time, title: s.title })) || [],
        })),
      })),
      importantInfo: data.importantInfo,
      registrationDeadlines: data.registrationDeadlines,
      accessCode: data.accessCode,
      formFields: data.formFields,
      shopItems: data.shopItems,
      relationshipOptions: data.relationshipOptions,
      tshirtSizes: data.tshirtSizes,
    },
    updatedAt: new Date().toISOString(),
  };
}

const STORAGE_KEY_PREFIX = "bigtopa_event_config_";
const STORAGE_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

interface StoredEventConfig {
  config: EventLandingConfig;
  savedAt: number;
}

function getStorageKey(eventId: string): string {
  return `${STORAGE_KEY_PREFIX}${eventId}`;
}

/**
 * Save event landing config to localStorage for live preview while editing.
 * Entries expire after 7 days. After a successful backend save, call
 * deleteEventConfig() instead — the backend is then authoritative.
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
    const stored: StoredEventConfig = { config: merged, savedAt: Date.now() };
    localStorage.setItem(getStorageKey(eventId), JSON.stringify(stored));
  } catch (e) {
    console.warn("Failed to save event config to localStorage:", e);
  }
}

/**
 * Load event landing config from localStorage.
 * Returns null if the entry is missing, expired (>7 days), or corrupt.
 */
export function loadEventConfig(
  eventId: string
): EventLandingConfig | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = localStorage.getItem(getStorageKey(eventId));
    if (!raw) return null;

    const parsed = JSON.parse(raw) as StoredEventConfig | EventLandingConfig;

    // New format: { config, savedAt }
    if ("savedAt" in parsed && "config" in parsed) {
      if (Date.now() - (parsed as StoredEventConfig).savedAt > STORAGE_TTL_MS) {
        localStorage.removeItem(getStorageKey(eventId));
        return null;
      }
      return (parsed as StoredEventConfig).config;
    }

    // Legacy format: raw EventLandingConfig (no TTL — treat as valid)
    return parsed as EventLandingConfig;
  } catch {
    return null;
  }
}

/**
 * Delete event landing config from localStorage.
 * Used to prevent stale drafts overriding backend-configured events.
 */
export function deleteEventConfig(eventId: string): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(getStorageKey(eventId));
  } catch (e) {
    console.warn("Failed to delete event config from localStorage:", e);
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
    if (m.logo !== undefined) merged.logo = m.logo;
    if (m.seo?.ogImage !== undefined) merged.ogImage = m.seo.ogImage;
    if (m.theme) {
      merged.theme = { ...merged.theme, ...m.theme };
    }
    if (m.stats && m.stats.length > 0) {
      // Pass tokens through — resolved client-side in EventLandingPage
      // with live attendee/donor data from GQL + Stripe
      merged.stats = m.stats;
    }
    if (m.tabAccess) {
      merged.tabAccess = { ...merged.tabAccess, ...m.tabAccess };
    }
    if (m.whatsIncluded && m.whatsIncluded.length > 0) merged.whatsIncluded = m.whatsIncluded;
    if (m.contactEmail) merged.contactEmail = m.contactEmail;
    if (m.contactPhone) merged.contactPhone = m.contactPhone;
    if (m.shopSubtitle !== undefined) merged.shopSubtitle = m.shopSubtitle;
    if (m.shopCampaignIds && m.shopCampaignIds.length > 0) merged.shopCampaignIds = m.shopCampaignIds;
  }

  // Monetize overrides
  if (config.monetize) {
    const mon = config.monetize;
    if (mon.ticketTiers && mon.ticketTiers.length > 0) {
      merged.ticketTiers = mon.ticketTiers;
    }
    if (mon.donationTiers && mon.donationTiers.length > 0) {
      merged.donationTiers = mon.donationTiers;
    }
    if (mon.showDonorAmounts !== undefined) {
      merged.showDonorAmounts = mon.showDonorAmounts;
    }
  }

  // Details overrides (from consolidated event form)
  if (config.details) {
    const d = config.details;
    if (d.eventType) merged.eventType = d.eventType;
    if (d.enterEventDate) merged.enterEventDate = d.enterEventDate;
    if (d.description) merged.tagline = merged.tagline; // description used elsewhere
    if (d.startDate || d.endDate) {
      merged.dates = {
        start: d.startDate || merged.dates.start,
        end: d.endDate || merged.dates.end,
      };
    }
    if (d.locations && d.locations.length > 0) merged.locations = d.locations;
    if (d.accommodation) merged.accommodation = d.accommodation;
    if (d.schedule && d.schedule.length > 0) {
      merged.schedule = d.schedule.map((day) => ({
        ...day,
        emoji: day.emoji || "",
        activities: day.activities.map((a) => {
          // Resolve locationName → full location object from event locations
          const resolvedLocation = a.locationName
            ? merged.locations.find((l) => l.name === a.locationName) || undefined
            : undefined;

          return {
            ...a,
            durationLabel: a.durationLabel || "",
            description: a.description || "",
            location: resolvedLocation,
            features: a.features || [],
            whatToBring: a.whatToBring || [],
            subSchedule: a.subSchedule || [],
          };
        }),
      }));
    }
    // importantInfo: if explicitly saved, use it as source of truth (user edits content directly).
    // Only patch from structured data (registrationDeadlines, accommodation) when importantInfo
    // was NOT explicitly saved — i.e., it came from mock/backend defaults.
    if (d.importantInfo && d.importantInfo.length > 0) {
      merged.importantInfo = d.importantInfo;
    } else {
      // No explicit importantInfo — patch from structured fields as fallback
      if (d.accommodation) {
        const desc = d.accommodation.description;
        const contact = d.accommodation.contact;
        if (desc || contact) {
          const idx = merged.importantInfo.findIndex((i) =>
            i.title.toLowerCase().includes("accommodation"),
          );
          if (idx >= 0) {
            merged.importantInfo = [...merged.importantInfo];
            merged.importantInfo[idx] = {
              ...merged.importantInfo[idx],
              content: desc || merged.importantInfo[idx].content,
              details: contact || merged.importantInfo[idx].details,
            };
          }
        }
      }

      if (d.registrationDeadlines) {
        const earlyBird = d.registrationDeadlines.earlyBird;
        const final = d.registrationDeadlines.final;
        if (earlyBird || final) {
          const fmtDate = (dateStr: string): string => {
            const [y, m, d2] = dateStr.split("-").map(Number);
            const dt = new Date(y, m - 1, d2);
            return dt.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
          };
          const lines: string[] = [];
          if (earlyBird) lines.push(`Early Bird: ${fmtDate(earlyBird)}`);
          if (final) lines.push(`Final Cutoff: ${fmtDate(final)}`);
          const idx = merged.importantInfo.findIndex((i) =>
            i.title.toLowerCase().includes("registration deadline"),
          );
          if (idx >= 0) {
            merged.importantInfo = [...merged.importantInfo];
            merged.importantInfo[idx] = { ...merged.importantInfo[idx], content: lines.join("\n") };
          }
        }
      }
    }

    // Always store structured deadline data for the form to read back
    if (d.registrationDeadlines) {
      merged.registrationDeadlines = {
        earlyBird: d.registrationDeadlines.earlyBird || undefined,
        final: d.registrationDeadlines.final || "",
      };
    }
    if (d.accessCode !== undefined) merged.accessCode = d.accessCode;
    if (d.formFields && d.formFields.length > 0) merged.formFields = d.formFields;
    if (d.shopItems && d.shopItems.length > 0) merged.shopItems = d.shopItems;
    if (d.relationshipOptions && d.relationshipOptions.length > 0) merged.relationshipOptions = d.relationshipOptions;
    if (d.tshirtSizes && d.tshirtSizes.length > 0) merged.tshirtSizes = d.tshirtSizes;
  }

  // Gallery config
  if (config.gallery) {
    merged.gallery = config.gallery;
  }

  return merged;
}
