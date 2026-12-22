import type { CtaLink, EmptyStateCopy } from './common';

export type NewsCategory = 'release' | 'announcement' | 'maintenance' | 'roadmap';

export interface NewsItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: NewsCategory;
  publishedAt: string;
  updatedAt: string | null;
  isDemo: boolean;
  isPublished: boolean;
  tags: string[];
  cta?: CtaLink;
}

export interface NewsCollectionConfig {
  showDemoItems: boolean;
  emptyState: EmptyStateCopy;
}
