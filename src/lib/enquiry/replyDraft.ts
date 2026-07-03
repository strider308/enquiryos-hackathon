import type { BusinessProfile, Classification, EnquiryInput } from "./types";

const responses = {
  pricing: "We can help with pricing once we understand the exact requirements.",
  booking: "We would be happy to help arrange a booking.",
  availability: "We can confirm our current availability for you.",
  complaint: "We are sorry this experience fell short, and we want to review it promptly.",
  product_question: "We can help you choose the right option.",
  follow_up: "We will check the status of your request and update you.",
  spam: "No reply recommended.",
  general: "Thanks for getting in touch with us.",
};

export function generateReplyDraft(input: EnquiryInput, classification: Classification, business: Pick<BusinessProfile, "name" | "tone"> & Partial<Pick<BusinessProfile, "commonMissingInformation" | "preferredCTA">>): string {
  if (classification.intent === "spam") return responses.spam;
  const greeting = business.tone === "professional" ? `Hello ${input.customerName},` : `Hi ${input.customerName},`;
  const missingInformation = business.commonMissingInformation?.length ? business.commonMissingInformation : classification.missingInfo;
  const question = classification.missingInfo.length
    ? ` Could you share your ${missingInformation.join(", ")}?`
    : "";
  return `${greeting} thanks for contacting ${business.name}. ${responses[classification.intent]}${question} Reply here and we’ll take the next step with you.`;
}
