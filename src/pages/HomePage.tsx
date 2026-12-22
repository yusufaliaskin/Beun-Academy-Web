import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  Compass,
  Laptop,
  Monitor,
  Smartphone,
  Tablet,
  Terminal,
  TrendingUp,
} from 'lucide-react';
import { Section } from '../components/layout/Section';
import { Badge, Button, Reveal, SeoHead } from '../components/ui';
import { HeroSection } from '../components/sections/HeroSection';
import { DownloadCta } from '../components/sections/DownloadCta';
import { contentRepository } from '../lib/content';
import {
  buildOrganizationJsonLd,
  buildSoftwareApplicationJsonLd,
} from '../lib/seo/jsonLd';
import type {
  DownloadPlatformId,
  PlatformDownloadEntry,
  ReleaseRecord,
  ScreenItem,
} from '../types';

const EXPERIENCE_CARDS = [
  {
    icon: BookOpen,
    title: 'Eğitim kataloğu',
    description:
      'Konuları sade başlıklar altında keşfet, ders içeriklerine doğrudan ulaş.',
  },
  {
    icon: Compass,
    title: 'Öğrenme yolları',
    description:
      'Adım adım ilerleyen düzenli çalışma akışıyla odağını koru.',
  },
  {
    icon: ClipboardCheck,
    title: 'İnteraktif sınavlar',
    description:
      'Quizlerle bilgini ölç ve yanlış cevapları tekrar çalışarak pekiştir.',
  },
  {
    icon: TrendingUp,
    title: 'Öğrenme ilerlemesi',
    description:
      'Tamamladığın modülleri ve mini projelerini tek bakışta takip et.',
  },
];

const PLATFORM_ICONS: Record<DownloadPlatformId, typeof Smartphone> = {
  android: Smartphone,
  iphone: Smartphone,
  ipad: Tablet,
  windows: Laptop,
  macos: Monitor,
  linux: Terminal,
};

export function HomePage() {
  const [androidRelease, setAndroidRelease] = useState<ReleaseRecord | null>(
    null,
  );
  const [downloads, setDownloads] = useState<PlatformDownloadEntry[]>([]);
  const [screens, setScreens] = useState<ScreenItem[]>([]);

  useEffect(() => {
    let active = true;

    void Promise.all([
      contentRepository.getLatestRelease('android'),
      contentRepository.getDownloads(),
      contentRepository.getScreens(),
    ]).then(([android, dlList, scr]) => {
      if (!active) return;
      setAndroidRelease(android);
      setDownloads(dlList);
      setScreens(scr);
    });

    return () => {
      active = false;
    };
  }, []);

  const jsonLd = useMemo(() => {
    const schemas = [
      buildOrganizationJsonLd({
        name: 'BEÜN Academy',
        description:
          'BEÜN Academy dijital öğrenme platformu resmi tanıtım ve indirme sitesi.',
      }),
    ];

    if (androidRelease?.version && androidRelease.downloadUrl) {
      schemas.push(
        buildSoftwareApplicationJsonLd({
          name: 'BEÜN Academy',
          version: androidRelease.version,
          downloadUrl: androidRelease.downloadUrl,
          operatingSystem: 'Android',
          fileSizeBytes: androidRelease.fileSizeBytes,
          datePublished: androidRelease.releaseDate,
        }),
      );
    }

    return schemas;
  }, [androidRelease]);

  return (
    <>
      <SeoHead
        title="BEÜN Academy"
        description="BEÜN Academy ile eğitim içeriklerine, öğrenme yollarına ve interaktif değerlendirmelere tek bir platformdan ulaş. Doğrulanmış Android v0.1.3 APK."
        path="/"
        jsonLd={jsonLd}
      />

      {/* Section 1 — Hero + Interactive 3D iPhone Showcase */}
      <HeroSection
        screens={screens}
        androidVersion={androidRelease?.version ?? '0.1.3'}
      />

      {/* Section 2 — Tek uygulamada öğrenme deneyimi. */}
      <Section id="ogrenme-deneyimi" className="bg-[var(--color-bg-base)]">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-brand-primary)]">
              Öğrenme Deneyimi
            </p>
            <h2 className="mt-3 text-[length:var(--text-h2)] font-bold leading-[1.12] tracking-[-0.028em] text-[var(--color-navy-900)]">
              Tek uygulamada öğrenme deneyimi.
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {EXPERIENCE_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <Reveal key={card.title} delay={idx * 0.04}>
                <div className="flex h-full flex-col rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-white p-6 shadow-[var(--shadow-xs)] transition hover:shadow-[var(--shadow-sm)]">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-brand-soft)] text-[var(--color-brand-primary)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-[var(--color-navy-900)]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-slate-600)]">
                    {card.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Section 3 — Her ayrıntı öğrenme için tasarlandı. */}
      <Section id="uygulamayi-kesfet" className="bg-white">
        <Reveal>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-brand-primary)]">
                Uygulama Ekranları
              </p>
              <h2 className="mt-3 text-[length:var(--text-h2)] font-bold leading-[1.12] tracking-[-0.028em] text-[var(--color-navy-900)]">
                Her ayrıntı öğrenme için tasarlandı.
              </h2>
              <p className="mt-3 text-[var(--color-slate-600)]">
                Temsilî arayüz maketleri açıkça etiketlenir; gerçek ekran
                görüntüleri eklendikçe otomatik olarak güncellenir.
              </p>
            </div>
            <Button to="/uygulama-ekranlari" variant="secondary" size="sm">
              Ekranları İncele
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {screens.map((screen, idx) => {
            const realShot =
              screen.assetType === 'real_screenshot' &&
              Boolean(screen.imageSrc);
            return (
              <Reveal key={screen.id} delay={idx * 0.04}>
                <div className="flex h-full flex-col rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-base)] p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[var(--color-brand-primary)]">
                      {screen.tabLabel}
                    </span>
                    <Badge variant={realShot ? 'success' : 'warning'}>
                      {realShot ? 'Gerçek' : 'Mockup'}
                    </Badge>
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-[var(--color-navy-900)]">
                    {screen.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--color-slate-600)]">
                    {screen.caption}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Section 4 — Eğitim deneyimini cihazında keşfet. (6 Platforms Summary) */}
      <Section id="platformlar" className="bg-[var(--color-bg-base)]">
        <Reveal>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-brand-primary)]">
                Platformlar
              </p>
              <h2 className="mt-3 text-[length:var(--text-h2)] font-bold leading-[1.12] tracking-[-0.028em] text-[var(--color-navy-900)]">
                Eğitim deneyimini cihazında keşfet.
              </h2>
            </div>
            <Button to="/indir" variant="secondary" size="sm">
              Tüm platformları görüntüle
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {downloads.map((platform) => {
            const Icon = PLATFORM_ICONS[platform.id];
            const available = platform.status === 'available';
            return (
              <div
                key={platform.id}
                className="flex items-center justify-between gap-4 rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-white p-5 shadow-[var(--shadow-xs)]"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      available
                        ? 'bg-[var(--color-brand-primary)] text-white'
                        : 'bg-[var(--color-bg-base)] text-[var(--color-slate-600)]'
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-[var(--color-navy-900)]">
                      {platform.name}
                    </h3>
                    <p className="truncate text-xs text-[var(--color-slate-600)]">
                      {platform.group === 'mobile' ? 'Mobil' : 'Masaüstü'}
                    </p>
                  </div>
                </div>
                <Badge variant={available ? 'success' : 'neutral'}>
                  {available ? 'Yayımda' : platform.statusLabel}
                </Badge>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Section 5 — Final Download CTA */}
      <DownloadCta
        androidRelease={androidRelease}
        windowsRelease={null}
      />
    </>
  );
}
