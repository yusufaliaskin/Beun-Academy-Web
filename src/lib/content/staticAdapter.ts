import {
  aboutContent,
  downloads,
  faqCategories,
  faqItems,
  featureCategories,
  features,
  legalDocuments,
  newsConfig,
  newsItems,
  releases,
  screens,
  siteConfig,
} from '../../data';
import type { ContentRepository } from './ContentRepository';
import { filterFaqItems, filterNewsItems } from './search';

/**
 * Static code-managed v1 adapter implementing ContentRepository.
 * Returns cloned arrays/objects so UI code cannot accidentally mutate source data.
 */
export const staticContentRepository: ContentRepository = {
  async getSiteConfig() {
    return {
      ...siteConfig,
      navigation: siteConfig.navigation.map((item) => ({ ...item })),
    };
  },

  async getDownloads(opts = {}) {
    return downloads
      .filter((entry) => {
        if (opts.group && entry.group !== opts.group) return false;
        if (opts.platform && entry.id !== opts.platform) return false;
        return true;
      })
      .map((entry) => ({
        ...entry,
        systemRequirements: entry.systemRequirements
          ? entry.systemRequirements.map((req) => ({ ...req }))
          : null,
      }));
  },

  async getReleases(opts = {}) {
    const list = opts.platform
      ? releases.filter((release) => release.platform === opts.platform)
      : releases;
    return list.map((release) => ({
      ...release,
      releaseNotes: [...release.releaseNotes],
      installSteps: release.installSteps.map((step) => ({ ...step })),
      updateGuide: release.updateGuide
        ? {
            ...release.updateGuide,
            steps: release.updateGuide.steps.map((step) => ({ ...step })),
          }
        : null,
    }));
  },

  async getLatestRelease(platform) {
    const matches = await this.getReleases({ platform });
    return matches.find((item) => item.status === 'available') ?? matches[0] ?? null;
  },

  async getFeatureCategories() {
    return [...featureCategories]
      .sort((a, b) => a.order - b.order)
      .map((category) => ({ ...category }));
  },

  async getFeatures(opts = {}) {
    return features
      .filter((feature) => {
        if (!opts.includeUnverified && !feature.verified) return false;
        if (!opts.includeDisabled && !feature.enabled) return false;
        if (opts.categoryId && feature.categoryId !== opts.categoryId) return false;
        if (opts.highlightOnly && !feature.highlightOnHome) return false;
        return true;
      })
      .sort((a, b) => a.order - b.order)
      .map((feature) => ({
        ...feature,
        details: [...feature.details],
      }));
  },

  async getNews(opts = {}) {
    const allowDemo = opts.includeDemo ?? newsConfig.showDemoItems;
    return {
      items: filterNewsItems(newsItems, {
        category: opts.category,
        showDemoItems: allowDemo,
        limit: opts.limit,
      }).map((item) => ({
        ...item,
        content: [...item.content],
        tags: [...item.tags],
      })),
      emptyState: { ...newsConfig.emptyState },
    };
  },

  async getNewsBySlug(slug, opts = {}) {
    const allowDemo = opts.includeDemo ?? newsConfig.showDemoItems;
    const match = filterNewsItems(newsItems, { showDemoItems: allowDemo }).find(
      (item) => item.slug === slug,
    );
    if (!match) return null;
    return {
      ...match,
      content: [...match.content],
      tags: [...match.tags],
    };
  },

  async getFaqCategories() {
    return [...faqCategories]
      .sort((a, b) => a.order - b.order)
      .map((category) => ({ ...category }));
  },

  async getFaqItems(opts = {}) {
    return filterFaqItems(faqItems, opts).map((item) => ({
      ...item,
      keywords: [...item.keywords],
    }));
  },

  async getLegalDocument(docId) {
    const doc = legalDocuments[docId];
    return {
      ...doc,
      sections: doc.sections.map((section) => ({
        ...section,
        paragraphs: [...section.paragraphs],
        bullets: section.bullets ? [...section.bullets] : undefined,
      })),
    };
  },

  async getAboutContent() {
    return {
      ...aboutContent,
      principles: aboutContent.principles.map((principle) => ({ ...principle })),
      transparencyNotes: [...aboutContent.transparencyNotes],
      targetAudience: [...aboutContent.targetAudience],
      contactCta: { ...aboutContent.contactCta },
    };
  },

  async getScreens(opts = {}) {
    return screens
      .filter((screen) => (!opts.platform ? true : screen.platform === opts.platform))
      .sort((a, b) => a.order - b.order)
      .map((screen) => ({
        ...screen,
        highlights: [...screen.highlights],
      }));
  },
};
