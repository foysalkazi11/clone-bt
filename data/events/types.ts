// Event Landing Page Types
// Designed for flexibility across event types (reunions, conferences, workshops, concerts, etc.)

export interface TicketTier {
  id: string;
  name: string;
  description: string;
  price: number;
  ageRange?: string;
  color: string;
  features: string[];
  popular?: boolean;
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
  type: "info" | "success" | "warning";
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

export interface EventData {
  id: string;
  spaceSlug?: string; // Links to the interior space route (e.g. "meeks-reunion")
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
  theme: EventTheme;
  stats: EventStats[];
  ticketTiers: TicketTier[];
  schedule: ScheduleDay[];
  attendees: Attendee[];
  donors: Donor[];
  shopItems: ShopItem[];
  importantInfo: ImportantInfo[];
  registrationDeadlines?: {
    earlyBird?: string;
    final: string;
  };
  accommodation?: {
    description?: string;
    contact?: string;
  };
  relationshipOptions: string[];
  tshirtSizes: string[];

  // Access control
  accessCode?: string; // Optional code for gated views (e.g., "MFR2026")
  tabAccess: TabAccessConfig; // Per-tab access level
  showDonorAmounts: boolean; // Whether to display donation amounts publicly
}

export type TabId =
  | "overview"
  | "schedule"
  | "tickets"
  | "attendees"
  | "donors"
  | "shop";

export type AttendeeViewMode = "facilitator" | "attendee" | "public";

export interface TicketSelection {
  tierId: string;
  tierName: string;
  quantity: number;
  price: number;
}
