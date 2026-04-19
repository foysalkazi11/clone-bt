/**
 * SpaceEvent → EventData Mapper
 *
 * Converts the backend SpaceEvent (GraphQL) into the frontend EventData type.
 * Provides sensible defaults for any field the backend hasn't populated yet.
 *
 * As backend extends the SpaceEvent schema (see docs/architecture/SpaceEvent_Schema_Proposal.md),
 * each field here transitions from "default" to "use backend value" — no component changes needed.
 *
 * Priority of data sources (highest wins):
 *   1. localStorage overrides (from settings pages, via useEventConfig hook)
 *   2. Backend SpaceEvent fields (from GraphQL)
 *   3. Defaults defined here
 */

import type {
  EventData,
  EventTheme,
  EventStats,
  TicketTier,
  ScheduleDay,
  Attendee,
  Donor,
  ShopItem,
  ImportantInfo,
  EventLocation,
  TabAccessConfig,
} from "data/events/types";
import type { ShopCampaign, Product } from "types/product.types";
import type { SpaceEvent as GqlSpaceEvent } from "@type/graphql";
import { applyConfigToEvent, type EventLandingConfig } from "utils/eventConfig";

// Default theme when backend hasn't provided one
const DEFAULT_THEME: EventTheme = {
  primary: "#7c3aed",
  secondary: "#a855f7",
  accent: "#fbbf24",
  heroGradient: "linear-gradient(135deg, rgba(124,58,237,0.8), rgba(168,85,247,0.6))",
};

// Default tab access
const DEFAULT_TAB_ACCESS: TabAccessConfig = {
  attendees: "public",
  donors: "public",
};

/**
 * Helper to safely read a field that may not exist yet in the GraphQL response.
 * Backend extensions will add fields over time; until then they'll be undefined.
 */
function getExtendedField<T>(event: GqlSpaceEvent, field: string): T | undefined {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (event as any)[field] as T | undefined;
}

/**
 * Map backend EventTicketType[] to frontend TicketTier[].
 * The backend ticket type is simpler; we fill in display fields with defaults.
 */
function mapTickets(event: GqlSpaceEvent): TicketTier[] {
  if (!event.tickets || event.tickets.length === 0) return [];

  const colors = ["#7c3aed", "#22c55e", "#f59e0b", "#3b82f6", "#f43f5e"];

  return event.tickets.map((t, idx) => ({
    id: t._id,
    name: t.name,
    description: "",
    price: t.price ?? 0,
    color: colors[idx % colors.length],
    features: [],
    popular: idx === 0,
    capacity: t.quantity || undefined,
  }));
}

/**
 * Parse shopDataJson — a JSON string the Lambda embeds on SpaceEvent to avoid
 * type-level auth issues with ShopCampaign/Product (which have no @aws_api_key on the type).
 * Returns { shopCampaigns, shopProducts } or empty object if absent/invalid.
 */
function parseShopDataJson(json: string | undefined): { shopCampaigns?: ShopCampaign[]; shopProducts?: Product[] } {
  if (!json) return {};
  try {
    const parsed = JSON.parse(json) as { campaigns?: ShopCampaign[]; products?: Product[] };
    return {
      shopCampaigns: parsed.campaigns,
      shopProducts: parsed.products,
    };
  } catch {
    return {};
  }
}

/**
 * Map a backend SpaceEvent to the frontend EventData type.
 *
 * Fields follow this pattern:
 *   getExtendedField(event, "fieldName") ?? DEFAULT_VALUE
 *
 * When the backend adds the field, getExtendedField returns the real value.
 * Until then, the default is used. Zero code changes required.
 */
export function mapSpaceEventToEventData(event: GqlSpaceEvent): EventData {
  const now = new Date().toISOString();

  // Base event from GraphQL scalar fields + defaults
  const base: EventData = {
    // --- Core identity ---
    id: event._id,
    spaceSlug: getExtendedField<string>(event, "spaceSlug"),
    name: event.name,
    tagline: getExtendedField<string>(event, "tagline") ?? event.description ?? "",
    badge: getExtendedField<string>(event, "badge"),
    shortLocation: getExtendedField<string>(event, "shortLocation"),
    heroImage: getExtendedField<string>(event, "heroImage"),
    ogImage: getExtendedField<string>(event, "ogImage"),
    logo: getExtendedField<string>(event, "logo"),

    // --- Dates ---
    dates: {
      start: getExtendedField<string>(event, "startDate") ?? event.createdAtStringType ?? now,
      end: getExtendedField<string>(event, "endDate") ?? event.createdAtStringType ?? now,
    },

    // --- Visual ---
    theme: getExtendedField<EventTheme>(event, "theme") ?? DEFAULT_THEME,
    stats: getExtendedField<EventStats[]>(event, "stats") ?? [
      { label: "Attendees", value: "#Attending" },
      { label: "Days", value: "#Schedule_days" },
      { label: "Activities", value: "#Activities" },
    ],

    // --- Content ---
    locations: getExtendedField<EventLocation[]>(event, "locations") ?? [],
    schedule: getExtendedField<ScheduleDay[]>(event, "schedule") ?? [],
    importantInfo: getExtendedField<ImportantInfo[]>(event, "importantInfo") ?? [],
    shopItems: getExtendedField<ShopItem[]>(event, "shopItems") ?? [],
    shopCampaignIds: getExtendedField<string[]>(event, "shopCampaignIds"),
    ...parseShopDataJson(getExtendedField<string>(event, "shopDataJson")),
    spaceId: getExtendedField<string>(event, "spaceId"),

    // --- Tickets ---
    ticketTiers: mapTickets(event),

    // --- People ---
    attendees: getExtendedField<Attendee[]>(event, "attendees") ?? [],
    donors: getExtendedField<Donor[]>(event, "donors") ?? [],

    // --- Logistics ---
    accommodation: getExtendedField(event, "accommodation"),
    registrationDeadlines: getExtendedField(event, "registrationDeadlines"),

    // --- Access control ---
    accessCode: getExtendedField<string>(event, "accessCode"),
    tabAccess: getExtendedField<TabAccessConfig>(event, "tabAccess") ?? DEFAULT_TAB_ACCESS,
    showDonorAmounts: getExtendedField<boolean>(event, "showDonorAmounts") ?? true,

    // --- Form config ---
    relationshipOptions: getExtendedField<string[]>(event, "relationshipOptions") ?? [],
    tshirtSizes: getExtendedField<string[]>(event, "tshirtSizes") ?? ["S", "M", "L", "XL", "2XL"],

    // --- Live stats from backend (undefined = not provided, resolved client-side) ---
    attendeeCount: getExtendedField<number>(event, "attendeeCount"),
    totalDonations: getExtendedField<number>(event, "totalDonations"),
  };

  // Apply configJson if the backend has it — this carries the full event config
  // (theme, schedule, locations, stats, hero, formFields, etc.) in a single field.
  const configJsonStr = getExtendedField<string>(event, "configJson");
  if (configJsonStr) {
    try {
      const config = JSON.parse(configJsonStr) as EventLandingConfig;
      const result = applyConfigToEvent(base, config);
      result.configUpdatedAt = config.updatedAt;
      // Carry tenantId from configJson — used for Stripe Connect payment routing
      if (config.tenantId) {
        result.tenantId = config.tenantId;
      }
      return result;
    } catch {
      // Invalid JSON — fall through to base
    }
  }

  return base;
}

/**
 * Map frontend EventData back to CreateEditSpaceEvent input.
 * Used by settings pages to save to the backend.
 * Only sends fields the backend currently accepts + extended fields as they're added.
 */
export function mapEventDataToInput(data: Partial<EventData>): Record<string, unknown> {
  return {
    // Fields the backend already accepts
    name: data.name,
    description: data.tagline,

    // Extended fields — now accepted by expanded CreateEditSpaceEvent input
    tagline: data.tagline,
    badge: data.badge,
    shortLocation: data.shortLocation,
    heroImage: data.heroImage,
    ogImage: data.ogImage,
    logo: data.logo,
    startDate: data.dates?.start,
    endDate: data.dates?.end,
    theme: data.theme,
    stats: data.stats,
    locations: data.locations,
    schedule: data.schedule,
    accommodation: data.accommodation,
    registrationDeadlines: data.registrationDeadlines,
    accessCode: data.accessCode,
    tabAccess: data.tabAccess,
    showDonorAmounts: data.showDonorAmounts,
    relationshipOptions: data.relationshipOptions,
    tshirtSizes: data.tshirtSizes,

    // Newly supported by backend (CDK schema update)
    ticketTiers: data.ticketTiers?.map((t) => ({
      id: t.id,
      name: t.name,
      description: t.description,
      price: t.price,
      color: t.color,
      features: t.features,
      popular: t.popular,
    })),
    donationTiers: data.donationTiers?.map((t) => ({
      id: t.id,
      name: t.name,
      emoji: t.emoji,
      minAmount: t.minAmount,
      description: t.description,
      color: t.color,
    })),
    shopItems: data.shopItems?.map((s) => ({
      id: s.id,
      name: s.name,
      price: s.price,
      description: s.description,
      color: s.color,
      icon: s.icon,
      sizes: s.sizes,
    })),
  };
}
