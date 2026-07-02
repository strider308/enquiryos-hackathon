import { describe, expect, it } from "vitest";
import { classifyEnquiry } from "../classifier";
import { generateReplyDraft } from "../replyDraft";
import type { EnquiryInput } from "../types";

const enquiry = (message: string, overrides: Partial<EnquiryInput> = {}): EnquiryInput => ({
  customerName: "Sam",
  channel: "WhatsApp",
  message,
  urgency: "Medium",
  budgetTimeline: "",
  ...overrides,
});

describe("enquiry classification", () => {
  it("classifies pricing enquiries as warm", () => {
    expect(classifyEnquiry(enquiry("What is the price for your service?"))).toMatchObject({ intent: "pricing", leadQuality: "warm" });
  });

  it("classifies booking enquiries with a timeline as hot", () => {
    expect(classifyEnquiry(enquiry("I want to book an appointment", { budgetTimeline: "This Friday" }))).toMatchObject({ intent: "booking", leadQuality: "hot" });
  });

  it("classifies complaints", () => {
    expect(classifyEnquiry(enquiry("I need a refund after this bad experience"))).toMatchObject({ intent: "complaint" });
  });

  it("classifies promotional links and nonsense as spam", () => {
    expect(classifyEnquiry(enquiry("Click here for free money https://bad.example"))).toMatchObject({ intent: "spam", leadQuality: "unknown" });
    expect(classifyEnquiry(enquiry("asdf asdf"))).toMatchObject({ intent: "spam" });
  });

  it("generates an intent-aware reply draft", () => {
    const input = enquiry("Can I get your pricing?", { budgetTimeline: "Next month" });
    const classification = classifyEnquiry(input);
    expect(generateReplyDraft(input, classification, { name: "Juniper Studio", service: "Design", tone: "friendly" })).toContain("help with pricing");
  });

  it("asks for missing information", () => {
    const input = enquiry("I want to buy a service");
    const classification = classifyEnquiry(input);
    expect(classification.missingInfo).toContain("budget or timeline");
    expect(generateReplyDraft(input, classification, { name: "Juniper Studio", service: "Design", tone: "friendly" })).toContain("Could you share");
  });
});
