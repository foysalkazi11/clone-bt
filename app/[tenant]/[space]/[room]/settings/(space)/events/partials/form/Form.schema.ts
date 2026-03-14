import { z } from "zod";

// --- Event Type ---
export const eventTypeOptions = ["in-person", "virtual", "hybrid"] as const;
export type EventType = (typeof eventTypeOptions)[number];

// --- Location ---
export const locationSchema = z.object({
  name: z.string().min(1, "Location name is required"),
  address: z.string().min(1, "Address is required"),
  directionsUrl: z.string().optional(),
});
export type TLocation = z.infer<typeof locationSchema>;
export const locationDefault: TLocation = { name: "", address: "", directionsUrl: "" };

// --- Schedule Activity ---
export const activitySchema = z.object({
  timeRange: z.string().min(1, "Time range is required"),
  durationLabel: z.string().optional(),
  title: z.string().min(1, "Activity title is required"),
  description: z.string().optional(),
  locationName: z.string().optional(),
  features: z.array(z.string()),
  whatToBring: z.array(z.string()),
});
export type TActivity = z.infer<typeof activitySchema>;
export const activityDefault: TActivity = {
  timeRange: "",
  durationLabel: "",
  title: "",
  description: "",
  locationName: "",
  features: [],
  whatToBring: [],
};

// --- Schedule Day ---
export const scheduleDaySchema = z.object({
  day: z.coerce.number().min(1),
  date: z.string(),
  title: z.string().min(1, "Day title is required"),
  emoji: z.string().optional(),
  color: z.string(),
  activities: z.array(activitySchema),
});
export type TScheduleDay = z.infer<typeof scheduleDaySchema>;
export const scheduleDayDefault: TScheduleDay = {
  day: 1,
  date: "",
  title: "",
  emoji: "",
  color: "#7c3aed",
  activities: [],
};

// --- Ticket Tier ---
export const ticketTierSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Tier name is required"),
  description: z.string(),
  price: z.coerce.number().min(0),
  ageRange: z.string().optional(),
  color: z.string(),
  features: z.array(z.string()),
  popular: z.boolean(),
  rooms: z.array(z.string()),
  meetups: z.array(z.string()),
});
export type TTicketTier = z.infer<typeof ticketTierSchema>;
export const ticketTierDefault: TTicketTier = {
  id: "",
  name: "",
  description: "",
  price: 0,
  ageRange: "",
  color: "#7c3aed",
  features: [],
  popular: false,
  rooms: [],
  meetups: [],
};

// --- Important Info ---
export const importantInfoSchema = z.object({
  title: z.string().min(1),
  content: z.string().min(1),
  type: z.enum(["info", "success", "warning"]),
});
export type TImportantInfo = z.infer<typeof importantInfoSchema>;
export const importantInfoDefault: TImportantInfo = {
  title: "",
  content: "",
  type: "info",
};

// --- Custom Registration Form Field ---
export const formFieldSchema = z.object({
  type: z.string(),
  label: z.string(),
  required: z.boolean(),
  options: z.array(z.object({ option: z.string() })),
});
export type TFormField = z.infer<typeof formFieldSchema>;
export const formFieldDefault: TFormField = {
  type: "",
  label: "",
  required: false,
  options: [],
};

// --- Stat ---
export const statSchema = z.object({
  label: z.string(),
  value: z.string(),
});
export type TStat = z.infer<typeof statSchema>;

// --- Full Event Schema ---
export const eventSchema = z.object({
  // Tab 1: Details
  name: z.string().min(1, "Event name is required").max(100),
  tagline: z.string(),
  description: z.string().min(1, "Description is required"),
  badge: z.string(),
  shortLocation: z.string(),
  eventType: z.enum(eventTypeOptions),
  startDate: z.date(),
  endDate: z.date(),

  // Tab 2: Venue & Schedule
  locations: z.array(locationSchema),
  accommodation: z.object({
    enabled: z.boolean(),
    name: z.string(),
    rate: z.string(),
    code: z.string(),
    contact: z.string(),
  }),
  schedule: z.array(scheduleDaySchema),

  // Tab 3: Tickets & Donations
  ticketTiers: z.array(ticketTierSchema),
  donationsEnabled: z.boolean(),
  showDonorAmounts: z.boolean(),
  donorMessages: z.boolean(),

  // Tab 4: Landing Page
  heroImage: z.string(),
  primaryColor: z.string(),
  secondaryColor: z.string(),
  accentColor: z.string(),
  heroGradient: z.string(),
  stats: z.array(statSchema),
  importantInfo: z.array(importantInfoSchema),

  // Tab 5: Registration & Access
  registrationDeadlineEarlyBird: z.string(),
  registrationDeadlineFinal: z.string(),
  formFields: z.array(formFieldSchema),
  accessCode: z.string(),
  tabAccessAttendees: z.enum(["public", "code", "registered"]),
  tabAccessDonors: z.enum(["public", "code", "registered"]),
  tabAccessSchedule: z.enum(["public", "code", "registered"]),
  tabAccessShop: z.enum(["public", "code", "registered"]),
  seoTitle: z.string(),
  seoDescription: z.string(),
  ogImage: z.string(),
});

export type TEvent = z.infer<typeof eventSchema>;

export const eventDefault: TEvent = {
  // Tab 1: Details
  name: "",
  tagline: "",
  description: "",
  badge: "",
  shortLocation: "",
  eventType: "in-person",
  startDate: new Date(),
  endDate: new Date(),

  // Tab 2: Venue & Schedule
  locations: [],
  accommodation: { enabled: false, name: "", rate: "", code: "", contact: "" },
  schedule: [],

  // Tab 3: Tickets & Donations
  ticketTiers: [],
  donationsEnabled: true,
  showDonorAmounts: true,
  donorMessages: true,

  // Tab 4: Landing Page
  heroImage: "",
  primaryColor: "#7c3aed",
  secondaryColor: "#a855f7",
  accentColor: "#fbbf24",
  heroGradient: "linear-gradient(135deg, rgba(124,58,237,0.8), rgba(168,85,247,0.6))",
  stats: [
    { label: "Attendees", value: "#Attending" },
    { label: "Days", value: "#Schedule_days" },
    { label: "Activities", value: "#Activities" },
  ],
  importantInfo: [],

  // Tab 5: Registration & Access
  registrationDeadlineEarlyBird: "",
  registrationDeadlineFinal: "",
  formFields: [],
  accessCode: "",
  tabAccessAttendees: "public",
  tabAccessDonors: "public",
  tabAccessSchedule: "public",
  tabAccessShop: "public",
  seoTitle: "",
  seoDescription: "",
  ogImage: "",
};
