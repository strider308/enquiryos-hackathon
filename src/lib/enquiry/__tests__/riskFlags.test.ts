import { describe, expect, it } from "vitest";
import { detectRiskFlags } from "../riskFlags";

describe("risk flags", () => {
  it("flags medical, payment, sensitive, and high-promise language for owner review", () => {
    const flags = detectRiskFlags("I paid by card and you guaranteed medicine would stop my pain");
    expect(flags.map((flag) => flag.id)).toEqual(["medical-advice", "payment-complaint", "sensitive-data", "high-promise"]);
    expect(flags.every((flag) => flag.ownerReviewRequired)).toBe(true);
  });
});
