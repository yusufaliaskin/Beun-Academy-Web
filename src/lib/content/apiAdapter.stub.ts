import type { ContentRepository } from './ContentRepository';

export interface ApiAdapterConfig {
  baseUrl: string;
}

/**
 * Future Admin Panel / CMS adapter stub.
 * Intentionally unimplemented in v1 (static-only release, no backend/database).
 * When an Admin Panel API becomes available, implement each method using `fetch`
 * against `config.baseUrl` and select it via `createContentRepository()`.
 */
export function createApiContentRepository(config: ApiAdapterConfig): ContentRepository {
  const notImplemented = (method: string): never => {
    throw new Error(
      `[ContentRepository] API adapter method "${method}" is not enabled in v1 (baseUrl: ${config.baseUrl}).`,
    );
  };

  return {
    getSiteConfig: async () => notImplemented('getSiteConfig'),
    getDownloads: async () => notImplemented('getDownloads'),
    getReleases: async () => notImplemented('getReleases'),
    getLatestRelease: async () => notImplemented('getLatestRelease'),
    getFeatureCategories: async () => notImplemented('getFeatureCategories'),
    getFeatures: async () => notImplemented('getFeatures'),
    getNews: async () => notImplemented('getNews'),
    getNewsBySlug: async () => notImplemented('getNewsBySlug'),
    getFaqCategories: async () => notImplemented('getFaqCategories'),
    getFaqItems: async () => notImplemented('getFaqItems'),
    getLegalDocument: async () => notImplemented('getLegalDocument'),
    getAboutContent: async () => notImplemented('getAboutContent'),
    getScreens: async () => notImplemented('getScreens'),
  };
}
