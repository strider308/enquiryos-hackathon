import type { BusinessProfile } from "./types";

export const demoBusiness: BusinessProfile = {
  name: "Juniper Studio",
  service: "Brand and website design",
  tone: "friendly",
};

export const demoEnquiries = [
  { name: "Aisha Khan", channel: "WhatsApp", intent: "Booking", quality: "Hot", urgency: "High", status: "Needs reply" },
  { name: "Daniel Lee", channel: "Website", intent: "Pricing", quality: "Warm", urgency: "Medium", status: "Needs reply" },
  { name: "Maya Patel", channel: "Instagram", intent: "Availability", quality: "Unknown", urgency: "Low", status: "Replied" },
  { name: "Noah Smith", channel: "Email", intent: "Product question", quality: "Warm", urgency: "Medium", status: "Replied" },
];
