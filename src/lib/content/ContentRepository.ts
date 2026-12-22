import type {
  AboutContent,
  DownloadGroup,
  DownloadPlatformId,
  EmptyStateCopy,
  FaqCategory,
  FaqCategoryId,
  FaqItem,
  FeatureCategory,
  FeatureCategoryId,
  FeatureItem,
  LegalDocId,
  LegalDocument,
  NewsCategory,
  NewsItem,
  PlatformDownloadEntry,
  PlatformId,
  ReleaseRecord,
  ScreenItem,
  ScreenPlatform,
  SiteConfig,
} from '../../types';

export interface GetDownloadsOptions {
  group?: DownloadGroup;
  platform?: DownloadPlatformId;
}

export interface GetReleasesOptions {
  platform?: PlatformId;
}

export interface GetFeaturesOptions {
  categoryId?: FeatureCategoryId;
  highlightOnly?: boolean;
  includeUnverified?: boolean;
  includeDisabled?: boolean;
}

export interface GetNewsOptions {
  category?: NewsCategory;
  includeDemo?: boolean;
  limit?: number;
}

export interface NewsResult {
  items: NewsItem[];
  emptyState: EmptyStateCopy;
}

export interface GetFaqItemsOptions {
  categoryId?: FaqCategoryId;
  query?: string;
  includeUnverified?: boolean;
}

export interface GetScreensOptions {
  platform?: ScreenPlatform;
}

/**
 * Abstraction boundary between UI components and the underlying content source.
 * v1 uses `staticAdapter` (code-managed TypeScript data).
 * A future Admin Panel / CMS can plug in via `apiAdapter` without modifying UI components.
 */
export interface ContentRepository {
  getSiteConfig(): Promise<SiteConfig>;
  getDownloads(opts?: GetDownloadsOptions): Promise<PlatformDownloadEntry[]>;
  getReleases(opts?: GetReleasesOptions): Promise<ReleaseRecord[]>;
  getLatestRelease(platform: PlatformId): Promise<ReleaseRecord | null>;
  getFeatureCategories(): Promise<FeatureCategory[]>;
  getFeatures(opts?: GetFeaturesOptions): Promise<FeatureItem[]>;
  getNews(opts?: GetNewsOptions): Promise<NewsResult>;
  getNewsBySlug(slug: string, opts?: { includeDemo?: boolean }): Promise<NewsItem | null>;
  getFaqCategories(): Promise<FaqCategory[]>;
  getFaqItems(opts?: GetFaqItemsOptions): Promise<FaqItem[]>;
  getLegalDocument(docId: LegalDocId): Promise<LegalDocument>;
  getAboutContent(): Promise<AboutContent>;
  getScreens(opts?: GetScreensOptions): Promise<ScreenItem[]>;
}
