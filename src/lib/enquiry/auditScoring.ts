import type { AuditFinding, AuditResult, DemoEnquiry } from "./types";

export function scoreMissedLeads(enquiries: DemoEnquiry[], businessId: string): AuditResult {
  const findings: AuditFinding[] = [];
  const unanswered = enquiries.filter((item) => ["hot", "warm"].includes(item.quality) && ["New", "Drafted"].includes(item.status));
  const unclearPricing = enquiries.filter((item) => item.intent === "pricing" && !/₹|\$|\d/.test(item.draftReply));
  const missingSlots = enquiries.filter((item) => item.intent === "booking" && !/\b(date|slot|time|monday|tuesday|wednesday|thursday|friday)\b/i.test(item.message));
  const overdue = enquiries.filter((item) => ["hot", "warm"].includes(item.quality) && item.responseDelayMinutes > 60 && !["Closed", "Spam"].includes(item.status));

  const add = (id: string, type: AuditFinding["type"], severity: AuditFinding["severity"], evidence: string, recommendation: string) =>
    findings.push({ id, businessId, type, severity, evidence, recommendation });

  if (unanswered.length) add("audit-unanswered", "unanswered_high_intent", "high", `${unanswered.length} high-intent enquiries still need a final response.`, "Prioritize hot and warm enquiries in the owner queue.");
  if (unclearPricing.length) add("audit-pricing", "unclear_pricing", "medium", `${unclearPricing.length} pricing enquiries lack a numeric or explicit price answer.`, "Add a price range or explain what is needed for a quote.");
  if (missingSlots.length) add("audit-booking", "missing_booking_slot", "medium", `${missingSlots.length} booking enquiries do not capture a date or slot.`, "Ask for a preferred date and time in the first reply.");
  if (overdue.length) add("audit-overdue", "overdue_follow_up", "high", `${overdue.length} qualified enquiries have waited over 60 minutes.`, "Send the recommended follow-up after owner review.");

  const averageResponseDelay = enquiries.length
    ? Math.round(enquiries.reduce((total, item) => total + item.responseDelayMinutes, 0) / enquiries.length)
    : 0;

  return {
    score: Math.max(0, 100 - unanswered.length * 15 - unclearPricing.length * 8 - missingSlots.length * 8 - overdue.length * 12),
    findings,
    overdueFollowUps: overdue.length,
    unansweredHighIntent: unanswered.length,
    averageResponseDelay,
  };
}
