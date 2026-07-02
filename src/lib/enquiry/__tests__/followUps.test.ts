import { describe, expect, it } from "vitest";
import { recommendFollowUp } from "../followUps";
import { demoEnquiries } from "../demoData";

describe("follow-up recommendations", () => {
  it("routes risky messages to owner review", () => {
    expect(recommendFollowUp(demoEnquiries[0])).toContain("Owner review required");
  });

  it("recommends fast follow-up for safe hot leads", () => {
    expect(recommendFollowUp({ ...demoEnquiries[0], riskFlags: [] })).toContain("30 minutes");
  });

  it("closes spam", () => {
    expect(recommendFollowUp({ ...demoEnquiries[0], intent: "spam", status: "Spam" })).toContain("Close as spam");
  });
});
