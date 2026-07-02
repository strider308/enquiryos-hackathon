import { recommendFollowUp } from "./followUps";
import { detectRiskFlags } from "./riskFlags";
import type { BusinessProfile, DemoEnquiry, EnquiryStatus, LearningEvent } from "./types";

export const demoBusiness: BusinessProfile = {
  id: "juniper-studio",
  name: "Juniper Studio",
  type: "Brand and website design studio",
  services: ["Brand identity", "Website design", "Launch support"],
  tone: "friendly",
  workingHours: "Monday–Friday, 9:00–18:00",
  bookingMethod: "Owner-confirmed discovery call",
  pricingStyle: "Share a useful range, then tailor the quote",
  preferredCTA: "Reply with timeline, then book a discovery call",
  riskPolicy: "Human approval is required for complaints, payments, sensitive data, or high promises",
};

export const enquiryStatuses: EnquiryStatus[] = ["New", "Drafted", "Qualified", "Needs Human", "Closed", "Spam"];

function seed(item: Omit<DemoEnquiry, "businessId" | "riskFlags" | "followUpRecommendation" | "ownerEdit" | "approvedReply">): DemoEnquiry {
  const enquiry: DemoEnquiry = {
    ...item,
    businessId: demoBusiness.id,
    riskFlags: detectRiskFlags(item.message),
    ownerEdit: item.draftReply,
    approvedReply: "",
    followUpRecommendation: "",
  };
  return { ...enquiry, followUpRecommendation: recommendFollowUp(enquiry) };
}

export const demoEnquiries: DemoEnquiry[] = [
  seed({
    id: "demo-aisha", name: "Aisha Khan", channel: "WhatsApp", intent: "booking", quality: "hot", urgency: "High", status: "New",
    message: "I paid the deposit and need to book the earliest website discovery call. Can you confirm a slot?",
    estimatedValue: 75000, createdAt: "2026-07-02T08:10:00.000Z", responseDelayMinutes: 95,
    draftReply: "Hi Aisha, thanks for contacting Juniper Studio. We can confirm your payment and help arrange the earliest discovery call. Which date and time works best for you?",
    outcome: "Pending", matchedRules: ["book → booking intent", "High urgency → hot lead", "paid → payment review"],
  }),
  seed({
    id: "demo-daniel", name: "Daniel Lee", channel: "Website", intent: "pricing", quality: "warm", urgency: "Medium", status: "Qualified",
    message: "What is the price for a brand identity and a five-page website?",
    estimatedValue: 120000, createdAt: "2026-07-02T09:00:00.000Z", responseDelayMinutes: 35,
    draftReply: "Hi Daniel, thanks for contacting Juniper Studio. We can help with pricing once we understand the exact requirements. Could you share your timeline?",
    outcome: "Pending", matchedRules: ["price → pricing intent", "pricing → warm lead"],
  }),
  seed({
    id: "demo-maya", name: "Maya Patel", channel: "Instagram", intent: "complaint", quality: "unknown", urgency: "High", status: "Needs Human",
    message: "I am angry about the bad result and want a refund. I can send my card details.",
    estimatedValue: 0, createdAt: "2026-07-02T07:30:00.000Z", responseDelayMinutes: 180,
    draftReply: "Hi Maya, we are sorry this experience fell short. A studio owner will review the concern and follow up directly. Please do not share card details here.",
    outcome: "Pending", matchedRules: ["angry/refund/bad → complaint intent", "card → sensitive data review"],
  }),
  seed({
    id: "demo-noah", name: "Noah Smith", channel: "Email", intent: "product_question", quality: "warm", urgency: "Medium", status: "Closed",
    message: "Do you provide launch support after the website goes live?",
    estimatedValue: 25000, createdAt: "2026-07-01T14:20:00.000Z", responseDelayMinutes: 20,
    draftReply: "Hi Noah, yes—Juniper Studio offers launch support. Reply with your launch date and we can recommend the right option.",
    outcome: "Won", matchedRules: ["service → product question", "product question → warm lead"],
  }),
];

export const demoLearningEvents: LearningEvent[] = [{
  id: "learning-demo-daniel",
  businessId: demoBusiness.id,
  enquiryId: "demo-daniel",
  pattern: "Owner prefers price-transparent replies with a direct booking CTA.",
  beforeText: "We can share pricing after learning more.",
  afterText: "Brand and website projects start from ₹75,000. Reply with your timeline to book a discovery call.",
  impact: "Future pricing drafts should lead with a range and direct next step.",
  createdAt: "2026-07-02T10:00:00.000Z",
}];
