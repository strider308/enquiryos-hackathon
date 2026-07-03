import { demoBusiness, demoEnquiries, demoLearningEvents, enquiryStatuses } from "./demoData";
import { recommendFollowUp } from "./followUps";
import { detectRiskFlags } from "./riskFlags";
import type { DemoEnquiry, EnquiryStatus, LearningEvent } from "./types";

const enquiryKey = (businessId: string) => `enquiryos-demo-enquiries-v3-${businessId}`;
const learningKey = (businessId: string) => `enquiryos-demo-learning-v2-${businessId}`;

function normalize(item: Partial<DemoEnquiry> & { id: string; name: string }): DemoEnquiry {
  const message = item.message ?? "Demo enquiry imported from an earlier local session.";
  const enquiry: DemoEnquiry = {
    id: item.id,
    businessId: item.businessId ?? demoBusiness.id,
    name: item.name,
    channel: item.channel ?? "Website",
    message,
    status: enquiryStatuses.includes(item.status as EnquiryStatus) ? item.status as EnquiryStatus : "New",
    intent: item.intent ?? "general",
    quality: item.quality ?? "unknown",
    urgency: item.urgency ?? "Medium",
    estimatedValue: item.estimatedValue ?? 0,
    createdAt: item.createdAt ?? new Date().toISOString(),
    responseDelayMinutes: item.responseDelayMinutes ?? 0,
    riskFlags: item.riskFlags ?? detectRiskFlags(message),
    draftReply: item.draftReply ?? "Thanks for your enquiry. An owner will review it and reply shortly.",
    ownerEdit: item.ownerEdit ?? item.draftReply ?? "",
    approvedReply: item.approvedReply ?? "",
    followUpRecommendation: item.followUpRecommendation ?? "",
    outcome: item.outcome ?? "Pending",
    matchedRules: item.matchedRules ?? ["Earlier demo enquiry → manual review"],
  };
  return { ...enquiry, followUpRecommendation: enquiry.followUpRecommendation || recommendFollowUp(enquiry) };
}

export function loadEnquiries(defaults = demoEnquiries, businessId = demoBusiness.id): DemoEnquiry[] {
  if (typeof window === "undefined") return defaults;
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(enquiryKey(businessId)) ?? "null");
    return Array.isArray(saved) && saved.every((item) => item && typeof item.id === "string" && typeof item.name === "string")
      ? saved.map(normalize)
      : defaults;
  } catch {
    return defaults;
  }
}

export function saveEnquiries(enquiries: DemoEnquiry[], businessId = demoBusiness.id): boolean {
  try {
    localStorage.setItem(enquiryKey(businessId), JSON.stringify(enquiries));
    return true;
  } catch {
    return false;
  }
}

export function addEnquiry(enquiry: DemoEnquiry): boolean {
  const defaults = enquiry.businessId === demoBusiness.id ? demoEnquiries : [];
  return saveEnquiries([enquiry, ...loadEnquiries(defaults, enquiry.businessId)], enquiry.businessId);
}

export function resetEnquiries(defaults = demoEnquiries, learningDefaults = demoLearningEvents, businessId = demoBusiness.id): DemoEnquiry[] {
  saveEnquiries(defaults, businessId);
  saveLearningEvents(learningDefaults, businessId);
  return defaults;
}

export function loadLearningEvents(defaults = demoLearningEvents, businessId = demoBusiness.id): LearningEvent[] {
  if (typeof window === "undefined") return defaults;
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(learningKey(businessId)) ?? "null");
    return Array.isArray(saved) ? saved as LearningEvent[] : defaults;
  } catch {
    return defaults;
  }
}

export function saveLearningEvents(events: LearningEvent[], businessId = demoBusiness.id): boolean {
  try {
    localStorage.setItem(learningKey(businessId), JSON.stringify(events));
    return true;
  } catch {
    return false;
  }
}
