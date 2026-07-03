export type Channel = "Instagram" | "WhatsApp" | "Website" | "Email" | "Phone";
export type Urgency = "Low" | "Medium" | "High";
export type Intent = "pricing" | "booking" | "availability" | "complaint" | "product_question" | "follow_up" | "spam" | "general";
export type LeadQuality = "hot" | "warm" | "cold" | "unknown";
export type EnquiryStatus = "New" | "Drafted" | "Qualified" | "Needs Human" | "Closed" | "Spam";
export type Outcome = "Pending" | "Booked" | "Won" | "Lost" | "No response";
export type RiskSeverity = "low" | "medium" | "high";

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

export interface Business {
  id: string;
  name: string;
  type: string;
  services: string[];
  tone: "friendly" | "professional";
  workingHours: string;
  bookingMethod: string;
  pricingStyle: string;
  preferredCTA: string;
  riskPolicy: string;
  followUpTiming: string;
  commonMissingInformation: string[];
}

export type BusinessProfile = Business;

export interface RiskFlag {
  id: string;
  label: string;
  severity: RiskSeverity;
  reason: string;
  ownerReviewRequired: boolean;
}

export interface Enquiry {
  id: string;
  businessId: string;
  name: string;
  channel: Channel;
  message: string;
  status: EnquiryStatus;
  intent: Intent;
  quality: LeadQuality;
  urgency: Urgency;
  estimatedValue: number;
  createdAt: string;
  responseDelayMinutes: number;
  riskFlags: RiskFlag[];
  draftReply: string;
  ownerEdit: string;
  approvedReply: string;
  followUpRecommendation: string;
  outcome: Outcome;
  matchedRules: string[];
}

export type DemoEnquiry = Enquiry;

export interface LearningEvent {
  id: string;
  businessId: string;
  enquiryId: string;
  pattern: string;
  beforeText: string;
  afterText: string;
  impact: string;
  createdAt: string;
}

export interface AuditFinding {
  id: string;
  businessId: string;
  type: "unanswered_high_intent" | "unclear_pricing" | "missing_booking_slot" | "overdue_follow_up";
  severity: RiskSeverity;
  evidence: string;
  recommendation: string;
}

export interface AuditResult {
  score: number;
  findings: AuditFinding[];
  overdueFollowUps: number;
  unansweredHighIntent: number;
  averageResponseDelay: number;
}

export type BusinessTemplateId = "appointment" | "quote" | "event" | "product-service" | "education" | "local-service";

export interface BusinessTemplate {
  id: BusinessTemplateId;
  label: string;
  examples: string[];
  business: Business;
  commonEnquiries: string[];
  sampleHighIntentEnquiry: string;
  sampleRiskyEnquiry: string;
  enquiries: Enquiry[];
  auditFinding: AuditFinding;
  learningEvent: LearningEvent;
}
