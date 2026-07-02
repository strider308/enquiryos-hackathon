import { demoEnquiries, enquiryStatuses } from "./demoData";
import type { DemoEnquiry, EnquiryStatus } from "./types";

const key = "enquiryos-demo-enquiries-v1";

function valid(value: unknown): value is DemoEnquiry[] {
  return Array.isArray(value) && value.every((item) =>
    item && typeof item === "object" && "id" in item && "name" in item &&
    "status" in item && enquiryStatuses.includes(item.status as EnquiryStatus));
}

export function loadEnquiries(): DemoEnquiry[] {
  if (typeof window === "undefined") return demoEnquiries;
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(key) ?? "null");
    return valid(saved) ? saved : demoEnquiries;
  } catch {
    return demoEnquiries;
  }
}

export function saveEnquiries(enquiries: DemoEnquiry[]): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(enquiries));
    return true;
  } catch {
    return false;
  }
}

export function addEnquiry(enquiry: DemoEnquiry): boolean {
  return saveEnquiries([enquiry, ...loadEnquiries()]);
}

export function resetEnquiries(): DemoEnquiry[] {
  saveEnquiries(demoEnquiries);
  return demoEnquiries;
}
