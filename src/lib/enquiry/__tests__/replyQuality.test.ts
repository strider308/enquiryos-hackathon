import { describe, expect, it } from "vitest";
import { scoreReplyQuality } from "../replyQuality";
import { verticalDemoPacks } from "../verticalPacks";

describe("reply quality", () => {
  it("scores visible reply qualities deterministically", () => {
    const result = scoreReplyQuality(verticalDemoPacks.salon.enquiries[0]);
    expect(result.score).toBeGreaterThanOrEqual(70);
    expect(result.reasons.length).toBeGreaterThanOrEqual(3);
  });

  it("penalizes overpromising", () => {
    const enquiry = verticalDemoPacks.restaurant.enquiries[0];
    expect(scoreReplyQuality(enquiry, "Guaranteed result.").score).toBeLessThan(scoreReplyQuality(enquiry).score);
  });
});
