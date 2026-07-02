import { describe, expect, it } from "vitest";
import { demoEnquiries } from "../demoData";
import { createLearningEvent } from "../learningEvents";

describe("learning events", () => {
  it("captures a changed owner reply and explainable pattern", () => {
    const event = createLearningEvent(demoEnquiries[1], "Projects start at ₹75,000. Reply to book a call.");
    expect(event).toMatchObject({
      beforeText: demoEnquiries[1].draftReply,
      afterText: "Projects start at ₹75,000. Reply to book a call.",
      pattern: "Owner prefers price-transparent replies with a direct booking CTA.",
    });
  });

  it("skips unchanged drafts", () => {
    expect(createLearningEvent(demoEnquiries[0], demoEnquiries[0].draftReply)).toBeNull();
  });
});
