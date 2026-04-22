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

// --- Sub-Schedule Time Slot ---
export const timeSlotSchema = z.object({
  time: z.string().min(1, "Time is required"),
  title: z.string().min(1, "Title is required"),
});
export type TTimeSlot = z.infer<typeof timeSlotSchema>;
export const timeSlotDefault: TTimeSlot = { time: "", title: "" };

// --- Schedule Activity ---
export const activitySchema = z.object({
  timeRange: z.string().min(1, "Time range is required"),
  durationLabel: z.string().optional(),
  title: z.string().min(1, "Activity title is required"),
  description: z.string().optional(),
  locationName: z.string().optional(),
  features: z.array(z.string()),
  whatToBring: z.array(z.string()),
  subSchedule: z.array(timeSlotSchema),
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
  subSchedule: [],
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

// --- Donation Tier ---
export const donationTierSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Tier name is required"),
  emoji: z.string(),
  minAmount: z.coerce.number().min(0),
  description: z.string(),
  color: z.string(),
});
export type TDonationTier = z.infer<typeof donationTierSchema>;
export const donationTierDefault: TDonationTier = {
  id: "",
  name: "",
  emoji: "⭐",
  minAmount: 0,
  description: "",
  color: "#f3e8ff",
};

// --- Important Info ---
export const importantInfoSchema = z.object({
  title: z.string().min(1),
  content: z.string().min(1),
  type: z.enum(["info", "success", "warning"]).optional(),
  color: z.string().optional(),
});
export type TImportantInfo = z.infer<typeof importantInfoSchema>;
export const importantInfoDefault: TImportantInfo = {
  title: "",
  content: "",
  color: "#dbeafe",
};

// --- Custom Registration Form Field ---
export const formFieldTypeOptions = ["Short Textfield", "Long Textfield", "Dropdown"] as const;

export const formFieldSchema = z.object({
  type: z.enum(formFieldTypeOptions),
  label: z.string(),
  required: z.boolean(),
  options: z.array(z.object({ option: z.string() })),
});
export type TFormField = z.infer<typeof formFieldSchema>;
export const formFieldDefault: TFormField = {
  type: "Short Textfield",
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
  enterEventDate: z.date().optional(),

  // Tab 2: Venue & Schedule
  locations: z.array(locationSchema),
  accommodation: z.object({
    enabled: z.boolean(),
    description: z.string(),
    contact: z.string(),
  }),
  schedule: z.array(scheduleDaySchema),

  // Tab 3: Tickets & Donations
  ticketTiers: z.array(ticketTierSchema),
  donationTiers: z.array(donationTierSchema),
  donationsEnabled: z.boolean(),
  showDonorAmounts: z.boolean(),
  donorMessages: z.boolean(),
  shopCampaignIds: z.array(z.string()),
  shopSubtitle: z.string(),

  // Tab 4: Landing Page
  heroImage: z.string(),
  primaryColor: z.string(),
  secondaryColor: z.string(),
  accentColor: z.string(),
  heroGradient: z.string(),
  stats: z.array(statSchema),
  importantInfo: z.array(importantInfoSchema),
  whatsIncluded: z.array(z.string()),
  contactEmail: z.string(),
  contactPhone: z.string(),

  // Tab 4: Landing Page — Photo Gallery section
  galleryEnabled: z.boolean(),
  galleryId: z.string(),
  galleryDisplayTitle: z.string(),
  gallerySubtitle: z.string(),
  galleryPosition: z.enum(["before", "after"]),
  galleryRelativeTo: z.enum(["hero", "content"]),
  galleryLayout: z.enum(["grid", "masonry", "carousel"]),
  galleryAutoplay: z.boolean(),
  gallerySpeed: z.coerce.number(),
  galleryBatchSize: z.coerce.number().min(1).max(24),
  galleryTransition: z.enum(["fade", "slide", "none"]),
  galleryMobileLayout: z.enum(["photo-wall", "carousel"]),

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
  logo: z.string(),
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
  enterEventDate: undefined,

  // Tab 2: Venue & Schedule
  locations: [],
  accommodation: { enabled: false, description: "", contact: "" },
  schedule: [],

  // Tab 3: Tickets & Donations
  ticketTiers: [],
  donationTiers: [],
  donationsEnabled: true,
  showDonorAmounts: true,
  donorMessages: true,
  shopCampaignIds: [],
  shopSubtitle: "",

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
  whatsIncluded: [],
  contactEmail: "",
  contactPhone: "",

  // Tab 4: Landing Page — Photo Gallery section
  galleryEnabled: false,
  galleryId: "",
  galleryDisplayTitle: "",
  gallerySubtitle: "",
  galleryPosition: "after" as const,
  galleryRelativeTo: "hero" as const,
  galleryLayout: "grid" as const,
  galleryAutoplay: false,
  gallerySpeed: 5000,
  galleryBatchSize: 6,
  galleryTransition: "fade" as const,
  galleryMobileLayout: "photo-wall" as const,

  // Tab 5: Registration & Access
  registrationDeadlineEarlyBird: "",
  registrationDeadlineFinal: "",
  formFields: [
    { type: "Short Textfield", label: "First Name", required: true, options: [] },
    { type: "Short Textfield", label: "Last Name", required: true, options: [] },
    { type: "Short Textfield", label: "City, State", required: false, options: [] },
    { type: "Dropdown", label: "Relationship", required: false, options: [{ option: "Member" }, { option: "Guest" }] },
    { type: "Dropdown", label: "T-shirt Size", required: true, options: [
      { option: "YS" }, { option: "YM" }, { option: "YL" },
      { option: "S" }, { option: "M" }, { option: "L" },
      { option: "XL" }, { option: "2XL" }, { option: "3XL" },
    ]},
  ],
  accessCode: "",
  tabAccessAttendees: "public",
  tabAccessDonors: "public",
  tabAccessSchedule: "public",
  tabAccessShop: "public",
  seoTitle: "",
  seoDescription: "",
  ogImage: "",
  logo: "",
};
