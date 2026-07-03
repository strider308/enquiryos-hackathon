import { beforeEach, describe, expect, it, vi } from "vitest";
import { demoEnquiries } from "../demoData";
import { loadEnquiries, saveEnquiries } from "../store";

describe("demo enquiry storage", () => {
  beforeEach(() => {
    const values = new Map<string, string>();
    vi.stubGlobal("window", {});
    vi.stubGlobal("localStorage", {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => values.set(key, value),
    });
  });

  it("persists status changes and falls back safely from invalid data", () => {
    const updated = [{ ...demoEnquiries[0], status: "Qualified" as const }, ...demoEnquiries.slice(1)];
    expect(saveEnquiries(updated)).toBe(true);
    expect(loadEnquiries()[0].status).toBe("Qualified");
    localStorage.setItem("enquiryos-demo-enquiries-v3-template-appointment", "{bad json");
    expect(loadEnquiries()).toEqual(demoEnquiries);
  });
});
