import mongoose, { Schema, Document } from 'mongoose';

export interface IEstimate extends Document {
  projectType: string;
  shootingDays: number;
  locationsCount: number;
  vfxLevel: string;
  postProductionTier: string;
  estimatedMinCost: number;
  estimatedMaxCost: number;
  currency: string;
  clientEmail?: string;
  createdAt: Date;
}

const EstimateSchema: Schema = new Schema(
  {
    projectType: { type: String, required: true },
    shootingDays: { type: Number, required: true },
    locationsCount: { type: Number, required: true },
    vfxLevel: { type: String, required: true },
    postProductionTier: { type: String, required: true },
    estimatedMinCost: { type: Number, required: true },
    estimatedMaxCost: { type: Number, required: true },
    currency: { type: String, default: 'IDR' },
    clientEmail: { type: String, default: '' }
  },
  { timestamps: true }
);

export default mongoose.model<IEstimate>('Estimate', EstimateSchema);
