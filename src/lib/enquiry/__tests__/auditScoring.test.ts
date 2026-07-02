import { describe, expect, it } from "vitest";
import { scoreMissedLeads } from "../auditScoring";
import { demoBusiness, demoEnquiries } from "../demoData";

describe("missed-lead audit", () => {
  it("counts leakage and returns recommended fixes", () => {
    const audit = scoreMissedLeads(demoEnquiries, demoBusiness.id);
    expect(audit.unansweredHighIntent).toBeGreaterThan(0);
    expect(audit.overdueFollowUps).toBeGreaterThan(0);
    expect(audit.findings.some((finding) => finding.recommendation.length > 0)).toBe(true);
    expect(audit.score).toBeLessThan(100);
  });
});
