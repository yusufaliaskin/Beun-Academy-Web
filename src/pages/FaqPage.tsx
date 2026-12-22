import { useEffect, useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { Section } from '../components/layout/Section';
import {
  Accordion,
  Badge,
  Breadcrumb,
  Button,
  GlassCard,
  SearchInput,
  SeoHead,
} from '../components/ui';
import { contentRepository } from '../lib/content';
import {
  buildBreadcrumbListJsonLd,
  buildFaqPageJsonLd,
} from '../lib/seo/jsonLd';
import type { FaqCategory, FaqCategoryId, FaqItem } from '../types';

export function FaqPage() {
  const [categories, setCategories] = useState<FaqCategory[]>([]);
  const [allItems, setAllItems] = useState<FaqItem[]>([]);
  const [filteredItems, setFilteredItems] = useState<FaqItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<
    FaqCategoryId | 'all'
  >('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    let active = true;
    void Promise.all([
      contentRepository.getFaqCategories(),
      contentRepository.getFaqItems(),
    ]).then(([cats, items]) => {
      if (!active) return;
      setCategories(cats);
      setAllItems(items);
      setFilteredItems(items);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    void contentRepository
      .getFaqItems({
        categoryId: selectedCategory === 'all' ? undefined : selectedCategory,
        query: query.trim() || undefined,
      })
      .then((items) => {
        if (active) setFilteredItems(items);
      });
    return () => {
      active = false;
    };
  }, [selectedCategory, query]);

  const jsonLd = useMemo(
    () => [
      buildBreadcrumbListJsonLd([
        { name: 'Ana Sayfa', itemUrl: '/' },
        { name: 'Sıkça Sorulan Sorular', itemUrl: '/sss' },
      ]),
      ...(allItems.length > 0 ? [buildFaqPageJsonLd(allItems)] : []),
    ],
    [allItems],
  );

  const handleReset = () => {
    setQuery('');
    setSelectedCategory('all');
  };

  const accordionEntries = filteredItems.map((item) => ({
    id: item.id,
    title: item.question,
    content: item.answer,
  }));

  return (
    <>
      <SeoHead
        title="Sıkça Sorulan Sorular"
        description="BEÜN Academy indirme, Android kurulum, güncelleme, hesap, eğitim içerikleri ve teknik destek hakkında sıkça sorulan sorular."
        path="/sss"
        jsonLd={jsonLd}
      />

      <Section>
        <div className="mx-auto max-w-3xl">
          <Breadcrumb
            items={[
              { label: 'Ana Sayfa', to: '/' },
              { label: 'Sıkça Sorulan Sorular' },
            ]}
          />

          <div className="mt-6">
            <Badge variant="brand">Yardım Merkezi</Badge>
            <h1 className="mt-4 text-[length:var(--text-h2)] font-bold tracking-[-0.025em] text-[var(--color-navy-900)]">
              Sıkça Sorulan Sorular
            </h1>
            <p className="mt-3 text-[var(--color-slate-600)]">
              İndirme, kurulum ve kullanım süreçleriyle ilgili yanıtları
              arayabilir veya kategoriye göre filtreleyebilirsiniz.
            </p>
          </div>

          <div className="mt-8">
            <SearchInput
              value={query}
              onChange={setQuery}
              label="SSS içinde ara"
              placeholder="Örn: APK, SHA-256, güncelleme, şifre..."
            />
          </div>

          <div
            className="mt-5 flex flex-wrap gap-2"
            role="group"
            aria-label="SSS kategorileri"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              aria-pressed={selectedCategory === 'all'}
              className={`min-h-[44px] rounded-full px-4 text-sm font-medium transition ${
                selectedCategory === 'all'
                  ? 'bg-[var(--color-brand-primary)] text-white'
                  : 'glass-surface text-[var(--color-slate-700)] hover:text-[var(--color-brand-primary)]'
              }`}
            >
              Tümü
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                aria-pressed={selectedCategory === cat.id}
                className={`min-h-[44px] rounded-full px-4 text-sm font-medium transition ${
                  selectedCategory === cat.id
                    ? 'bg-[var(--color-brand-primary)] text-white'
                    : 'glass-surface text-[var(--color-slate-700)] hover:text-[var(--color-brand-primary)]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="mt-8">
            {accordionEntries.length > 0 ? (
              <Accordion items={accordionEntries} />
            ) : (
              <GlassCard className="text-center" padding="lg">
                <h2 className="text-lg font-semibold text-[var(--color-navy-900)]">
                  Aramanızla eşleşen soru bulunamadı
                </h2>
                <p className="mt-2 text-sm text-[var(--color-slate-600)]">
                  Farklı bir anahtar kelime deneyebilir veya filtreleri
                  sıfırlayabilirsiniz.
                </p>
                <div className="mt-5">
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={handleReset}
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    Filtreleri Sıfırla
                  </Button>
                </div>
              </GlassCard>
            )}
          </div>
        </div>
      </Section>
    </>
  );
}
