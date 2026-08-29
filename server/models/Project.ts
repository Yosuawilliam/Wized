import mongoose, { Schema, Document } from 'mongoose';

export interface IProject extends Document {
  title: string;
  client: string;
  category: string; // COMMERCIAL, CONTENT, EVENT, CORPORATE, FILM, DOCUMENTARY, KOL
  tags: string[];
  thumbnail: string;
  videoUrl: string;
  description: string;
  year: string;
  rekorMuri?: boolean;
  featured?: boolean;
  order: number;
}

const ProjectSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    client: { type: String, required: true },
    category: { 
      type: String, 
      required: true,
      enum: ['COMMERCIAL', 'CONTENT', 'EVENT', 'CORPORATE', 'FILM', 'DOCUMENTARY', 'KOL']
    },
    tags: [{ type: String }],
    thumbnail: { type: String, required: true },
    videoUrl: { type: String, default: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    description: { type: String, required: true },
    year: { type: String, default: '2026' },
    rekorMuri: { type: Boolean, default: false },
    featured: { type: Boolean, default: true },
    order: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export default mongoose.model<IProject>('Project', ProjectSchema);
