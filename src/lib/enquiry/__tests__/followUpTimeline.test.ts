import { describe, expect, it } from "vitest";
import { buildFollowUpTimeline } from "../followUpTimeline";
import { verticalDemoPacks } from "../verticalPacks";

describe("follow-up timeline", () => {
  it("includes workflow, risk, approval, follow-up, and outcome events", () => {
    const timeline = buildFollowUpTimeline(verticalDemoPacks.clinic.enquiries[0]);
    expect(timeline.map((event) => event.label)).toEqual(["Enquiry received", "Classified", "Draft created", "Owner review required", "Approved", "Follow-up due", "Outcome"]);
  });
});
