import type { FaqCategoryId, FaqItem, NewsCategory, NewsItem } from '../../types';

/**
 * Normalizes text for case-insensitive Turkish search.
 */
export function normalizeTurkishText(value: string): string {
  return value.trim().toLocaleLowerCase('tr-TR');
}

/**
 * Filters FAQ items by optional category and Turkish-aware search query.
 */
export function filterFaqItems(
  items: readonly FaqItem[],
  opts: { categoryId?: FaqCategoryId; query?: string; includeUnverified?: boolean } = {},
): FaqItem[] {
  const normalizedQuery = opts.query ? normalizeTurkishText(opts.query) : '';

  return items
    .filter((item) => {
      if (!opts.includeUnverified && !item.verified) return false;
      if (opts.categoryId && item.categoryId !== opts.categoryId) return false;
      if (!normalizedQuery) return true;

      const haystack = [item.question, item.answer, ...item.keywords]
        .map(normalizeTurkishText)
        .join(' ');
      return haystack.includes(normalizedQuery);
    })
    .sort((a, b) => a.order - b.order);
}

/**
 * Filters news items by publication status, demo guard, and optional category.
 */
export function filterNewsItems(
  items: readonly NewsItem[],
  opts: { category?: NewsCategory; showDemoItems?: boolean; limit?: number } = {},
): NewsItem[] {
  const filtered = items
    .filter((item) => {
      if (!item.isPublished) return false;
      if (item.isDemo && !opts.showDemoItems) return false;
      if (opts.category && item.category !== opts.category) return false;
      return true;
    })
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

  if (typeof opts.limit === 'number' && opts.limit >= 0) {
    return filtered.slice(0, opts.limit);
  }

  return filtered;
}
