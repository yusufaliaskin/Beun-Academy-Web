export type FeatureCategoryId =
  | 'catalog'
  | 'learning_paths'
  | 'lessons'
  | 'video'
  | 'quizzes'
  | 'progress'
  | 'wrong_answers'
  | 'mini_projects'
  | 'profile';

export interface FeatureCategory {
  id: FeatureCategoryId;
  label: string;
  description: string;
  iconKey: string;
  order: number;
}

export interface FeatureItem {
  id: string;
  categoryId: FeatureCategoryId;
  title: string;
  summary: string;
  details: string[];
  iconKey: string;
  verified: boolean;
  enabled: boolean;
  highlightOnHome: boolean;
  order: number;
}
