import type { Business, BusinessTemplate, BusinessTemplateId } from "./types";

export interface CustomBusinessFields {
  name: string;
  category: string;
  services: string;
  pricingStyle: string;
  bookingStyle: string;
  tone: Business["tone"];
  preferredCTA: string;
  followUpTiming: string;
  riskPolicy: string;
}

const key = "enquiryos-custom-business-v1";

export function buildCustomBusiness(template: BusinessTemplate, fields: CustomBusinessFields): Business {
  return {
    ...template.business,
    id: `custom-${fields.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-") || template.id}`,
    name: fields.name.trim() || "My Demo Business",
    type: fields.category.trim() || template.label,
    services: fields.services.split(",").map((item) => item.trim()).filter(Boolean),
    pricingStyle: fields.pricingStyle.trim() || template.business.pricingStyle,
    bookingMethod: fields.bookingStyle.trim() || template.business.bookingMethod,
    tone: fields.tone,
    preferredCTA: fields.preferredCTA.trim() || template.business.preferredCTA,
    followUpTiming: fields.followUpTiming.trim() || template.business.followUpTiming,
    riskPolicy: fields.riskPolicy.trim() || template.business.riskPolicy,
  };
}

export function saveCustomBusiness(templateId: BusinessTemplateId, business: Business): boolean {
  try {
    localStorage.setItem(key, JSON.stringify({ templateId, business }));
    return true;
  } catch {
    return false;
  }
}

export function loadCustomBusiness(): { templateId: BusinessTemplateId; business: Business } | null {
  if (typeof window === "undefined") return null;
  try {
    return JSON.parse(localStorage.getItem(key) ?? "null");
  } catch {
    return null;
  }
}
