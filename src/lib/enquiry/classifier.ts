import type { Classification, EnquiryInput, Intent } from "./types";

const rules: Array<[Intent, RegExp]> = [
  ["spam", /(https?:\/\/\S+.*https?:\/\/|free money|crypto giveaway|click here|asdf|lorem ipsum)/i],
  ["complaint", /\b(angry|refund|complaint|bad)\b/i],
  ["booking", /\b(book|appointment|schedule)\w*\b/i],
  ["pricing", /\b(price|cost|rate|pricing|quote)\w*\b/i],
  ["availability", /\b(available|open|timing|hours)\w*\b/i],
  ["product_question", /\b(buy|product|service)\w*\b/i],
  ["follow_up", /\b(follow up|following up|checking|update)\b/i],
];

export function classifyEnquiry(input: EnquiryInput): Classification {
  const message = input.message.trim();
  const intent = rules.find(([, pattern]) => pattern.test(message))?.[0] ?? (message.split(/\s+/).length < 4 ? "general" : "general");
  const hasTimeline = Boolean(input.budgetTimeline?.trim());
  const leadQuality = intent === "spam" ? "unknown"
    : input.urgency === "High" || (["booking", "pricing"].includes(intent) && hasTimeline) ? "hot"
    : ["pricing", "product_question"].includes(intent) ? "warm"
    : message.split(/\s+/).length < 6 ? "cold"
    : "unknown";
  const missingInfo = intent === "spam" ? []
    : [
        ...(input.customerName.trim() ? [] : ["customer name"]),
        ...(hasTimeline ? [] : ["budget or timeline"]),
        ...(["general", "product_question"].includes(intent) ? ["specific product or service"] : []),
      ];
  const suggestedNextAction: Record<Intent, string> = {
    pricing: "Confirm requirements and share a tailored quote.",
    booking: "Offer the next available appointment.",
    availability: "Confirm opening hours or availability.",
    complaint: "Acknowledge the concern and arrange a prompt review.",
    product_question: "Clarify the requested product or service.",
    follow_up: "Check the existing request and provide an update.",
    spam: "Archive without replying.",
    general: "Ask a concise clarifying question.",
  };

  return { intent, leadQuality, urgency: input.urgency, missingInfo, suggestedNextAction: suggestedNextAction[intent] };
}
