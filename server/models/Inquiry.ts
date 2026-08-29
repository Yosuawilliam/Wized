import mongoose, { Schema, Document } from 'mongoose';

export interface IInquiry extends Document {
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
  status: 'NEW' | 'REVIEWED' | 'CONTACTED' | 'ARCHIVED';
  createdAt: Date;
}

const InquirySchema: Schema = new Schema(
  {
    serviceNeeded: { type: String, required: true },
    goal: { type: String, required: true },
    deliverables: [{ type: String }],
    timeline: { type: String, required: true },
    budgetRange: { type: String, required: true },
    projectDetails: { type: String, default: '' },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    company: { type: String, default: '' },
    status: { type: String, enum: ['NEW', 'REVIEWED', 'CONTACTED', 'ARCHIVED'], default: 'NEW' }
  },
  { timestamps: true }
);

export default mongoose.model<IInquiry>('Inquiry', InquirySchema);
