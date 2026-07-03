import type { DemoEnquiry } from "./types";

export const approvalQueueLabels = {
  readyReview: "Ready for review",
  riskReview: "Risk review required",
  missingInfo: "Missing info needed",
  readySend: "Ready to send",
  followUpDue: "Follow-up due",
  approvedToday: "Approved today",
} as const;

export function groupApprovalQueues(enquiries: DemoEnquiry[]) {
  return {
    readyReview: enquiries.filter((item) => ["New", "Drafted"].includes(item.status)),
    riskReview: enquiries.filter((item) => item.riskFlags.some((flag) => flag.ownerReviewRequired)),
    missingInfo: enquiries.filter((item) => item.intent === "booking" && !/\b(date|today|tomorrow|monday|tuesday|wednesday|thursday|friday|saturday|sunday|\d{1,2}\s+\w+)\b/i.test(item.message)),
    readySend: enquiries.filter((item) => item.status === "Qualified" && !item.approvedReply),
    followUpDue: enquiries.filter((item) => ["hot", "warm"].includes(item.quality) && item.responseDelayMinutes > 60 && !["Closed", "Spam"].includes(item.status)),
    approvedToday: enquiries.filter((item) => Boolean(item.approvedReply)),
  };
}
