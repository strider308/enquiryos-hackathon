import { demoBusiness, demoEnquiries, demoLearningEvents, enquiryStatuses } from "./demoData";
import { recommendFollowUp } from "./followUps";
import { detectRiskFlags } from "./riskFlags";
import type { DemoEnquiry, EnquiryStatus, LearningEvent } from "./types";

const enquiryKey = "enquiryos-demo-enquiries-v2";
const learningKey = "enquiryos-demo-learning-v1";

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

export function loadEnquiries(): DemoEnquiry[] {
  if (typeof window === "undefined") return demoEnquiries;
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(enquiryKey) ?? "null");
    return Array.isArray(saved) && saved.every((item) => item && typeof item.id === "string" && typeof item.name === "string")
      ? saved.map(normalize)
      : demoEnquiries;
  } catch {
    return demoEnquiries;
  }
}

export function saveEnquiries(enquiries: DemoEnquiry[]): boolean {
  try {
    localStorage.setItem(enquiryKey, JSON.stringify(enquiries));
    return true;
  } catch {
    return false;
  }
}

export function addEnquiry(enquiry: DemoEnquiry): boolean {
  return saveEnquiries([enquiry, ...loadEnquiries()]);
}

export function resetEnquiries(): DemoEnquiry[] {
  saveEnquiries(demoEnquiries);
  saveLearningEvents(demoLearningEvents);
  return demoEnquiries;
}

export function loadLearningEvents(): LearningEvent[] {
  if (typeof window === "undefined") return demoLearningEvents;
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(learningKey) ?? "null");
    return Array.isArray(saved) ? saved as LearningEvent[] : demoLearningEvents;
  } catch {
    return demoLearningEvents;
  }
}

export function saveLearningEvents(events: LearningEvent[]): boolean {
  try {
    localStorage.setItem(learningKey, JSON.stringify(events));
    return true;
  } catch {
    return false;
  }
}
