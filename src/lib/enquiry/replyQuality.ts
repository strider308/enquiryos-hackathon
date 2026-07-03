import type { DemoEnquiry } from "./types";

export interface ReplyQuality {
  score: number;
  reasons: string[];
}

export function scoreReplyQuality(enquiry: DemoEnquiry, reply = enquiry.ownerEdit || enquiry.draftReply): ReplyQuality {
  const checks = [
    { pass: new RegExp(`\\b(hi|hello|thanks?|thank you)\\b`, "i").test(reply), points: 20, reason: "Acknowledges the customer clearly." },
    { pass: reply.length >= 45, points: 20, reason: `Provides a direct ${enquiry.intent.replace("_", " ")} response.` },
    { pass: enquiry.intent !== "booking" || /\?|date|time|slot|day/i.test(reply), points: 15, reason: "Captures missing booking or enquiry information." },
    { pass: /\b(reply|book|call|confirm|share|schedule)\b/i.test(reply), points: 20, reason: "Includes a clear next-step CTA." },
    { pass: !enquiry.riskFlags.length || /\b(owner|review|clinician|manager|reception|cannot provide|do not share)\b/i.test(reply), points: 15, reason: "Respects owner-review and risk controls." },
    { pass: !/\b(guaranteed|promise|assured result)\b/i.test(reply), points: 10, reason: "Avoids unsupported promises." },
  ];
  return { score: checks.reduce((total, check) => total + (check.pass ? check.points : 0), 0), reasons: checks.filter((check) => check.pass).map((check) => check.reason).slice(0, 5) };
}
