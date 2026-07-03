import { businessTemplates } from "./businessTemplates";
import type { EnquiryStatus } from "./types";

export const demoBusiness = businessTemplates.appointment.business;
export const demoEnquiries = businessTemplates.appointment.enquiries;
export const demoLearningEvents = [businessTemplates.appointment.learningEvent];
export const enquiryStatuses: EnquiryStatus[] = ["New", "Drafted", "Qualified", "Needs Human", "Closed", "Spam"];
