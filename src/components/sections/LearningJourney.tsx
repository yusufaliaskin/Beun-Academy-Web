import { Section } from '../layout/Section';
import { GlassCard, Reveal } from '../ui';

const JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Eğitim Kataloğunu Seçin',
    description:
      'İlgi alanınıza ve hedefinize uygun eğitimleri ve öğrenme yollarını belirleyin.',
  },
  {
    step: '02',
    title: 'Video ve Ders İçeriklerini Takip Edin',
    description:
      'Konuları sade ders akışı ve video anlatımlarla kendi hızınızda çalışın.',
  },
  {
    step: '03',
    title: 'Quiz ve Yanlışları Tekrar Edin',
    description:
      'Quizlerle bilginizi ölçün, yanlış yanıtladığınız soruları tekrar çalışma listesinde pekiştirin.',
  },
  {
    step: '04',
    title: 'Mini Projeler ve İlerleme',
    description:
      'Uygulamalı mini projelerle öğrendiklerinizi pratiğe dökün ve ilerlemenizi takip edin.',
  },
];

export function LearningJourney() {
  return (
    <Section id="ogrenme-yolculugu" className="bg-white/60">
      <Reveal>
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-brand-primary)]">
            Öğrenme Yolculuğu
          </p>
          <h2 className="mt-2.5 text-[length:var(--text-h2)] font-bold leading-[1.15] tracking-[-0.025em] text-[var(--color-navy-900)]">
            Dört adımda kesintisiz ilerleme
          </h2>
        </div>
      </Reveal>

      <ol className="mt-10 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:grid-cols-4">
        {JOURNEY_STEPS.map((item, idx) => (
          <li key={item.step} className="min-w-0">
            <Reveal delay={idx * 0.05} className="h-full">
              <GlassCard className="flex h-full flex-col">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-brand-primary)] text-sm font-bold text-white">
                  {item.step}
                </span>
                <h3 className="mt-4 text-base font-semibold text-[var(--color-navy-900)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-slate-600)]">
                  {item.description}
                </p>
              </GlassCard>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
