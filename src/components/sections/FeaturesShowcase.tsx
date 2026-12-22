import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  Code2,
  Compass,
  FileText,
  PlayCircle,
  RotateCcw,
  TrendingUp,
  User,
  type LucideIcon,
} from 'lucide-react';
import type { FeatureCategoryId, FeatureItem } from '../../types';
import { Section } from '../layout/Section';
import { Badge, Button, GlassCard, Reveal } from '../ui';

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

interface FeaturesShowcaseProps {
  features: FeatureItem[];
}

export function FeaturesShowcase({ features }: FeaturesShowcaseProps) {
  return (
    <Section id="ozellikler-ozet" className="bg-white/60">
      <Reveal>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-brand-primary)]">
              Öne Çıkan Özellikler
            </p>
            <h2 className="mt-2.5 text-[length:var(--text-h2)] font-bold leading-[1.15] tracking-[-0.025em] text-[var(--color-navy-900)]">
              Eğitim sürecinin her adımı tek uygulamada
            </h2>
          </div>
          <Button to="/ozellikler" variant="secondary" size="sm">
            Tüm Özellikler
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, idx) => {
          const Icon = CATEGORY_ICONS[feature.categoryId] ?? BookOpen;
          return (
            <Reveal key={feature.id} delay={idx * 0.04}>
              <GlassCard hoverable className="flex h-full flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-brand-soft)] text-[var(--color-brand-primary)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <Badge variant="neutral">Mobil</Badge>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[var(--color-navy-900)]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-slate-600)]">
                  {feature.summary}
                </p>
              </GlassCard>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
