import type { RiskFlag } from "./types";

const rules: Array<[string, string, RegExp, RiskFlag["severity"]]> = [
  ["medical-advice", "Medical advice risk", /\b(pain|fever|diagnosis|medicine|symptoms?)\b/i, "high"],
  ["payment-complaint", "Refund or payment complaint", /\b(refund|paid|payment|angry|complaint|bad)\b/i, "high"],
  ["sensitive-data", "Sensitive data risk", /\b(aadhaar|card|address|phone|personal)\b/i, "high"],
  ["high-promise", "High-promise language", /\b(guaranteed|promise|assured result)\b/i, "medium"],
];

export function detectRiskFlags(message: string): RiskFlag[] {
  return rules.flatMap(([id, label, pattern, severity]) => pattern.test(message)
    ? [{ id, label, severity, reason: `Matched risk language: ${message.match(pattern)?.[0]}.`, ownerReviewRequired: true }]
    : []);
}
