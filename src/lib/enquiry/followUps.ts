import type { DemoEnquiry } from "./types";

export function recommendFollowUp(enquiry: Pick<DemoEnquiry, "intent" | "quality" | "riskFlags" | "status">): string {
  if (enquiry.status === "Spam" || enquiry.intent === "spam") return "Close as spam; no customer follow-up recommended.";
  if (enquiry.riskFlags.length || enquiry.intent === "complaint") return "Owner review required before a careful human follow-up.";
  if (enquiry.quality === "hot") return "Follow up within 30 minutes with the next booking or quote step.";
  if (enquiry.quality === "warm") return "Follow up within one business day with a clear answer and CTA.";
  return "Close if irrelevant, otherwise ask one concise qualifying question.";
}
