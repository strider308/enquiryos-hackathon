import { describe, expect, it } from "vitest";
import { groupApprovalQueues } from "../approvalCockpit";
import { verticalDemoPacks } from "../verticalPacks";

describe("owner approval cockpit", () => {
  it("groups real enquiry state into owner queues", () => {
    const queues = groupApprovalQueues(verticalDemoPacks.salon.enquiries);
    expect(queues.readyReview.length).toBeGreaterThan(0);
    expect(queues.riskReview.length).toBeGreaterThan(0);
    expect(queues.followUpDue.length).toBeGreaterThan(0);
    expect(queues.approvedToday.length).toBeGreaterThan(0);
  });
});
