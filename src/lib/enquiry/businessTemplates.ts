import { recommendFollowUp } from "./followUps";
import { detectRiskFlags } from "./riskFlags";
import type { AuditFinding, Business, BusinessTemplate, BusinessTemplateId, DemoEnquiry, LearningEvent } from "./types";

function makeEnquiry(businessId: string, item: Omit<DemoEnquiry, "businessId" | "riskFlags" | "followUpRecommendation" | "ownerEdit">): DemoEnquiry {
  const value: DemoEnquiry = { ...item, businessId, riskFlags: detectRiskFlags(item.message), ownerEdit: item.draftReply, followUpRecommendation: "" };
  return { ...value, followUpRecommendation: recommendFollowUp(value) };
}

function makeBusiness(id: BusinessTemplateId, label: string, services: string[], overrides: Partial<Business>): Business {
  return {
    id: `template-${id}`,
    name: `Sample ${label} Business`,
    type: label,
    services,
    tone: "friendly",
    workingHours: "Monday–Saturday, 09:00–19:00",
    bookingMethod: "Owner-confirmed next step",
    pricingStyle: "Share a useful range, then confirm requirements",
    preferredCTA: "Reply with the missing details to continue",
    riskPolicy: "Owner review for payments, complaints, sensitive data, medical language, or guarantees",
    followUpTiming: "Hot leads within 30 minutes; warm leads within one business day",
    commonMissingInformation: ["preferred date or timeline", "budget or quantity", "location or delivery details"],
    ...overrides,
  };
}

function sampleEnquiries(business: Business, requirements: string[]): DemoEnquiry[] {
  const prompt = requirements.join(", ");
  return [
    makeEnquiry(business.id, {
      id: `${business.id}-high`, name: "High-intent customer", channel: "WhatsApp", intent: business.id.includes("quote") ? "pricing" : "booking", quality: "hot", urgency: "High", status: "New",
      message: `I paid a deposit and want to proceed this week. Please confirm ${prompt}.`,
      estimatedValue: 50000, createdAt: "2026-07-03T08:00:00.000Z", responseDelayMinutes: 90,
      draftReply: `Hi, thanks for contacting ${business.name}. We can help with the next step after owner review. Please share ${prompt}.`,
      approvedReply: "", outcome: "Pending", matchedRules: ["proceed this week → high intent", "paid → payment review", `${prompt} → missing information`],
    }),
    makeEnquiry(business.id, {
      id: `${business.id}-question`, name: "Pricing customer", channel: "Website", intent: "pricing", quality: "warm", urgency: "Medium", status: "Drafted",
      message: `What is the price and what details do you need for ${business.services[0]}?`,
      estimatedValue: 25000, createdAt: "2026-07-03T09:15:00.000Z", responseDelayMinutes: 40,
      draftReply: `Hi, ${business.pricingStyle}. Please share ${prompt}. ${business.preferredCTA}.`,
      approvedReply: "", outcome: "Pending", matchedRules: ["price → pricing intent", "service question → warm lead"],
    }),
    makeEnquiry(business.id, {
      id: `${business.id}-approved`, name: "Returning customer", channel: "Email", intent: "follow_up", quality: "warm", urgency: "Low", status: "Qualified",
      message: "Following up on my earlier request. Is there an update?",
      estimatedValue: 15000, createdAt: "2026-07-03T10:00:00.000Z", responseDelayMinutes: 20,
      draftReply: `Hi, thanks for following up with ${business.name}. The owner is reviewing your request.`,
      approvedReply: `Hi, your request is ready for the next step. ${business.preferredCTA}.`, outcome: "Booked", matchedRules: ["following up/update → follow-up intent"],
    }),
  ];
}

function makeTemplate(id: BusinessTemplateId, label: string, examples: string[], business: Business): BusinessTemplate {
  const enquiries = sampleEnquiries(business, business.commonMissingInformation);
  const auditFinding: AuditFinding = {
    id: `audit-${id}`,
    businessId: business.id,
    type: "unanswered_high_intent",
    severity: "high",
    evidence: `A high-intent ${label.toLowerCase()} enquiry waited 90 minutes for owner confirmation.`,
    recommendation: `Collect ${business.commonMissingInformation.join(", ")} in the first response and prioritize owner review.`,
  };
  const learningEvent: LearningEvent = {
    id: `learning-${id}`,
    businessId: business.id,
    enquiryId: enquiries[1].id,
    pattern: `Owner prefers ${business.pricingStyle.toLowerCase()} with a direct CTA.`,
    beforeText: "Pricing depends on the request.",
    afterText: `${business.pricingStyle}. ${business.preferredCTA}.`,
    impact: "Use this approved pattern in later demo drafts.",
    createdAt: "2026-07-03T10:30:00.000Z",
  };
  return {
    id,
    label,
    examples,
    business,
    commonEnquiries: ["Pricing question", "Availability or booking question", "Complaint or follow-up"],
    sampleHighIntentEnquiry: enquiries[0].message,
    sampleRiskyEnquiry: enquiries[0].message,
    enquiries,
    auditFinding,
    learningEvent,
  };
}

const appointment = makeBusiness("appointment", "Appointment-based", ["Appointments", "Consultations", "Scheduled services"], {
  bookingMethod: "Confirm a preferred date and time",
  preferredCTA: "Share your preferred date and time",
  commonMissingInformation: ["preferred date", "preferred time", "service needed"],
});
const quote = makeBusiness("quote", "Quote-based", ["Projects", "Custom work", "Professional services"], {
  bookingMethod: "Scope review followed by a quote call",
  preferredCTA: "Share scope, budget, and timeline for a tailored quote",
  commonMissingInformation: ["scope", "budget", "timeline"],
});
const event = makeBusiness("event", "Event / booking", ["Event packages", "Venue or session booking", "Group services"], {
  bookingMethod: "Confirm date, guest count, and package",
  preferredCTA: "Share the date, guest count, and package preference",
  commonMissingInformation: ["event date", "guest count", "package preference"],
});
const productService = makeBusiness("product-service", "Product / service enquiry", ["Products", "Equipment", "Local services"], {
  bookingMethod: "Confirm product or service requirements before order",
  preferredCTA: "Share model, quantity, and delivery location",
  commonMissingInformation: ["model or service", "quantity", "delivery or service location"],
});
const education = makeBusiness("education", "Education / coaching", ["Classes", "Tutoring", "Coaching programs"], {
  bookingMethod: "Match learner needs to a trial or consultation",
  preferredCTA: "Share learner level, goal, and preferred schedule",
  commonMissingInformation: ["learner level", "learning goal", "preferred schedule"],
});
const localService = makeBusiness("local-service", "Local service", ["Repair", "Installation", "On-site support"], {
  bookingMethod: "Confirm location, urgency, and issue before dispatch",
  preferredCTA: "Share location, urgency, and issue details",
  commonMissingInformation: ["location", "urgency", "issue details"],
});

export const businessTemplates: Record<BusinessTemplateId, BusinessTemplate> = {
  appointment: makeTemplate("appointment", "Appointment-based", ["clinic", "salon", "gym", "coaching", "repair service"], appointment),
  quote: makeTemplate("quote", "Quote-based", ["agency", "freelancer", "contractor", "photographer", "decorator"], quote),
  event: makeTemplate("event", "Event / booking", ["restaurant events", "banquet hall", "travel planner", "workshop host"], event),
  "product-service": makeTemplate("product-service", "Product / service", ["retail store", "equipment seller", "local provider"], productService),
  education: makeTemplate("education", "Education / coaching", ["tutor", "test prep", "music class", "skill coach"], education),
  "local-service": makeTemplate("local-service", "Local service", ["plumber", "electrician", "appliance repair", "cleaning"], localService),
};

export function getBusinessTemplate(id: BusinessTemplateId): BusinessTemplate {
  return businessTemplates[id];
}
