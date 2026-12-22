import type { NewsCollectionConfig, NewsItem } from '../types';

/**
 * News & Announcements collection.
 * No fabricated announcements are published as real in v1.
 * Set `showDemoItems: true` only during explicit design previews if demo entries exist.
 */
export const newsConfig: NewsCollectionConfig = {
  showDemoItems: false,
  emptyState: {
    title: 'Henüz yayınlanmış bir duyuru yok',
    description:
      'Yeni uygulama sürümleri, bakım bildirimleri ve önemli gelişmeler doğrulandıkça bu alanda paylaşılacaktır.',
    actionLabel: 'İndirme Merkezine Git',
    actionHref: '/indir',
  },
};

export const newsItems: NewsItem[] = [];
