import { ArrowRight, Download } from 'lucide-react';
import type { ScreenItem } from '../../types';
import { Button } from '../ui';
import { IPhoneShowcase } from './IPhoneShowcase';

interface HeroSectionProps {
  screens: ScreenItem[];
  androidVersion?: string | null;
}

export function HeroSection({
  screens,
  androidVersion = '0.1.3',
}: HeroSectionProps) {
  return (
    <section
      aria-label="Giriş bölümü"
      className="bg-white pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      <div className="page-container">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-brand-primary)]">
              BEÜN Academy
            </p>

            <h1 className="mt-4 text-[length:var(--text-hero)] font-bold leading-[1.04] tracking-[-0.035em] text-[var(--color-navy-900)]">
              Öğrenmenin yeni yolu.
            </h1>

            <p className="mt-5 max-w-xl text-[length:var(--text-body-lg)] leading-relaxed text-[var(--color-slate-600)]">
              BEÜN Academy ile eğitim içeriklerine, öğrenme yollarına ve
              interaktif değerlendirmelere tek bir platformdan ulaş.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Button to="/indir" variant="primary" size="lg">
                <Download className="h-5 w-5" aria-hidden="true" />
                Android uygulamasını indir
              </Button>
              <Button to="/ozellikler" variant="secondary" size="lg">
                Platformu keşfet
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>

            <p className="mt-6 text-xs text-[var(--color-slate-600)]">
              Doğrulanmış Android v{androidVersion} · Windows sürümü yakında
            </p>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <IPhoneShowcase screens={screens} compact showCaption />
          </div>
        </div>
      </div>
    </section>
  );
}
