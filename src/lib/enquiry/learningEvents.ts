import type { DemoEnquiry, LearningEvent } from "./types";

export function createLearningEvent(enquiry: DemoEnquiry, afterText: string): LearningEvent | null {
  const beforeText = enquiry.draftReply.trim();
  const edited = afterText.trim();
  if (!edited || edited === beforeText) return null;

  const pattern = /(price|₹|\$|cost|quote)/i.test(edited) && /\b(book|schedule|reply|call)\b/i.test(edited)
    ? "Owner prefers price-transparent replies with a direct booking CTA."
    : edited.length < beforeText.length
      ? "Owner prefers shorter, more direct replies."
      : "Owner adds business-specific context before approval.";

  return {
    id: `learning-${enquiry.id}-${Date.now()}`,
    businessId: enquiry.businessId,
    enquiryId: enquiry.id,
    pattern,
    beforeText,
    afterText: edited,
    impact: "Future demo drafts can mirror this owner-approved preference.",
    createdAt: new Date().toISOString(),
  };
}
