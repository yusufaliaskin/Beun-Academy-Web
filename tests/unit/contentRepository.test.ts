import { describe, expect, it } from 'vitest';
import {
  contentRepository,
  filterFaqItems,
  filterNewsItems,
  normalizeTurkishText,
} from '../../src/lib/content';
import { faqItems, newsConfig, siteConfig } from '../../src/data';
import type { FeatureCategoryId, NewsItem } from '../../src/types';

const VERIFIED_APK_URL =
  'https://github.com/yusufaliaskin/BEUNACADEMY/releases/download/v0.1.3/BEUN-Academy-v0.1.3-android.apk';
const VERIFIED_SHA256 =
  'a29e20cdf9f4c957166c8323aa61776cd1c0439f74e23def24681775ccc0243a';
const EXPECTED_FEATURE_CATEGORIES: FeatureCategoryId[] = [
  'catalog',
  'learning_paths',
  'lessons',
  'video',
  'quizzes',
  'progress',
  'wrong_answers',
  'mini_projects',
  'profile',
];
const CANONICAL_ROUTES = [
  '/',
  '/hakkinda',
  '/ozellikler',
  '/uygulama-ekranlari',
  '/indir',
  '/surumler',
  '/haberler',
  '/sss',
  '/destek',
  '/gizlilik',
  '/kullanim-kosullari',
];

describe('contentRepository & Wave 1 6-platform data integrity', () => {
  it('exposes verified Android v0.1.3 as the only published release', async () => {
    const allReleases = await contentRepository.getReleases();
    expect(allReleases).toHaveLength(1);

    const android = await contentRepository.getLatestRelease('android');
    expect(android).not.toBeNull();
    expect(android?.status).toBe('available');
    expect(android?.version).toBe('0.1.3');
    expect(android?.versionCode).toBe(10);
    expect(android?.downloadUrl).toBe(VERIFIED_APK_URL);
    expect(android?.fileSizeBytes).toBe(107636936);
    expect(android?.sha256).toBe(VERIFIED_SHA256);
    expect(android?.sha256Verified).toBe(true);
    expect(android?.installSteps.length).toBeGreaterThanOrEqual(4);
    expect(android?.updateGuide).not.toBeNull();
  });

  it('exposes all 6 platform download slots honestly with zero duplicate URLs', async () => {
    const allDownloads = await contentRepository.getDownloads();
    expect(allDownloads).toHaveLength(6);

    const byId = new Map(allDownloads.map((item) => [item.id, item]));
    expect(byId.get('android')?.status).toBe('available');
    expect(byId.get('android')?.releaseId).toBe('android-v0.1.3');
    expect(byId.get('windows')?.status).toBe('coming_soon');
    expect(byId.get('windows')?.releaseId).toBeNull();

    for (const id of ['iphone', 'ipad', 'macos', 'linux'] as const) {
      expect(byId.get(id)?.status).toBe('not_announced');
      expect(byId.get(id)?.releaseId).toBeNull();
    }

    const mobile = await contentRepository.getDownloads({ group: 'mobile' });
    expect(mobile.map((d) => d.id)).toEqual(['android', 'iphone', 'ipad']);
    const desktop = await contentRepository.getDownloads({ group: 'desktop' });
    expect(desktop.map((d) => d.id)).toEqual(['windows', 'macos', 'linux']);
  });

  it('keeps admin panel disabled by default, uses official BEUN logo, and publishes all 11 canonical routes', async () => {
    const config = await contentRepository.getSiteConfig();
    expect(config.brand.logoSrc).toBe('/images/brand/beun-logo.svg');
    expect(config.adminPanel.enabled).toBe(false);
    expect(config.adminPanel.url).toBeNull();
    expect(config.contact.supportEmail).toBeNull();
    expect(config.contact.phone).toBeNull();
    expect(config.contact.address).toBeNull();

    const configuredRoutes = new Set(
      [...config.navigation, ...siteConfig.navigation].map((item) => item.to),
    );
    for (const route of CANONICAL_ROUTES) {
      expect(configuredRoutes.has(route)).toBe(true);
    }
  });

  it('suppresses demo news by default and returns zero fake announcements', async () => {
    expect(newsConfig.showDemoItems).toBe(false);
    const result = await contentRepository.getNews();
    expect(result.items).toEqual([]);
    expect(result.emptyState.title.length).toBeGreaterThan(0);

    const sampleNews: NewsItem[] = [
      {
        id: 'demo-1',
        slug: 'demo-1',
        title: 'Demo Duyuru',
        excerpt: 'Demo',
        content: ['Demo'],
        category: 'announcement',
        publishedAt: '2026-12-20',
        updatedAt: null,
        isDemo: true,
        isPublished: true,
        tags: [],
      },
    ];
    expect(filterNewsItems(sampleNews, { showDemoItems: false })).toEqual([]);
    expect(filterNewsItems(sampleNews, { showDemoItems: true })).toHaveLength(1);
  });

  it('includes all 9 verified and enabled feature categories', async () => {
    const items = await contentRepository.getFeatures();
    expect(items).toHaveLength(9);
    const categories = items.map((f) => f.categoryId);
    for (const category of EXPECTED_FEATURE_CATEGORIES) {
      expect(categories).toContain(category);
    }
    expect(items.every((f) => f.verified && f.enabled)).toBe(true);
  });

  it('supports 6 updated FAQ categories and Turkish-aware search', async () => {
    const cats = await contentRepository.getFaqCategories();
    expect(cats.map((c) => c.id)).toEqual([
      'about',
      'android_install',
      'ios_ipad',
      'desktop',
      'account',
      'support',
    ]);

    expect(normalizeTurkishText('İSTANBUL ŞĞÜÖÇ')).toBe('istanbul şğüöç');
    const byUpperI = await contentRepository.getFaqItems({ query: 'İNDİRME' });
    expect(byUpperI.length).toBeGreaterThan(0);

    const byDiacritics = filterFaqItems(faqItems, { query: 'ÖĞRENME' });
    expect(byDiacritics.some((item) => item.categoryId === 'about')).toBe(true);

    const bySoftG = filterFaqItems(faqItems, { query: 'DOĞRULA' });
    expect(
      bySoftG.some((item) => item.id === 'faq-android-size-sha256'),
    ).toBe(true);

    const byCategory = await contentRepository.getFaqItems({
      categoryId: 'ios_ipad',
    });
    expect(byCategory.length).toBe(2);
    expect(byCategory.every((item) => item.categoryId === 'ios_ipad')).toBe(true);
  });

  it('marks legal documents as draft_review_required and screens honestly as mockups', async () => {
    for (const docId of ['privacy', 'terms'] as const) {
      const doc = await contentRepository.getLegalDocument(docId);
      expect(doc.overallStatus).toBe('draft_review_required');
      expect(doc.bannerNotice).toBeTruthy();
      expect(doc.sections.every((s) => s.requiresLegalReview)).toBe(true);
    }

    const screens = await contentRepository.getScreens();
    expect(screens.map((s) => s.tabLabel)).toEqual([
      'Ana Sayfa',
      'Eğitim Kataloğu',
      'Quiz',
      'İlerleme',
    ]);
    expect(
      screens.every((s) => s.isMockup && s.assetType === 'illustrative_mockup'),
    ).toBe(true);
  });
});
