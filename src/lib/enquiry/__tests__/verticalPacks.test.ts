import { describe, expect, it } from "vitest";
import { getVerticalDemoPack, verticalDemoPacks } from "../verticalPacks";

describe("vertical demo packs", () => {
  it("provides complete salon, clinic, and restaurant packs", () => {
    expect(Object.keys(verticalDemoPacks)).toEqual(["salon", "clinic", "restaurant"]);
    for (const id of ["salon", "clinic", "restaurant"] as const) {
      const pack = getVerticalDemoPack(id);
      expect(pack.business.services.length).toBeGreaterThan(0);
      expect(pack.enquiries.some((item) => item.quality === "hot")).toBe(true);
      expect(pack.enquiries.some((item) => item.riskFlags.length > 0)).toBe(true);
      expect(pack.auditFinding.recommendation).toBeTruthy();
      expect(pack.learningEvent.pattern).toBeTruthy();
    }
  });
});
