import mongoose, { Schema, Document } from 'mongoose';

export interface IService extends Document {
  code: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  features: string[];
  order: number;
}

const ServiceSchema: Schema = new Schema(
  {
    code: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    subtitle: { type: String, required: true },
    description: { type: String, required: true },
    iconName: { type: String, required: true },
    features: [{ type: String }],
    order: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export default mongoose.model<IService>('Service', ServiceSchema);
