import type { EventData } from "./types";
import { DEFAULT_FORM_FIELDS } from "./types";

export const MEEKS_REUNION: EventData = {
  id: "meeks-reunion-2026",
  spaceSlug: "meeks-reunion",
  name: "Meeks Family Reunion 2026",
  tagline: '"Together Again, Stronger Than Ever"',
  badge: "Annual Family Celebration",
  dates: {
    start: "2026-07-17T16:30:00",
    end: "2026-07-19T18:00:00",
  },
  locations: [
    {
      name: "The Church of Jesus Christ of Latter-day Saints",
      address: "11951 Old St Augustine Rd, Jacksonville, FL 32258",
    },
    {
      name: "Camp Blanding",
      address: "5629 FL-16 W, Starke, FL 32091",
    },
    {
      name: "Ben & Kim's Home",
      address: "Address provided to registered attendees",
    },
  ],
  shortLocation: "Jacksonville & Starke, FL",
  theme: {
    primary: "#7c3aed",
    secondary: "#a855f7",
    accent: "#fbbf24",
    heroGradient:
      "linear-gradient(135deg, rgba(124,58,237,0.8), rgba(168,85,247,0.6))",
  },
  stats: [
    { label: "Registered", value: 127 },
    { label: "Of Activities", value: "3 Days" },
    { label: "Legacy", value: "50 Years" },
  ],
  registrationDeadlines: {
    earlyBird: "2026-06-15",
    final: "2026-07-01",
  },
  accommodation: {
    description: "Fairfield Inn & Suites — $109/night with code MEEKS2026",
    contact: "Aunt Margaret",
  },

  // ── Ticket Tiers ──────────────────────────────────────────────
  ticketTiers: [
    {
      id: "adult",
      name: "Adult",
      description: "Ages 18 and up",
      price: 100,
      ageRange: "18+",
      color: "amber",
      popular: true,
      features: [
        "All 3 days of activities",
        "All meals included",
        "Reunion t-shirt",
        "Family photo book",
        "Access to all activities",
      ],
    },
    {
      id: "youth",
      name: "Youth",
      description: "Ages 8-17",
      price: 50,
      ageRange: "8-17",
      color: "blue",
      features: [
        "All 3 days of activities",
        "All meals included",
        "Reunion t-shirt",
        "Youth activities & games",
        "Swimming & sports",
      ],
    },
    {
      id: "child",
      name: "Child",
      description: "Ages 7 and under",
      price: 25,
      ageRange: "Under 8",
      color: "pink",
      features: [
        "All 3 days of activities",
        "All meals included",
        "Reunion t-shirt",
        "Supervised kids activities",
        "Swimming (with guardian)",
      ],
    },
  ],

  // ── Schedule ──────────────────────────────────────────────────
  schedule: [
    {
      day: 1,
      date: "Friday, July 17, 2026",
      title: "Family Fun Night",
      emoji: "🎉",
      color: "purple",
      activities: [
        {
          timeRange: "4:30 PM - 9:30 PM",
          durationLabel: "5 Hours",
          title: "Family Fun Night",
          description:
            "Kick off the reunion weekend with games, fellowship, and dinner! Reconnect with family members you haven't seen in years and meet the newest additions to our family tree.",
          location: {
            name: "The Church of Jesus Christ of Latter-day Saints",
            address: "11951 Old St Augustine Rd, Jacksonville, FL 32258",
          },
          features: [
            "Dinner Provided",
            "Kids Activities",
            "Indoor Facility",
            "All Ages",
          ],
        },
      ],
    },
    {
      day: 2,
      date: "Saturday, July 18, 2026",
      title: "Picnic on the Lake",
      emoji: "🍽️",
      color: "green",
      activities: [
        {
          timeRange: "9:00 AM - 6:00 PM",
          durationLabel: "9 Hours",
          title: "Picnic on the Lake",
          description:
            "Our beloved tradition continues! Enjoy a full day of outdoor fun at beautiful Camp Blanding. Swimming, fishing, games, and our famous potluck feast featuring everyone's favorite family recipes.",
          location: {
            name: "Camp Blanding",
            address: "5629 FL-16 W, Starke, FL 32091",
          },
          subSchedule: [
            { time: "9:00 AM", title: "Gates open, setup begins" },
            { time: "10:00 AM", title: "Swimming opens (lifeguard on duty)" },
            { time: "11:00 AM", title: "Fishing tournament starts" },
            { time: "12:30 PM", title: "Potluck lunch" },
            { time: "2:00 PM", title: "Volleyball & softball games" },
            { time: "3:00 PM", title: "Kids' water balloon fight" },
            { time: "5:00 PM", title: "Family talent show" },
          ],
          whatToBring: [
            "Swimwear & towels",
            "Lawn chairs",
            "Sunscreen & bug spray",
            "Fishing gear (optional)",
            "Potluck dish to share",
            "Water bottles",
          ],
          features: [
            "Potluck Lunch",
            "Lifeguard",
            "Outdoor Games",
            "Talent Show",
          ],
        },
      ],
    },
    {
      day: 3,
      date: "Sunday, July 19, 2026",
      title: "Worship & Farewell",
      emoji: "🥂",
      color: "amber",
      activities: [
        {
          timeRange: "11:00 AM - 1:00 PM",
          durationLabel: "2 Hours",
          title: "Family Worship Service",
          description:
            "Join us for a special worship service celebrating our family's faith and heritage. Uncle Robert will share a message, and we'll honor our family elders with special recognition.",
          location: {
            name: "Ben & Kim's Home",
            address: "Address provided to registered attendees",
          },
          features: ["Indoor Service", "All Ages Welcome"],
        },
        {
          timeRange: "2:00 PM - 6:00 PM",
          durationLabel: "4 Hours",
          title: "Farewell Brunch",
          description:
            "End the weekend on a high note with our farewell brunch! Share final hugs, exchange contact information, and enjoy a delicious spread while we reminisce about the weekend's highlights.",
          subSchedule: [
            {
              time: "2:30 PM",
              title: "Official family photo (don't be late!)",
            },
            { time: "3:00 PM", title: "Slideshow of reunion memories" },
            {
              time: "4:00 PM",
              title: "Family cake cutting ceremony",
            },
            {
              time: "5:00 PM",
              title: "Next year's reunion location announcement",
            },
          ],
          features: ["Brunch Provided", "Family Photo", "Memory Book"],
        },
      ],
    },
  ],

  // ── Attendees ─────────────────────────────────────────────────
  attendees: [
    {
      id: "a1",
      name: "Robert & Margaret Meeks",
      ticketType: "2 Adults",
      city: "Jacksonville, FL",
      branch: "Main Branch",
      registeredDate: "Jan 15, 2026",
      status: "paid",
      relationship: "Grandparents",
    },
    {
      id: "a2",
      name: "Sarah & Mike Johnson",
      ticketType: "2 Adults, 3 Youth",
      city: "Atlanta, GA",
      branch: "Southern Branch",
      registeredDate: "Jan 18, 2026",
      status: "paid",
      relationship: "Cousin",
    },
    {
      id: "a3",
      name: "Marcus & Lisa Thompson",
      ticketType: "2 Adults, 1 Child",
      city: "Orlando, FL",
      branch: "Central Branch",
      registeredDate: "Jan 22, 2026",
      status: "paid",
      relationship: "Uncle & Aunt",
    },
    {
      id: "a4",
      name: "Patricia Williams",
      ticketType: "1 Adult",
      city: "Savannah, GA",
      branch: "Coastal Branch",
      registeredDate: "Jan 25, 2026",
      status: "paid",
      relationship: "Aunt",
    },
    {
      id: "a5",
      name: "David & Jennifer Brown",
      ticketType: "2 Adults, 2 Youth",
      city: "Miami, FL",
      branch: "South Florida",
      registeredDate: "Jan 28, 2026",
      status: "paid",
      relationship: "Cousin",
    },
    {
      id: "a6",
      name: "Charles & Maria Davis",
      ticketType: "2 Adults",
      city: "Tallahassee, FL",
      branch: "Main Branch",
      registeredDate: "Feb 1, 2026",
      status: "paid",
      relationship: "Uncle & Aunt",
    },
    {
      id: "a7",
      name: "James & Linda Wilson",
      ticketType: "2 Adults, 4 Youth",
      city: "Charlotte, NC",
      branch: "Carolina Branch",
      registeredDate: "Feb 3, 2026",
      status: "pending",
      relationship: "Cousin",
    },
    {
      id: "a8",
      name: "Thomas & Betty Anderson",
      ticketType: "2 Adults, 1 Youth",
      city: "Tampa, FL",
      branch: "Gulf Branch",
      registeredDate: "Feb 5, 2026",
      status: "paid",
      relationship: "Cousin",
    },
    {
      id: "a9",
      name: "Angela Robinson",
      ticketType: "1 Adult, 2 Children",
      city: "Jacksonville, FL",
      branch: "Main Branch",
      registeredDate: "Feb 8, 2026",
      status: "paid",
      relationship: "Niece",
    },
    {
      id: "a10",
      name: "Kevin & Denise Harris",
      ticketType: "2 Adults, 3 Youth, 1 Child",
      city: "Birmingham, AL",
      branch: "Alabama Branch",
      registeredDate: "Feb 10, 2026",
      status: "paid",
      relationship: "Cousin",
    },
    {
      id: "a11",
      name: "Raymond & Joyce Clark",
      ticketType: "2 Adults",
      city: "Nashville, TN",
      branch: "Tennessee Branch",
      registeredDate: "Feb 12, 2026",
      status: "paid",
      relationship: "Uncle & Aunt",
    },
    {
      id: "a12",
      name: "Michelle Lewis",
      ticketType: "1 Adult, 1 Youth",
      city: "Gainesville, FL",
      branch: "Central Branch",
      registeredDate: "Feb 14, 2026",
      status: "pending",
      relationship: "Cousin",
    },
    {
      id: "a13",
      name: "George & Sandra Walker",
      ticketType: "2 Adults, 2 Youth, 2 Children",
      city: "Jacksonville, FL",
      branch: "Main Branch",
      registeredDate: "Feb 16, 2026",
      status: "paid",
      relationship: "Brother & Sister-in-law",
    },
    {
      id: "a14",
      name: "Dorothy Hall",
      ticketType: "1 Adult",
      city: "Ocala, FL",
      branch: "Central Branch",
      registeredDate: "Feb 18, 2026",
      status: "paid",
      relationship: "Aunt",
    },
    {
      id: "a15",
      name: "Brian & Tanya Young",
      ticketType: "2 Adults, 1 Youth, 1 Child",
      city: "Columbia, SC",
      branch: "Carolina Branch",
      registeredDate: "Feb 20, 2026",
      status: "paid",
      relationship: "Nephew & Wife",
    },
  ],

  // ── Donation Tiers ──────────────────────────────────────────────
  donationTiers: [
    { id: "dt1", name: "Legacy Donors", emoji: "🏆", minAmount: 250, description: "Cornerstone supporters of our family legacy", color: "#fef9c3" },
    { id: "dt2", name: "Champions", emoji: "⭐", minAmount: 100, description: "Champions of our family reunion", color: "#f3e8ff" },
    { id: "dt3", name: "Friends", emoji: "💙", minAmount: 50, description: "", color: "#eff6ff" },
    { id: "dt4", name: "Supporters", emoji: "🤝", minAmount: 25, description: "", color: "#fef3c7" },
  ],

  // ── Donors ────────────────────────────────────────────────────
  donors: [
    {
      id: "d1",
      name: "Robert & Margaret Meeks",
      amount: 500,
      message: "For the next 50 years of family togetherness!",
      date: "Jan 15, 2026",
    },
    {
      id: "d2",
      name: "Charles Davis",
      amount: 300,
      message: "Proud to support our family tradition",
      date: "Jan 20, 2026",
    },
    {
      id: "d3",
      name: "Sarah Johnson",
      amount: 250,
      message: "Can't wait to see everyone!",
      date: "Jan 25, 2026",
    },
    {
      id: "d4",
      name: "George Walker",
      amount: 200,
      date: "Feb 1, 2026",
    },
    {
      id: "d5",
      name: "Patricia Williams",
      amount: 150,
      message: "In memory of Uncle James",
      date: "Feb 5, 2026",
    },
    {
      id: "d6",
      name: "Raymond Clark",
      amount: 150,
      date: "Feb 8, 2026",
    },
    {
      id: "d7",
      name: "Angela Robinson",
      amount: 100,
      message: "Happy Reunion!",
      date: "Feb 10, 2026",
    },
    {
      id: "d8",
      name: "Kevin Harris",
      amount: 100,
      date: "Feb 12, 2026",
    },
    {
      id: "d9",
      name: "Thomas Anderson",
      amount: 75,
      message: "For the kids' activities fund",
      date: "Feb 15, 2026",
    },
    {
      id: "d10",
      name: "Dorothy Hall",
      amount: 75,
      date: "Feb 18, 2026",
    },
    {
      id: "d11",
      name: "Michelle Lewis",
      amount: 50,
      message: "Love our family!",
      date: "Feb 20, 2026",
    },
    {
      id: "d12",
      name: "Brian Young",
      amount: 50,
      date: "Feb 22, 2026",
    },
  ],

  // ── Shop Items ────────────────────────────────────────────────
  shopItems: [
    {
      id: "s1",
      name: "Reunion T-Shirt (Extra)",
      price: 25,
      description: "Additional t-shirts beyond what's included with registration",
      sizes: ["YS", "YM", "YL", "S", "M", "L", "XL", "2XL", "3XL"],
      color: "#D2691E",
      icon: "👕",
    },
    {
      id: "s2",
      name: "Family Photo Book",
      price: 35,
      description: "Premium hardcover book with reunion memories",
      color: "#8B4513",
      icon: "📖",
    },
    {
      id: "s3",
      name: "Reunion Hoodie",
      price: 45,
      description: "Cozy hoodie with family crest",
      sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
      color: "#228B22",
      icon: "🧥",
    },
    {
      id: "s4",
      name: "Family Tree Poster",
      price: 20,
      description: "24x36 poster of the Meeks family tree",
      color: "#FFD700",
      icon: "🌳",
    },
    {
      id: "s5",
      name: "Reunion Cap",
      price: 18,
      description: "Embroidered baseball cap",
      color: "#4B5563",
      icon: "🧢",
    },
    {
      id: "s6",
      name: "Tote Bag",
      price: 15,
      description: "Canvas tote with reunion logo",
      color: "#92400E",
      icon: "👜",
    },
  ],

  // ── Important Info ────────────────────────────────────────────
  importantInfo: [
    {
      title: "Registration Deadline",
      content: "Early Bird: June 15, 2026\nFinal Cutoff: July 1, 2026",
      details: "Register early to guarantee right t-shirt size!",
      type: "info",
      color: "#dbeafe",
    },
    {
      title: "Hotel Accommodations",
      content: "Fairfield Inn & Suites — $109/night with code MEEKS2026",
      details: "Contact Aunt Margaret",
      type: "success",
      color: "#dcfce7",
    },
  ],

  // ── Form Fields (drives dynamic registration form) ────────────
  formFields: DEFAULT_FORM_FIELDS,

  // ── Legacy Form Options (kept for backward compat) ──────────
  relationshipOptions: [
    "Member",
    "Guest",
  ],
  tshirtSizes: ["YS", "YM", "YL", "S", "M", "L", "XL", "2XL", "3XL"],
  whatsIncluded: ["All meals", "T-shirt & photo book", "All activities"],
  contactEmail: "events@meeksfamily.com",
  contactPhone: "1 (888) 555-1234",

  // ── Access Control ────────────────────────────────────────────
  accessCode: "MFR2026",
  tabAccess: {
    attendees: "code",
    donors: "code",
  },
  showDonorAmounts: false, // amounts visible only after code entry
};

// Lookup helper for server component
const EVENTS: Record<string, EventData> = {
  "meeks-reunion-2026": MEEKS_REUNION,
};

export function getEventData(eventId: string): EventData | undefined {
  // Exact match first, then fall back to first available (dev convenience)
  return EVENTS[eventId] || Object.values(EVENTS)[0];
}
