import type { ContentRepository } from './ContentRepository';
import { staticContentRepository } from './staticAdapter';

/**
 * Factory returning the active content repository.
 * v1 always returns `staticContentRepository`.
 * Switch to an API adapter here when a future Admin Panel API is ready.
 */
export function createContentRepository(): ContentRepository {
  return staticContentRepository;
}

export const contentRepository: ContentRepository = createContentRepository();

export type {
  ContentRepository,
  GetDownloadsOptions,
  GetFaqItemsOptions,
  GetFeaturesOptions,
  GetNewsOptions,
  GetReleasesOptions,
  GetScreensOptions,
  NewsResult,
} from './ContentRepository';
export { filterFaqItems, filterNewsItems, normalizeTurkishText } from './search';
export { staticContentRepository } from './staticAdapter';
export { createApiContentRepository } from './apiAdapter.stub';
export type { ApiAdapterConfig } from './apiAdapter.stub';
