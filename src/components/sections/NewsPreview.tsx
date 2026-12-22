import { ArrowRight } from 'lucide-react';
import type { EmptyStateCopy, NewsItem } from '../../types';
import { Section } from '../layout/Section';
import { Badge, Button, EmptyState, GlassCard, Reveal } from '../ui';

interface NewsPreviewProps {
  items: NewsItem[];
  emptyState: EmptyStateCopy;
}

export function NewsPreview({ items, emptyState }: NewsPreviewProps) {
  return (
    <Section id="haberler-ozet" className="bg-white/60">
      <Reveal>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-brand-primary)]">
              Haberler ve Duyurular
            </p>
            <h2 className="mt-2.5 text-[length:var(--text-h2)] font-bold leading-[1.15] tracking-[-0.025em] text-[var(--color-navy-900)]">
              Güncel gelişmeler
            </h2>
          </div>
          <Button to="/haberler" variant="secondary" size="sm">
            Tüm Duyurular
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </Reveal>

      <div className="mt-10">
        {items.length === 0 ? (
          <Reveal>
            <EmptyState
              title={emptyState.title}
              description={emptyState.description}
              actionLabel={emptyState.actionLabel}
              actionTo={emptyState.actionHref}
            />
          </Reveal>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {items.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.05}>
                <GlassCard hoverable className="flex h-full flex-col">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="brand">{item.category}</Badge>
                    <time
                      dateTime={item.publishedAt}
                      className="text-xs text-[var(--color-slate-600)]"
                    >
                      {item.publishedAt}
                    </time>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-[var(--color-navy-900)]">
                    {item.title}
                  </h3>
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
  );
}
