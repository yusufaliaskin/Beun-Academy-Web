import { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { Section } from '../components/layout/Section';
import {
  Badge,
  Breadcrumb,
  Button,
  EmptyState,
  GlassCard,
  SeoHead,
} from '../components/ui';
import { contentRepository } from '../lib/content';
import { buildBreadcrumbListJsonLd } from '../lib/seo/jsonLd';
import type { NewsItem } from '../types';

export function NewsDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [item, setItem] = useState<NewsItem | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!slug) {
      return;
    }
    let active = true;
    void contentRepository.getNewsBySlug(slug).then((data) => {
      if (!active) return;
      setItem(data);
      setLoaded(true);
    });
    return () => {
      active = false;
    };
  }, [slug]);

  const title = item?.title ?? 'Duyuru Bulunamadı';

  return (
    <>
      <SeoHead
        title={title}
        description={
          item?.excerpt ??
          'İstediğiniz duyuru kaydı bulunamadı veya yayından kaldırıldı.'
        }
        path={slug ? `/haberler/${slug}` : '/haberler'}
        ogType="article"
        jsonLd={buildBreadcrumbListJsonLd([
          { name: 'Ana Sayfa', itemUrl: '/' },
          { name: 'Haberler', itemUrl: '/haberler' },
          { name: title },
        ])}
      />

      <Section>
        <div className="mx-auto max-w-3xl">
          <Breadcrumb
            items={[
              { label: 'Ana Sayfa', to: '/' },
              { label: 'Haberler', to: '/haberler' },
              { label: item ? item.title : 'Duyuru Detayı' },
            ]}
          />

          <div className="mt-8">
            {!slug || (loaded && !item) ? (
              <EmptyState
                title="Duyuru kaydı bulunamadı"
                description="Aradığınız duyuru henüz yayınlanmamış veya bağlantısı değişmiş olabilir."
                actionLabel="Haberlere Dön"
                actionTo="/haberler"
              />
            ) : item ? (
              <GlassCard padding="lg">
                <div className="flex flex-wrap items-center gap-3">
                  <Badge variant="brand">{item.category}</Badge>
                  <time
                    dateTime={item.publishedAt}
                    className="text-xs text-[var(--color-slate-600)]"
                  >
                    {item.publishedAt}
                  </time>
                </div>
                <h1 className="mt-4 text-[length:var(--text-h2)] font-bold tracking-[-0.025em] text-[var(--color-navy-900)]">
                  {item.title}
                </h1>
                <p className="mt-3 text-[var(--color-slate-600)]">
                  {item.excerpt}
                </p>
                <div className="mt-6 space-y-4 text-sm leading-relaxed text-[var(--color-slate-700)]">
                  {item.content.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <div className="mt-8">
                  <Button to="/haberler" variant="secondary" size="sm">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Haberlere Dön
                  </Button>
                </div>
              </GlassCard>
            ) : null}
          </div>
        </div>
      </Section>
    </>
  );
}
