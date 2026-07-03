import type { DemoEnquiry } from "./types";

export interface TimelineEvent {
  label: string;
  detail: string;
  complete: boolean;
}

export function buildFollowUpTimeline(enquiry: DemoEnquiry): TimelineEvent[] {
  return [
    { label: "Enquiry received", detail: new Date(enquiry.createdAt).toLocaleString("en-IN"), complete: true },
    { label: "Classified", detail: `${enquiry.intent.replace("_", " ")} · ${enquiry.quality} lead`, complete: true },
    { label: "Draft created", detail: "Deterministic owner-editable reply prepared", complete: true },
    ...(enquiry.riskFlags.length ? [{ label: "Owner review required", detail: `${enquiry.riskFlags.length} risk flag${enquiry.riskFlags.length > 1 ? "s" : ""}`, complete: false }] : []),
    { label: "Approved", detail: enquiry.approvedReply ? "Owner-approved reply recorded locally" : "Awaiting owner approval", complete: Boolean(enquiry.approvedReply) },
    { label: "Follow-up due", detail: enquiry.followUpRecommendation, complete: ["Closed", "Spam"].includes(enquiry.status) },
    { label: "Outcome", detail: enquiry.outcome, complete: enquiry.outcome !== "Pending" },
  ];
}
