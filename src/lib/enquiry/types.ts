export type Channel = "Instagram" | "WhatsApp" | "Website" | "Email" | "Phone";
export type Urgency = "Low" | "Medium" | "High";
export type Intent = "pricing" | "booking" | "availability" | "complaint" | "product_question" | "follow_up" | "spam" | "general";
export type LeadQuality = "hot" | "warm" | "cold" | "unknown";
export type EnquiryStatus = "New" | "Drafted" | "Qualified" | "Needs Human" | "Closed" | "Spam";

export interface EnquiryInput {
  customerName: string;
  channel: Channel;
  message: string;
  urgency: Urgency;
  budgetTimeline?: string;
}

export interface Classification {
  intent: Intent;
  leadQuality: LeadQuality;
  urgency: Urgency;
  missingInfo: string[];
  suggestedNextAction: string;
}

export interface BusinessProfile {
  name: string;
  service: string;
  tone: "friendly" | "professional";
}

export interface DemoEnquiry {
  id: string;
  name: string;
  channel: Channel;
  intent: Intent;
  quality: LeadQuality;
  urgency: Urgency;
  status: EnquiryStatus;
}
