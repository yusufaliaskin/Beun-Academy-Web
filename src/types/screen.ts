import type { FeatureCategoryId } from './feature';

export type ScreenAssetType = 'real_screenshot' | 'illustrative_mockup';

export type ScreenPlatform = 'android' | 'windows' | 'web';

export type ScreenAspectRatio = '9/19.5' | '16/10' | '4/3';

export interface ScreenItem {
  id: string;
  tabLabel: string;
  title: string;
  caption: string;
  description: string;
  assetType: ScreenAssetType;
  platform: ScreenPlatform;
  imageSrc: string | null;
  imageAlt: string;
  aspectRatio: ScreenAspectRatio;
  badgeLabel: string;
  isMockup: boolean;
  featureCategoryId?: FeatureCategoryId;
  highlights: string[];
  order: number;
}
