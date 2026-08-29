export interface InquiryData {
  serviceNeeded: string;
  goal: string;
  deliverables: string[];
  timeline: string;
  budgetRange: string;
  projectDetails: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
}

export interface Inquiry extends InquiryData {
  _id: string;
  status: 'NEW' | 'REVIEWED' | 'CONTACTED' | 'ARCHIVED';
  createdAt: string;
}
