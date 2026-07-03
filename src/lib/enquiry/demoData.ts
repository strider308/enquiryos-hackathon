import { verticalDemoPacks } from "./verticalPacks";
import type { EnquiryStatus } from "./types";

export const demoBusiness = verticalDemoPacks.salon.business;
export const demoEnquiries = verticalDemoPacks.salon.enquiries;
export const demoLearningEvents = [verticalDemoPacks.salon.learningEvent];
export const enquiryStatuses: EnquiryStatus[] = ["New", "Drafted", "Qualified", "Needs Human", "Closed", "Spam"];
