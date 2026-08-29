export interface Project {
  _id: string;
  title: string;
  client: string;
  category: 'COMMERCIAL' | 'CONTENT' | 'EVENT' | 'CORPORATE' | 'FILM' | 'DOCUMENTARY' | 'KOL';
  tags: string[];
  thumbnail: string;
  videoUrl: string;
  description: string;
  year: string;
  rekorMuri?: boolean;
  featured?: boolean;
  order: number;
}
