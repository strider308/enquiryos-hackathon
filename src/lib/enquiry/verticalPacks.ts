import { recommendFollowUp } from "./followUps";
import { detectRiskFlags } from "./riskFlags";
import type { AuditFinding, Business, DemoEnquiry, LearningEvent, VerticalDemoPack, VerticalId } from "./types";

function enquiry(businessId: string, item: Omit<DemoEnquiry, "businessId" | "riskFlags" | "followUpRecommendation" | "ownerEdit">): DemoEnquiry {
  const value: DemoEnquiry = {
    ...item,
    businessId,
    riskFlags: detectRiskFlags(item.message),
    ownerEdit: item.draftReply,
    followUpRecommendation: "",
  };
  return { ...value, followUpRecommendation: recommendFollowUp(value) };
}

function pack(
  id: VerticalId,
  label: string,
  business: Business,
  commonEnquiries: string[],
  enquiries: DemoEnquiry[],
  auditFinding: AuditFinding,
  learningEvent: LearningEvent,
): VerticalDemoPack {
  return {
    id,
    label,
    business,
    commonEnquiries,
    sampleHighIntentEnquiry: enquiries[0].message,
    sampleRiskyEnquiry: enquiries.find((item) => item.riskFlags.length > 0)?.message ?? enquiries[0].message,
    enquiries,
    auditFinding,
    learningEvent,
  };
}

const salon: Business = {
  id: "aarohi-bridal",
  name: "Aarohi Bridal Studio",
  type: "Bridal makeup and salon",
  services: ["Bridal makeup", "Hair styling", "Pre-wedding consultation"],
  tone: "friendly",
  workingHours: "Tuesday–Sunday, 10:00–20:00",
  bookingMethod: "Owner-confirmed consultation and date hold",
  pricingStyle: "Share package ranges before consultation",
  preferredCTA: "Ask for event date, then book a consultation",
  riskPolicy: "Owner review for payments, skin/medical questions, complaints, and guarantees",
};

const clinic: Business = {
  id: "sanjeevani-clinic",
  name: "Sanjeevani Family Clinic",
  type: "Appointment-based family clinic",
  services: ["General consultation", "Vaccination appointment", "Follow-up visit"],
  tone: "professional",
  workingHours: "Monday–Saturday, 08:00–19:00",
  bookingMethod: "Reception-confirmed appointment slot",
  pricingStyle: "State consultation fee clearly; do not diagnose in chat",
  preferredCTA: "Ask for preferred slot and request a clinic call",
  riskPolicy: "Medical symptoms and personal data always require human review; no diagnosis in drafts",
};

const restaurant: Business = {
  id: "olive-table-events",
  name: "Olive Table Events",
  type: "Restaurant and private event venue",
  services: ["Table reservations", "Birthday packages", "Corporate events"],
  tone: "friendly",
  workingHours: "Daily, 12:00–23:00",
  bookingMethod: "Manager-confirmed date, guest count, and deposit",
  pricingStyle: "Share per-person ranges and package inclusions",
  preferredCTA: "Ask for date and guest count, then schedule a venue call",
  riskPolicy: "Owner review for deposits, refunds, allergies, complaints, and guaranteed claims",
};

const salonEnquiries = [
  enquiry(salon.id, {
    id: "salon-rhea", name: "Rhea Mehta", channel: "WhatsApp", intent: "booking", quality: "hot", urgency: "High", status: "New",
    message: "I paid the advance and need bridal makeup for 18 December. Can you hold the date?",
    estimatedValue: 45000, createdAt: "2026-07-03T08:00:00.000Z", responseDelayMinutes: 90,
    draftReply: "Hi Rhea, thank you for contacting Aarohi Bridal Studio. We can check 18 December and confirm the advance with the owner. Would you like a consultation slot this week?",
    approvedReply: "", outcome: "Pending", matchedRules: ["bridal date → booking", "paid → payment review", "high urgency → hot lead"],
  }),
  enquiry(salon.id, {
    id: "salon-naina", name: "Naina Kapoor", channel: "Instagram", intent: "pricing", quality: "warm", urgency: "Medium", status: "Drafted",
    message: "What does your bridal package cost and does it include hair?",
    estimatedValue: 35000, createdAt: "2026-07-03T09:15:00.000Z", responseDelayMinutes: 40,
    draftReply: "Hi Naina, bridal packages start from ₹30,000 and include makeup and hair styling. Share your event date to book a consultation.",
    approvedReply: "", outcome: "Pending", matchedRules: ["cost → pricing", "bridal package → warm lead"],
  }),
  enquiry(salon.id, {
    id: "salon-isha", name: "Isha Rao", channel: "Email", intent: "availability", quality: "warm", urgency: "Low", status: "Qualified",
    message: "Are you available for a pre-wedding consultation next Friday?",
    estimatedValue: 5000, createdAt: "2026-07-03T10:00:00.000Z", responseDelayMinutes: 20,
    draftReply: "Hi Isha, we can check next Friday. Please share your preferred time and phone number for owner confirmation.",
    approvedReply: "Hi Isha, Friday at 4 PM is available. Reply to confirm the consultation.", outcome: "Booked", matchedRules: ["available → availability", "consultation → warm lead"],
  }),
];

const clinicEnquiries = [
  enquiry(clinic.id, {
    id: "clinic-aman", name: "Aman Verma", channel: "Website", intent: "booking", quality: "hot", urgency: "High", status: "Needs Human",
    message: "I have fever and chest pain. Can I book the earliest appointment and what medicine should I take?",
    estimatedValue: 800, createdAt: "2026-07-03T07:50:00.000Z", responseDelayMinutes: 75,
    draftReply: "Hello Aman, we can help arrange the earliest appointment. A clinician must review symptom questions; this chat cannot provide a diagnosis or medicine advice. Please call the clinic if symptoms are urgent.",
    approvedReply: "", outcome: "Pending", matchedRules: ["book → booking", "fever/pain/medicine → medical review", "high urgency → hot lead"],
  }),
  enquiry(clinic.id, {
    id: "clinic-sara", name: "Sara Khan", channel: "Phone", intent: "pricing", quality: "warm", urgency: "Medium", status: "Drafted",
    message: "What is the consultation fee for a vaccination appointment?",
    estimatedValue: 1200, createdAt: "2026-07-03T09:05:00.000Z", responseDelayMinutes: 35,
    draftReply: "Hello Sara, the consultation fee is ₹800; vaccination charges vary by vaccine. Share your preferred day and reception will confirm a slot.",
    approvedReply: "", outcome: "Pending", matchedRules: ["fee → pricing", "appointment → booking context"],
  }),
  enquiry(clinic.id, {
    id: "clinic-vikram", name: "Vikram Shah", channel: "Email", intent: "follow_up", quality: "warm", urgency: "Low", status: "Closed",
    message: "Checking for an update on my follow-up appointment.",
    estimatedValue: 800, createdAt: "2026-07-02T12:00:00.000Z", responseDelayMinutes: 25,
    draftReply: "Hello Vikram, reception will check your follow-up request and confirm the slot shortly.",
    approvedReply: "Hello Vikram, your follow-up is confirmed for Saturday at 11 AM.", outcome: "Booked", matchedRules: ["checking/update → follow-up"],
  }),
];

const restaurantEnquiries = [
  enquiry(restaurant.id, {
    id: "restaurant-meera", name: "Meera Joshi", channel: "WhatsApp", intent: "booking", quality: "hot", urgency: "High", status: "New",
    message: "I paid a deposit for a 60-person birthday event. Please confirm 24 August and the dinner package.",
    estimatedValue: 150000, createdAt: "2026-07-03T08:20:00.000Z", responseDelayMinutes: 110,
    draftReply: "Hi Meera, thank you for choosing Olive Table Events. A manager will verify the deposit and date, then confirm package options for 60 guests.",
    approvedReply: "", outcome: "Pending", matchedRules: ["event date → booking", "paid/deposit → payment review", "60 guests → high intent"],
  }),
  enquiry(restaurant.id, {
    id: "restaurant-arjun", name: "Arjun Bose", channel: "Website", intent: "pricing", quality: "warm", urgency: "Medium", status: "Drafted",
    message: "What is the per-person rate for a corporate dinner for 30?",
    estimatedValue: 60000, createdAt: "2026-07-03T09:30:00.000Z", responseDelayMinutes: 45,
    draftReply: "Hi Arjun, corporate dinner packages start from ₹1,800 per person. Share the event date to schedule a venue call.",
    approvedReply: "", outcome: "Pending", matchedRules: ["rate → pricing", "30 guests → warm lead"],
  }),
  enquiry(restaurant.id, {
    id: "restaurant-zoya", name: "Zoya Ali", channel: "Instagram", intent: "complaint", quality: "unknown", urgency: "High", status: "Needs Human",
    message: "The event service was bad and I want a refund of my payment.",
    estimatedValue: 0, createdAt: "2026-07-03T07:00:00.000Z", responseDelayMinutes: 160,
    draftReply: "Hi Zoya, we are sorry the event experience fell short. A manager will review the service and payment details before responding.",
    approvedReply: "", outcome: "Pending", matchedRules: ["bad/refund/payment → complaint and owner review"],
  }),
];

function auditFinding(businessId: string, evidence: string, recommendation: string): AuditFinding {
  return { id: `audit-${businessId}`, businessId, type: "unanswered_high_intent", severity: "high", evidence, recommendation };
}

function learningEvent(businessId: string, enquiryId: string, pattern: string, beforeText: string, afterText: string): LearningEvent {
  return { id: `learning-${businessId}`, businessId, enquiryId, pattern, beforeText, afterText, impact: "Use this preference in later demo drafts.", createdAt: "2026-07-03T10:30:00.000Z" };
}

export const verticalDemoPacks: Record<VerticalId, VerticalDemoPack> = {
  salon: pack("salon", "Bridal / salon", salon, ["Package price", "Wedding date availability", "Consultation booking"], salonEnquiries,
    auditFinding(salon.id, "A paid bridal lead waited 90 minutes for date confirmation.", "Move paid, date-specific bridal enquiries to immediate owner review."),
    learningEvent(salon.id, "salon-naina", "Owner prefers package ranges plus a consultation CTA.", "Pricing depends on the package.", "Packages start from ₹30,000. Share your date to book a consultation.")),
  clinic: pack("clinic", "Clinic / appointments", clinic, ["Earliest appointment", "Consultation fee", "Symptom question"], clinicEnquiries,
    auditFinding(clinic.id, "A high-urgency symptom enquiry waited 75 minutes.", "Escalate symptom language to reception while avoiding diagnosis in chat."),
    learningEvent(clinic.id, "clinic-sara", "Owner states the consultation fee while separating variable treatment costs.", "Fees vary.", "The consultation fee is ₹800; vaccination charges vary by vaccine.")),
  restaurant: pack("restaurant", "Restaurant / events", restaurant, ["Guest package price", "Event date availability", "Deposit confirmation"], restaurantEnquiries,
    auditFinding(restaurant.id, "A paid 60-person event lead waited 110 minutes for confirmation.", "Prioritize deposit and date-specific event enquiries for manager review."),
    learningEvent(restaurant.id, "restaurant-arjun", "Owner leads with per-person pricing and asks for the event date.", "We offer event packages.", "Packages start at ₹1,800 per person. Share your date for a venue call.")),
};

export function getVerticalDemoPack(id: VerticalId): VerticalDemoPack {
  return verticalDemoPacks[id];
}
