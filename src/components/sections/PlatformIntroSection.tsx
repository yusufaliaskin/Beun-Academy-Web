import { Compass, Layers, Shield, Sparkles } from 'lucide-react';
import { Section } from '../layout/Section';
import { GlassCard, Reveal } from '../ui';

const PILLARS = [
  {
    icon: Layers,
    title: 'Yapılandırılmış İçerik',
    description:
      'Eğitimler; ders içerikleri, video anlatımlar ve mini projelerle düzenli bir akış halinde sunulur.',
  },
  {
    icon: Compass,
    title: 'Odaklı Öğrenme Yolları',
    description:
      'Rastgele gezinme yerine adım adım ilerleyen öğrenme yollarıyla hedefinizi net tutabilirsiniz.',
  },
  {
    icon: Sparkles,
    title: 'Pekiştirici Tekrar',
    description:
      'Sınav ve quizlerin ardından yanlış yanıtlanan soruları tekrar çalışarak eksiklerinizi kapatabilirsiniz.',
  },
  {
    icon: Shield,
    title: 'Şeffaf Sürüm Yapısı',
    description:
      'Android sürüm bilgileri, dosya boyutu ve SHA-256 doğrulama özeti açık şekilde paylaşılır.',
  },
];

export function PlatformIntroSection() {
  return (
    <Section id="platform" className="bg-[var(--color-bg-base)]">
      <Reveal>
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-brand-primary)]">
            Platform Yaklaşımı
          </p>
          <h2 className="mt-2.5 text-[length:var(--text-h2)] font-bold leading-[1.15] tracking-[-0.025em] text-[var(--color-navy-900)]">
            Sade tasarım, net öğrenme akışı
          </h2>
          <p className="mt-3 text-[var(--color-slate-600)]">
            Karmaşık ekranlar yerine öğrencinin odağını koruyan, doğrudan dersi,
            uygulamayı ve ilerlemeyi öne çıkaran bir deneyim hedeflenir.
          </p>
        </div>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {PILLARS.map((pillar, idx) => {
          const Icon = pillar.icon;
          return (
            <Reveal key={pillar.title} delay={idx * 0.05}>
              <GlassCard hoverable className="flex h-full flex-col">
                <div className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-brand-soft)] text-[var(--color-brand-primary)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-[var(--color-navy-900)]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-slate-600)]">
                  {pillar.description}
                </p>
              </GlassCard>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
