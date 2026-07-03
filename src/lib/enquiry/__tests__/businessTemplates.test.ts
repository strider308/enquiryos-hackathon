import { describe, expect, it } from "vitest";
import { businessTemplates, getBusinessTemplate } from "../businessTemplates";
import { generateReplyDraft } from "../replyDraft";

describe("business templates", () => {
  it("provides six reusable small-business workflow templates", () => {
    expect(Object.keys(businessTemplates)).toEqual(["appointment", "quote", "event", "product-service", "education", "local-service"]);
    for (const id of Object.keys(businessTemplates) as Array<keyof typeof businessTemplates>) {
      const template = getBusinessTemplate(id);
      expect(template.examples.length).toBeGreaterThan(0);
      expect(template.enquiries.some((item) => item.quality === "hot")).toBe(true);
      expect(template.auditFinding.recommendation).toBeTruthy();
    }
  });

  it("defines template-specific missing information", () => {
    expect(businessTemplates.appointment.business.commonMissingInformation).toEqual(["preferred date", "preferred time", "service needed"]);
    expect(businessTemplates.quote.business.commonMissingInformation).toEqual(["scope", "budget", "timeline"]);
    expect(businessTemplates.event.business.commonMissingInformation).toEqual(["event date", "guest count", "package preference"]);
    expect(businessTemplates["local-service"].business.commonMissingInformation).toEqual(["location", "urgency", "issue details"]);
  });

  it.each([
    ["appointment", ["preferred date", "preferred time"]],
    ["quote", ["scope", "budget", "timeline"]],
    ["event", ["event date", "guest count"]],
    ["local-service", ["location", "urgency"]],
  ] as const)("adapts reply requirements for the %s template", (id, expected) => {
    const reply = generateReplyDraft(
      { customerName: "Sam", channel: "Website", message: "Please share the price", urgency: "Medium" },
      { intent: "pricing", leadQuality: "warm", urgency: "Medium", missingInfo: ["budget or timeline"], suggestedNextAction: "Share a quote." },
      businessTemplates[id].business,
    );
    expected.forEach((requirement) => expect(reply).toContain(requirement));
  });
});
