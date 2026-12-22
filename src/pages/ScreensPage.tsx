import { useEffect, useState } from 'react';
import { Info, Maximize2, Smartphone } from 'lucide-react';
import { Section } from '../components/layout/Section';
import {
  Badge,
  Breadcrumb,
  GlassCard,
  Modal,
  Reveal,
  SeoHead,
} from '../components/ui';
import { IPhoneShowcase } from '../components/sections/IPhoneShowcase';
import { contentRepository } from '../lib/content';
import { buildBreadcrumbListJsonLd } from '../lib/seo/jsonLd';
import type { ScreenItem, ScreenPlatform } from '../types';

function isRealScreenshot(screen: ScreenItem): boolean {
  return screen.assetType === 'real_screenshot' && Boolean(screen.imageSrc);
}

function getScreenBadgeLabel(screen: ScreenItem): string {
  if (isRealScreenshot(screen)) {
    return 'Gerçek Ekran Görüntüsü';
  }
  return screen.badgeLabel || 'Örnek Arayüz / Mockup';
}

function DeviceMockup({
  screen,
  expanded = false,
}: {
  screen: ScreenItem;
  expanded?: boolean;
}) {
  const realShot = isRealScreenshot(screen);

  return (
    <div
      className={`relative mx-auto w-full rounded-[30px] border-[6px] border-[var(--color-navy-950)] bg-[#f5f7fa] shadow-[var(--shadow-sm)] ${
        expanded ? 'max-w-[340px]' : 'max-w-[260px]'
      } ${realShot ? 'overflow-hidden p-1.5' : 'p-3.5'}`}
    >
      {realShot && screen.imageSrc ? (
        <div className="aspect-[9/19.5] w-full overflow-hidden rounded-[22px] bg-white">
          <img
            src={screen.imageSrc}
            alt={screen.imageAlt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
      ) : (
        <>
          <div
            aria-hidden="true"
            className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-[var(--color-navy-950)]/20"
          />
          <div className="space-y-3 rounded-[20px] bg-white p-4 text-left shadow-inner">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--color-brand-primary)] text-white">
                <Smartphone className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="rounded-full bg-[var(--color-warning-bg)] px-2 py-0.5 text-[10px] font-semibold text-[var(--color-warning-text)]">
                Mockup
              </span>
            </div>
            <div className="text-sm font-semibold text-[var(--color-navy-900)]">
              {screen.title}
            </div>
            <ul className="space-y-1.5">
              {screen.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="rounded-lg bg-[var(--color-bg-base)] px-2.5 py-2 text-xs text-[var(--color-slate-700)]"
                >
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </div>
  );
}

export function ScreensPage() {
  const [screens, setScreens] = useState<ScreenItem[]>([]);
  const [platformFilter, setPlatformFilter] = useState<ScreenPlatform | 'all'>(
    'all',
  );
  const [activeScreen, setActiveScreen] = useState<ScreenItem | null>(null);

  useEffect(() => {
    let active = true;
    void contentRepository.getScreens().then((data) => {
      if (active) setScreens(data);
    });
    return () => {
      active = false;
    };
  }, []);

  const filteredScreens =
    platformFilter === 'all'
      ? screens
      : screens.filter((item) => item.platform === platformFilter);

  const hasAnyRealScreenshot = screens.some(isRealScreenshot);

  return (
    <>
      <SeoHead
        title="Ekranlar"
        description="BEÜN Academy mobil uygulamasının etkileşimli 3B telefon önizlemesi ve ekran görünümleri."
        path="/uygulama-ekranlari"
        jsonLd={buildBreadcrumbListJsonLd([
          { name: 'Ana Sayfa', itemUrl: '/' },
          { name: 'Ekranlar', itemUrl: '/uygulama-ekranlari' },
        ])}
      />

      <Section className="bg-white">
        <Breadcrumb
          items={[{ label: 'Ana Sayfa', to: '/' }, { label: 'Ekranlar' }]}
        />

        <div className="mt-6 max-w-3xl">
          <Badge variant={hasAnyRealScreenshot ? 'success' : 'warning'}>
            {hasAnyRealScreenshot
              ? 'Ekran Görüntüleri & Önizlemeler'
              : 'Örnek Arayüz / Mockup'}
          </Badge>
          <h1 className="mt-4 text-[length:var(--text-h2)] font-bold tracking-[-0.028em] text-[var(--color-navy-900)]">
            Ekranlar
          </h1>
          <p className="mt-3 text-[length:var(--text-body-lg)] text-[var(--color-slate-600)]">
            Aşağıdaki etkileşimli 3B telefon önizlemesinde uygulama akışını
            inceleyebilir, alttaki kartlarla her ekranı büyütebilirsiniz.
          </p>
        </div>

        {/* Interactive 3D iPhone Pro Showcase */}
        {screens.length > 0 && (
          <div className="mt-10 rounded-[var(--radius-xl)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-base)] px-4 py-10 sm:px-8">
            <IPhoneShowcase screens={screens} showCaption />
          </div>
        )}

        <div
          role="note"
          className="mt-8 flex items-start gap-3 rounded-[var(--radius-md)] border border-[rgba(0,50,160,0.14)] bg-[var(--color-info-bg)] px-5 py-4 text-sm text-[var(--color-info-text)]"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>
            Bu sayfadaki örnek maketler (mockup) gerçek kullanıcı verisi veya
            istatistik içermez. Gerçek uygulama ekran görüntüleri sağlandıkça
            her kart ve 3B telefon ekranı otomatik olarak &ldquo;Gerçek Ekran
            Görüntüsü&rdquo; etiketiyle güncellenir.
          </p>
        </div>

        <div
          className="mt-8 flex flex-wrap gap-2"
          role="group"
          aria-label="Platform filtresi"
        >
          {[
            { id: 'all' as const, label: 'Tümü' },
            { id: 'android' as const, label: 'Android' },
          ].map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setPlatformFilter(option.id)}
              aria-pressed={platformFilter === option.id}
              className={`min-h-[44px] rounded-full px-4 text-sm font-medium transition ${
                platformFilter === option.id
                  ? 'bg-[var(--color-brand-primary)] text-white'
                  : 'glass-surface text-[var(--color-slate-700)] hover:text-[var(--color-brand-primary)]'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredScreens.map((screen, idx) => {
            const realShot = isRealScreenshot(screen);
            return (
              <Reveal key={screen.id} delay={idx * 0.04}>
                <GlassCard hoverable className="flex h-full flex-col bg-white">
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <Badge variant={realShot ? 'success' : 'warning'}>
                      {getScreenBadgeLabel(screen)}
                    </Badge>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveScreen(screen)}
                    aria-label={`${screen.title} görselini büyüt`}
                    className="flex-1 cursor-pointer rounded-[var(--radius-md)] py-2 text-left transition focus-visible:outline-2 focus-visible:outline-[var(--color-brand-primary)]"
                  >
                    <DeviceMockup screen={screen} />
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-brand-primary)]">
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Detaylı Görüntüle
                    </span>
                  </button>

                  <h2 className="mt-2 text-base font-semibold text-[var(--color-navy-900)]">
                    {screen.title}
                  </h2>
                  <p className="mt-1 text-sm text-[var(--color-slate-600)]">
                    {screen.caption}
                  </p>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>

        <Modal
          isOpen={activeScreen !== null}
          onClose={() => setActiveScreen(null)}
          title={activeScreen?.title ?? 'Ekran Önizlemesi'}
        >
          {activeScreen && (
            <div className="space-y-5">
              <div className="flex flex-wrap gap-2">
                <Badge
                  variant={
                    isRealScreenshot(activeScreen) ? 'success' : 'warning'
                  }
                >
                  {getScreenBadgeLabel(activeScreen)}
                </Badge>
                <Badge variant="neutral">Android</Badge>
              </div>
              <DeviceMockup screen={activeScreen} expanded />
              <p className="text-sm leading-relaxed text-[var(--color-slate-700)]">
                {activeScreen.description}
              </p>
              <ul className="space-y-2">
                {activeScreen.highlights.map((item) => (
                  <li
                    key={item}
                    className="rounded-[var(--radius-sm)] bg-[var(--color-bg-base)] px-3.5 py-2 text-sm text-[var(--color-slate-700)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Modal>
      </Section>
    </>
  );
}
