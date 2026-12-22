import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Section } from '../components/layout/Section';
import {
  Badge,
  Breadcrumb,
  Button,
  EmptyState,
  GlassCard,
  Reveal,
  SeoHead,
} from '../components/ui';
import { contentRepository } from '../lib/content';
import { buildBreadcrumbListJsonLd } from '../lib/seo/jsonLd';
import type { EmptyStateCopy, NewsCategory, NewsItem } from '../types';

const CATEGORY_LABELS: Record<NewsCategory | 'all', string> = {
  all: 'Tümü',
  release: 'Sürüm Notu',
  announcement: 'Duyuru',
  maintenance: 'Bakım',
  roadmap: 'Yol Haritası',
};

const DEFAULT_EMPTY: EmptyStateCopy = {
  title: 'Henüz yayınlanmış duyuru bulunmuyor',
  description:
    'Resmi sürüm notları ve platform duyuruları yayınlandığında bu sayfada paylaşılacaktır.',
  actionLabel: 'Uygulamayı İndir',
  actionHref: '/indir',
};

export function NewsPage() {
  const [items, setItems] = useState<NewsItem[]>([]);
  const [emptyState, setEmptyState] = useState<EmptyStateCopy>(DEFAULT_EMPTY);
  const [category, setCategory] = useState<NewsCategory | 'all'>('all');

  useEffect(() => {
    let active = true;
    void contentRepository
      .getNews({
        category: category === 'all' ? undefined : category,
      })
      .then((res) => {
        if (!active) return;
        setItems(res.items);
        setEmptyState(res.emptyState);
      });
    return () => {
      active = false;
    };
  }, [category]);

  return (
    <>
      <SeoHead
        title="Haberler ve Duyurular"
        description="BEÜN Academy platform güncellemeleri, sürüm notları ve resmi duyurular."
        path="/haberler"
        jsonLd={buildBreadcrumbListJsonLd([
          { name: 'Ana Sayfa', itemUrl: '/' },
          { name: 'Haberler', itemUrl: '/haberler' },
        ])}
      />

      <Section>
        <Breadcrumb
          items={[{ label: 'Ana Sayfa', to: '/' }, { label: 'Haberler' }]}
        />

        <div className="mt-6 max-w-3xl">
          <Badge variant="brand">Duyurular</Badge>
          <h1 className="mt-4 text-[length:var(--text-h2)] font-bold tracking-[-0.025em] text-[var(--color-navy-900)]">
            Haberler ve Duyurular
          </h1>
          <p className="mt-3 text-[length:var(--text-body-lg)] text-[var(--color-slate-600)]">
            Yeni sürümler, planlı çalışmalar ve resmi duyurular bu sayfada
            kronolojik olarak yayınlanır.
          </p>
        </div>

        <div
          className="mt-8 flex flex-wrap gap-2"
          role="group"
          aria-label="Haber kategorileri"
        >
          {(
            ['all', 'release', 'announcement', 'maintenance', 'roadmap'] as const
          ).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setCategory(key)}
              aria-pressed={category === key}
              className={`min-h-[44px] rounded-full px-4 text-sm font-medium transition ${
                category === key
                  ? 'bg-[var(--color-brand-primary)] text-white'
                  : 'glass-surface text-[var(--color-slate-700)] hover:text-[var(--color-brand-primary)]'
              }`}
            >
              {CATEGORY_LABELS[key]}
            </button>
          ))}
        </div>

        <div className="mt-10">
          {items.length === 0 ? (
            <EmptyState
              title={emptyState.title}
              description={emptyState.description}
              actionLabel={emptyState.actionLabel}
              actionTo={emptyState.actionHref}
            />
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {items.map((item, idx) => (
                <Reveal key={item.id} delay={idx * 0.04}>
                  <GlassCard hoverable className="flex h-full flex-col">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="brand">
                        {CATEGORY_LABELS[item.category]}
                      </Badge>
                      <time
                        dateTime={item.publishedAt}
                        className="text-xs text-[var(--color-slate-600)]"
                      >
                        {item.publishedAt}
                      </time>
                    </div>
                    <h2 className="mt-4 text-lg font-semibold text-[var(--color-navy-900)]">
                      {item.title}
                    </h2>
                    <p className="mt-2 flex-1 text-sm text-[var(--color-slate-600)]">
                      {item.excerpt}
                    </p>
                    <div className="mt-4">
                      <Button
                        to={`/haberler/${item.slug}`}
                        variant="ghost"
                        size="sm"
                        className="px-0"
                      >
                        Devamını Oku
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Button>
                    </div>
                  </GlassCard>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </Section>
    </>
  );
}
