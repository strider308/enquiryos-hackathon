import { describe, expect, it } from "vitest";
import { groupApprovalQueues } from "../approvalCockpit";
import { businessTemplates } from "../businessTemplates";

describe("owner approval cockpit", () => {
  it("groups real enquiry state into owner queues", () => {
    const queues = groupApprovalQueues(businessTemplates.appointment.enquiries);
    expect(queues.readyReview.length).toBeGreaterThan(0);
    expect(queues.riskReview.length).toBeGreaterThan(0);
    expect(queues.followUpDue.length).toBeGreaterThan(0);
    expect(queues.approvedToday.length).toBeGreaterThan(0);
  });
});
