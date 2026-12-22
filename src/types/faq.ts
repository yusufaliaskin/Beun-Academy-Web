export type FaqCategoryId =
  | 'about'
  | 'android_install'
  | 'ios_ipad'
  | 'desktop'
  | 'account'
  | 'support';

export interface FaqCategory {
  id: FaqCategoryId;
  label: string;
  description: string;
  order: number;
}

export interface FaqItem {
  id: string;
  categoryId: FaqCategoryId;
  question: string;
  answer: string;
  keywords: string[];
  order: number;
  verified: boolean;
  relatedRoute?: string;
}
