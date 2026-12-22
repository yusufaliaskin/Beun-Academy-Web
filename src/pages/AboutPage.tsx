import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Eye,
  Layers,
  ShieldCheck,
  Target,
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
import type { AboutContent } from '../types';

const PRINCIPLE_ICONS = [Layers, ShieldCheck, Compass, Eye];

export function AboutPage() {
  const [about, setAbout] = useState<AboutContent | null>(null);

  useEffect(() => {
    let active = true;
    void contentRepository.getAboutContent().then((data) => {
      if (active) setAbout(data);
    });
    return () => {
      active = false;
    };
  }, []);

  const title = about?.title ?? 'Hakkımızda';
  const lead =
    about?.lead ??
    'BEÜN Academy; öğrencilerin dijital öğrenme süreçlerini sade, yapılandırılmış ve şeffaf bir yapıda desteklemek amacıyla geliştirilen bir eğitim platformudur.';

  return (
    <>
      <SeoHead
        title={title}
        description={lead}
        path="/hakkinda"
        jsonLd={buildBreadcrumbListJsonLd([
          { name: 'Ana Sayfa', itemUrl: '/' },
          { name: 'Hakkında', itemUrl: '/hakkinda' },
        ])}
      />

      <Section>
        <Breadcrumb
          items={[{ label: 'Ana Sayfa', to: '/' }, { label: 'Hakkında' }]}
        />

        <div className="mt-6 max-w-3xl">
          <Badge variant="brand">Platform Hakkında</Badge>
          <h1 className="mt-4 text-[length:var(--text-h2)] font-bold tracking-[-0.025em] text-[var(--color-navy-900)]">
            {title}
          </h1>
          <p className="mt-4 text-[length:var(--text-body-lg)] leading-relaxed text-[var(--color-slate-600)]">
            {lead}
          </p>
        </div>

        {about && (
          <>
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              <Reveal>
                <GlassCard className="h-full">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-brand-soft)] text-[var(--color-brand-primary)]">
                    <Target className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 text-xl font-semibold text-[var(--color-navy-900)]">
                    {about.missionTitle}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-slate-700)]">
                    {about.mission}
                  </p>
                </GlassCard>
              </Reveal>

              <Reveal delay={0.05}>
                <GlassCard className="h-full">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-brand-soft)] text-[var(--color-brand-primary)]">
                    <Compass className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 text-xl font-semibold text-[var(--color-navy-900)]">
                    {about.visionTitle}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-slate-700)]">
                    {about.vision}
                  </p>
                </GlassCard>
              </Reveal>
            </div>

            <div className="mt-12">
              <h2 className="text-2xl font-bold tracking-[-0.02em] text-[var(--color-navy-900)]">
                Temel İlkelerimiz
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {about.principles.map((principle, idx) => {
                  const Icon = PRINCIPLE_ICONS[idx % PRINCIPLE_ICONS.length];
                  return (
                    <Reveal key={principle.id} delay={idx * 0.04}>
                      <GlassCard hoverable className="flex h-full flex-col">
                        <div className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-brand-soft)] text-[var(--color-brand-primary)]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <h3 className="mt-4 text-base font-semibold text-[var(--color-navy-900)]">
                          {principle.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--color-slate-600)]">
                          {principle.description}
                        </p>
                      </GlassCard>
                    </Reveal>
                  );
                })}
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
              <GlassCard>
                <h2 className="text-xl font-semibold text-[var(--color-navy-900)]">
                  Hedef Kitle
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {about.targetAudience.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[var(--color-slate-700)]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand-primary)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>

              <GlassCard>
                <h2 className="text-xl font-semibold text-[var(--color-navy-900)]">
                  Şeffaflık Notları
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {about.transparencyNotes.map((note) => (
                    <li
                      key={note}
                      className="flex items-start gap-2.5 text-sm text-[var(--color-slate-700)]"
                    >
                      <ShieldCheck
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand-primary)]"
                        aria-hidden="true"
                      />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </div>

            <GlassCard strong className="mt-12 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-xl">
                <h2 className="text-xl font-semibold text-[var(--color-navy-900)]">
                  {about.contactCta.title}
                </h2>
                <p className="mt-2 text-sm text-[var(--color-slate-600)]">
                  {about.contactCta.description}
                </p>
              </div>
              <Button to={about.contactCta.actionHref} variant="primary">
                {about.contactCta.actionLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </GlassCard>
          </>
        )}
      </Section>
    </>
  );
}
