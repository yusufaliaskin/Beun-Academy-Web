import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  ClipboardCheck,
  Code2,
  Compass,
  Download,
  FileText,
  PlayCircle,
  RotateCcw,
  TrendingUp,
  User,
  type LucideIcon,
} from 'lucide-react';
import { Section } from '../components/layout/Section';
import {
  Badge,
  Breadcrumb,
  Button,
  GlassCard,
  Reveal,
  SeoHead,
} from '../components/ui';
import { contentRepository } from '../lib/content';
import { buildBreadcrumbListJsonLd } from '../lib/seo/jsonLd';
import type {
  FeatureCategory,
  FeatureCategoryId,
  FeatureItem,
} from '../types';

const CATEGORY_ICONS: Record<FeatureCategoryId, LucideIcon> = {
  catalog: BookOpen,
  learning_paths: Compass,
  lessons: FileText,
  video: PlayCircle,
  quizzes: ClipboardCheck,
  progress: TrendingUp,
  wrong_answers: RotateCcw,
  mini_projects: Code2,
  profile: User,
};

export function FeaturesPage() {
  const [categories, setCategories] = useState<FeatureCategory[]>([]);
  const [features, setFeatures] = useState<FeatureItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<
    FeatureCategoryId | 'all'
  >('all');

  useEffect(() => {
    let active = true;
    void Promise.all([
      contentRepository.getFeatureCategories(),
      contentRepository.getFeatures(),
    ]).then(([cats, feats]) => {
      if (!active) return;
      setCategories(cats);
      setFeatures(feats);
    });
    return () => {
      active = false;
    };
  }, []);

  const visibleFeatures =
    selectedCategory === 'all'
      ? features
      : features.filter((item) => item.categoryId === selectedCategory);

  return (
    <>
      <SeoHead
        title="Özellikler"
        description="Eğitim kataloğu, öğrenme yolları, ders içerikleri, video öğrenme, quizler, ilerleme takibi, yanlış cevap tekrarı, mini projeler ve kullanıcı profili."
        path="/ozellikler"
        jsonLd={buildBreadcrumbListJsonLd([
          { name: 'Ana Sayfa', itemUrl: '/' },
          { name: 'Özellikler', itemUrl: '/ozellikler' },
        ])}
      />

      <Section className="bg-white">
        <Breadcrumb
          items={[{ label: 'Ana Sayfa', to: '/' }, { label: 'Özellikler' }]}
        />

        <div className="mt-6 max-w-3xl">
          <Badge variant="brand">Doğrulanmış Yetenekler</Badge>
          <h1 className="mt-4 text-[length:var(--text-h2)] font-bold tracking-[-0.028em] text-[var(--color-navy-900)]">
            Öğrenme deneyiminin her aşaması bir arada.
          </h1>
          <p className="mt-3 text-[length:var(--text-body-lg)] text-[var(--color-slate-600)]">
            BEÜN Academy mobil uygulamasında yer alan 9 temel modülü kategoriye
            göre filtreleyip detaylarını inceleyebilirsiniz.
          </p>
        </div>

        <div
          className="mt-8 flex flex-wrap gap-2"
          role="group"
          aria-label="Özellik kategorileri"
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
            Tümü ({features.length})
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

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleFeatures.map((feature, idx) => {
            const Icon = CATEGORY_ICONS[feature.categoryId] ?? BookOpen;
            return (
              <Reveal key={feature.id} delay={idx * 0.03}>
                <GlassCard hoverable className="flex h-full flex-col bg-[var(--color-bg-base)]">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-white text-[var(--color-brand-primary)] shadow-[var(--shadow-xs)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <Badge variant="success">Doğrulandı</Badge>
                  </div>

                  <h2 className="mt-4 text-lg font-semibold text-[var(--color-navy-900)]">
                    {feature.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-slate-600)]">
                    {feature.summary}
                  </p>

                  {feature.details.length > 0 && (
                    <ul className="mt-4 space-y-2 border-t border-[var(--color-border-subtle)] pt-4">
                      {feature.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex items-start gap-2 text-sm text-[var(--color-slate-700)]"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand-primary)]"
                            aria-hidden="true"
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </GlassCard>
              </Reveal>
            );
          })}
        </div>

        <GlassCard
          strong
          className="mt-12 flex flex-col gap-5 bg-[var(--color-bg-base)] sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="max-w-xl">
            <h2 className="text-xl font-semibold text-[var(--color-navy-900)]">
              Deneyimi Android cihazınızda başlatın
            </h2>
            <p className="mt-1.5 text-sm text-[var(--color-slate-600)]">
              Doğrulanmış Android v0.1.3 APK paketini indirip kurulum adımlarını
              takip edebilirsiniz.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button to="/indir" variant="primary">
              <Download className="h-4 w-4" aria-hidden="true" />
              İndirme Sayfası
            </Button>
            <Button to="/uygulama-ekranlari" variant="secondary">
              Ekran Önizlemeleri
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </GlassCard>
      </Section>
    </>
  );
}
