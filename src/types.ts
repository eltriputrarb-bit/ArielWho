export type PageId = 'home' | 'gallery' | 'profile';

export type GalleryCategory = 'all' | 'photography' | 'video';

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
  tag: string;
  date: string;
  title: string;
  description: string;
  author: string;
  source?: string;
  specs?: string;
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
  video?: string;
  icon: string;
  visualType: 'photo' | 'video';
}

export interface EducationEntry {
  id: string;
  period: string;
  level: string;
  school: string;
  statusLabel: string;
  statusValue: string;
  icon: string;
  isCurrent?: boolean;
}
