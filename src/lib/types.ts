export type VideoCategory = 'SHORT_FORM' | 'LONG_FORM';

export interface Project {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  videoUrls?: string[];
  thumbnailUrl: string | null;
  clientName: string;
  category: VideoCategory;
  editingStyle: string | null;
  goals: string | null;
  outcome: string | null;
  projectLabel: string | null;
  quality: string | null;
  order: number;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AdminProjectInput {
  title: string;
  description: string;
  videoUrls: string[];
  clientName: string;
  category: VideoCategory;
  editingStyle: string;
  goals: string;
  outcome: string;
  projectLabel: string;
  quality: string;
  order: number;
  isPublished: boolean;
}
