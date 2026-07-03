import { beforeEach, describe, expect, it, vi } from "vitest";
import { businessTemplates } from "../businessTemplates";
import { buildCustomBusiness, loadCustomBusiness, saveCustomBusiness } from "../customBusinessProfile";

describe("custom business profile", () => {
  beforeEach(() => {
    const values = new Map<string, string>();
    vi.stubGlobal("window", {});
    vi.stubGlobal("localStorage", {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => values.set(key, value),
    });
  });

  it("builds and persists a customized template", () => {
    const business = buildCustomBusiness(businessTemplates.quote, {
      name: "North Star Creative",
      category: "Photography and design",
      services: "Photography, Brand design",
      pricingStyle: "Project ranges",
      bookingStyle: "Scope call",
      tone: "professional",
      preferredCTA: "Share scope and timeline",
      followUpTiming: "Within four hours",
      riskPolicy: "Owner reviews payments and complaints",
    });
    expect(saveCustomBusiness("quote", business)).toBe(true);
    expect(loadCustomBusiness()).toEqual({ templateId: "quote", business });
  });
});
