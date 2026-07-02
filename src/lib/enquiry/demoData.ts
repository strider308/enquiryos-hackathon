import type { BusinessProfile, DemoEnquiry, EnquiryStatus } from "./types";

export const demoBusiness: BusinessProfile = {
  name: "Juniper Studio",
  service: "Brand and website design",
  tone: "friendly",
};

export const enquiryStatuses: EnquiryStatus[] = ["New", "Drafted", "Qualified", "Needs Human", "Closed", "Spam"];

export const demoEnquiries: DemoEnquiry[] = [
  { id: "demo-aisha", name: "Aisha Khan", channel: "WhatsApp", intent: "booking", quality: "hot", urgency: "High", status: "New" },
  { id: "demo-daniel", name: "Daniel Lee", channel: "Website", intent: "pricing", quality: "warm", urgency: "Medium", status: "Qualified" },
  { id: "demo-maya", name: "Maya Patel", channel: "Instagram", intent: "availability", quality: "unknown", urgency: "Low", status: "Needs Human" },
  { id: "demo-noah", name: "Noah Smith", channel: "Email", intent: "product_question", quality: "warm", urgency: "Medium", status: "Closed" },
];
