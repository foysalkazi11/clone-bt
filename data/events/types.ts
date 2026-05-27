// Event Landing Page Types
// Designed for flexibility across event types (reunions, conferences, workshops, concerts, etc.)

import type { GalleryEventConfig } from "types/album.types";
import type { ShopCampaign, Product } from "types/product.types";
export type { GalleryEventConfig };

export interface TicketTier {
  id: string;
  name: string;
  description: string;
  price: number;
  ageRange?: string;
  color: string;
  features: string[];
  popular?: boolean;
  /** Max tickets available for this tier. 0 or undefined = unlimited. */
  capacity?: number;
  /** Number of tickets already sold for this tier. */
  sold?: number;
}

export interface TimeSlot {
  time: string;
  title: string;
  description?: string;
}

export interface ScheduleActivity {
  timeRange: string;
  durationLabel: string;
  title: string;
  description: string;
  location?: EventLocation;
  subSchedule?: TimeSlot[];
  whatToBring?: string[];
  features?: string[];
}

export interface ScheduleDay {
  day: number;
  date: string;
  title: string;
  emoji: string;
  color: string; // Tailwind color prefix e.g. "purple", "green", "amber"
  activities: ScheduleActivity[];
}

export interface EventLocation {
  name: string;
  address: string;
  directionsUrl?: string;
}

export interface Attendee {
  id: string;
  name: string;
  ticketType: string;
  city: string;
  branch: string;
  registeredDate: string;
  status: "paid" | "pending" | "cancelled";
  relationship?: string;
  tshirtSize?: string;
  payer?: string; // Name of the person who paid for this attendee
  amount?: number; // Total payment amount (cents converted to dollars)
}

export type FacilitatorSubView = "payers" | "individuals";

export interface DonationTier {
  id: string;
  name: string;        // e.g. "Legacy Donors"
  emoji: string;       // e.g. "🏆"
  minAmount: number;   // e.g. 250
  description?: string; // e.g. "Cornerstone supporters of our family legacy"
  color: string;       // background/accent color
}

export interface Donor {
  id: string;
  name: string;
  amount: number;
  message?: string;
  date: string;
}

export interface ShopItem {
  id: string;
  name: string;
  price: number;
  description?: string;
  sizes?: string[];
  color: string; // background color for placeholder
  icon: string; // emoji for placeholder
}

export interface ImportantInfo {
  title: string;
  content: string;
  details?: string;
  type?: "info" | "success" | "warning"; // legacy — ignored when color is set
  color?: string; // hex background color e.g. "#dbeafe"
}

export interface EventStats {
  label: string;
  value: string | number;
  sublabel?: string;
}

export interface EventTheme {
  primary: string;
  secondary: string;
  accent: string;
  heroGradient: string; // CSS gradient for hero overlay
}

// Per-tab access control — determines which view modes are available
// "public" = anyone, "code" = requires access code, "registered" = requires registration
export type AccessLevel = "public" | "code" | "registered";

export interface TabAccessConfig {
  attendees: AccessLevel;
  donors: AccessLevel;
  schedule?: AccessLevel;
  shop?: AccessLevel;
}

export type EventType = "in-person" | "virtual" | "hybrid";

export interface EventData {
  id: string;
  spaceSlug?: string; // Links to the interior space route (e.g. "meeks-reunion")
  tenantId?: string; // Owning tenant ID — resolved server-side for Connect payment routing
  eventType?: EventType;
  enterEventDate?: string; // ISO date — when virtual/hybrid attendees can enter the space
  name: string;
  tagline: string;
  badge?: string; // e.g. "50th Anniversary Celebration"
  dates: {
    start: string; // ISO date string
    end: string;
  };
  locations: EventLocation[];
  shortLocation?: string;
  heroImage?: string;
  ogImage?: string; // Social sharing preview (1200x630) — falls back to heroImage
  logo?: string; // Event identity mark / favicon (square, ~512x512)
  theme: EventTheme;
  stats: EventStats[];
  ticketTiers: TicketTier[];
  schedule: ScheduleDay[];
  attendees: Attendee[];
  donors: Donor[];
  donationTiers?: DonationTier[];
  shopItems: ShopItem[];
  shopCampaignIds?: string[];   // campaign IDs shown on Swag Shop tab (empty = tab hidden)
  shopSubtitle?: string;        // editable subtitle shown on Swag Shop tab
  shopCampaigns?: ShopCampaign[]; // pre-fetched server-side with API_KEY — avoids auth gap for public visitors
  shopProducts?: Product[];       // pre-fetched server-side with API_KEY — avoids auth gap for public visitors
  spaceId?: string;             // MongoDB _id of the linked space (for product/campaign queries)
  importantInfo: ImportantInfo[];
  registrationDeadlines?: {
    earlyBird?: string;
    final: string;
  };
  accommodation?: {
    description?: string;
    contact?: string;
  };
  formFields?: FormField[];
  relationshipOptions: string[];
  tshirtSizes: string[];
  whatsIncluded?: string[];
  contactEmail?: string;
  contactPhone?: string;

  // Access control
  accessCode?: string; // Optional code for gated views (e.g., "MFR2026")
  tabAccess: TabAccessConfig; // Per-tab access level
  showDonorAmounts: boolean; // Whether to display donation amounts publicly

  // Live stats from backend
  attendeeCount?: number;
  totalDonations?: number;

  // Config metadata — set when configJson is applied from the database
  configUpdatedAt?: string;

  // Photo gallery deployed to this landing page (from configJson.gallery)
  gallery?: GalleryEventConfig;
}

export type TabId =
  | "overview"
  | "schedule"
  | "tickets"
  | "attendees"
  | "donors"
  | "shop";

export type AttendeeViewMode = "facilitator" | "attendee" | "public";

export interface FormField {
  type: "Short Textfield" | "Long Textfield" | "Dropdown";
  label: string;
  required: boolean;
  options: { option: string }[];
}

/** Default registration form fields — used as seed for new events */
export const DEFAULT_FORM_FIELDS: FormField[] = [
  { type: "Short Textfield", label: "First Name", required: true, options: [] },
  { type: "Short Textfield", label: "Last Name", required: true, options: [] },
  { type: "Short Textfield", label: "City, State", required: false, options: [] },
  { type: "Dropdown", label: "Relationship", required: false, options: [{ option: "Member" }, { option: "Guest" }] },
  { type: "Dropdown", label: "T-shirt Size", required: true, options: [
    { option: "YS" }, { option: "YM" }, { option: "YL" },
    { option: "S" }, { option: "M" }, { option: "L" },
    { option: "XL" }, { option: "2XL" }, { option: "3XL" },
  ]},
];

export interface TicketSelection {
  tierId: string;
  tierName: string;
  quantity: number;
  price: number;
}
