import { useState } from 'react';
import { ArrowRight, Maximize2, Smartphone } from 'lucide-react';
import type { ScreenItem } from '../../types';
import { Section } from '../layout/Section';
import { Badge, Button, GlassCard, Modal, Reveal } from '../ui';

interface ScreensPreviewProps {
  screens: ScreenItem[];
}

function getScreenBadgeLabel(screen: ScreenItem): string {
  if (screen.assetType === 'real_screenshot' && screen.imageSrc) {
    return 'Gerçek Ekran Görüntüsü';
  }
  return screen.badgeLabel || 'Örnek Arayüz / Mockup';
}

function isRealScreenshot(screen: ScreenItem): boolean {
  return screen.assetType === 'real_screenshot' && Boolean(screen.imageSrc);
}

function PhoneMockupFrame({
  screen,
  expanded = false,
}: {
  screen: ScreenItem;
  expanded?: boolean;
}) {
  const realShot = isRealScreenshot(screen);

  return (
    <div
      className={`relative mx-auto w-full rounded-[28px] border-[6px] border-[var(--color-navy-950)] bg-[linear-gradient(160deg,#f8faff_0%,#e6eefc_100%)] shadow-[0_18px_36px_rgba(6,17,38,0.12)] ${
        expanded ? 'max-w-[320px]' : 'max-w-[230px]'
      } ${realShot ? 'overflow-hidden p-1.5' : 'p-3'}`}
    >
      {realShot && screen.imageSrc ? (
        <div className="aspect-[9/19.5] w-full overflow-hidden rounded-[20px] bg-white">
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
            className="mx-auto mb-3 h-1.5 w-14 rounded-full bg-[var(--color-navy-950)]/20"
          />
          <div className="space-y-2.5 rounded-[18px] bg-white/90 p-3 text-left shadow-inner">
            <div className="flex items-center justify-between">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-[var(--color-brand-primary)] text-white">
                <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="rounded-full bg-[var(--color-warning-bg)] px-2 py-0.5 text-[10px] font-semibold text-[var(--color-warning-text)]">
                Örnek
              </span>
            </div>
            <div className="text-xs font-semibold text-[var(--color-navy-900)]">
              {screen.title}
            </div>
            <div className="space-y-1.5">
              {screen.highlights.slice(0, 3).map((highlight) => (
                <div
                  key={highlight}
                  className="rounded-lg bg-[var(--color-bg-base)] px-2.5 py-1.5 text-[10px] font-medium text-[var(--color-slate-700)]"
                >
                  {highlight}
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export function ScreensPreview({ screens }: ScreensPreviewProps) {
  const [selectedScreen, setSelectedScreen] = useState<ScreenItem | null>(null);

  return (
    <Section id="ekranlar-ozet" className="bg-[var(--color-bg-base)]">
      <Reveal>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-brand-primary)]">
              Arayüz Önizleme
            </p>
            <h2 className="mt-2.5 text-[length:var(--text-h2)] font-bold leading-[1.15] tracking-[-0.025em] text-[var(--color-navy-900)]">
              Mobil deneyimin örnek görünümleri
            </h2>
            <p className="mt-3 text-sm text-[var(--color-slate-600)]">
              Henüz gerçek ekran görüntüsü eklenmemiş alanlar temsilî arayüz
              maketleri (mockup) olarak açıkça etiketlenir.
            </p>
          </div>
          <Button to="/ekranlar" variant="secondary" size="sm">
            Tüm Ekranlar
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {screens.map((screen, idx) => {
          const realShot = isRealScreenshot(screen);
          return (
            <Reveal key={screen.id} delay={idx * 0.05}>
              <GlassCard hoverable className="flex h-full flex-col">
                <div className="mb-4 flex items-center justify-between gap-2">
                  <Badge variant={realShot ? 'success' : 'warning'}>
                    {getScreenBadgeLabel(screen)}
                  </Badge>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedScreen(screen)}
                  aria-label={`${screen.title} önizlemesini büyüt`}
                  className="group relative flex-1 cursor-pointer rounded-[var(--radius-md)] py-2 text-left transition focus-visible:outline-2 focus-visible:outline-[var(--color-brand-primary)]"
                >
                  <PhoneMockupFrame screen={screen} />
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-brand-primary)]">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Önizlemeyi İncele
                  </span>
                </button>

                <h3 className="mt-2 text-base font-semibold text-[var(--color-navy-900)]">
                  {screen.title}
                </h3>
                <p className="mt-1 text-sm text-[var(--color-slate-600)]">
                  {screen.caption}
                </p>
              </GlassCard>
            </Reveal>
          );
        })}
      </div>

      <Modal
        isOpen={selectedScreen !== null}
        onClose={() => setSelectedScreen(null)}
        title={selectedScreen?.title ?? 'Ekran Önizleme'}
      >
        {selectedScreen && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge
                variant={isRealScreenshot(selectedScreen) ? 'success' : 'warning'}
              >
                {getScreenBadgeLabel(selectedScreen)}
              </Badge>
              <Badge variant="neutral">Android Önizleme</Badge>
            </div>
            <PhoneMockupFrame screen={selectedScreen} expanded />
            <p className="text-sm leading-relaxed text-[var(--color-slate-700)]">
              {selectedScreen.description}
            </p>
            <ul className="space-y-2 text-sm text-[var(--color-slate-700)]">
              {selectedScreen.highlights.map((item) => (
                <li
                  key={item}
                  className="rounded-[var(--radius-sm)] bg-[var(--color-bg-base)] px-3.5 py-2"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}
      </Modal>
    </Section>
  );
}
