import { lazy, Suspense, useEffect, useState } from 'react';
import type { ScreenItem } from '../../types';
import { useMediaQuery, useReducedMotion } from '../../hooks';
import { Badge } from '../ui';
import { IPhoneFallback2D } from '../../three/IPhoneFallback2D';

const IPhoneCanvas = lazy(() => import('../../three/IPhoneCanvas'));

interface IPhoneShowcaseProps {
  screens: ScreenItem[];
  compact?: boolean;
  showCaption?: boolean;
}

export function IPhoneShowcase({
  screens,
  compact = false,
  showCaption = true,
}: IPhoneShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const allow3D = useMediaQuery('(min-width: 768px)');
  const reducedMotion = useReducedMotion();
  const [mount3D, setMount3D] = useState(false);

  useEffect(() => {
    if (!allow3D || reducedMotion) {
      return undefined;
    }

    const scheduleIdle =
      typeof window.requestIdleCallback === 'function'
        ? () =>
            window.requestIdleCallback(() => setMount3D(true), {
              timeout: 1500,
            })
        : () => window.setTimeout(() => setMount3D(true), 250);

    const id = scheduleIdle();

    return () => {
      if (typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(id);
      } else {
        window.clearTimeout(id);
      }
    };
  }, [allow3D, reducedMotion]);

  if (screens.length === 0) return null;

  const safeIndex = Math.min(activeIndex, screens.length - 1);
  const activeScreen = screens[safeIndex];
  const isRealShot =
    activeScreen.assetType === 'real_screenshot' &&
    Boolean(activeScreen.imageSrc);
  const show3DCanvas = allow3D && !reducedMotion && mount3D;

  return (
    <div className="flex w-full min-w-0 flex-col items-center">
      {/* Segmented Apple-style screen switcher */}
      <div
        role="tablist"
        aria-label="Uygulama ekranı önizleme seçici"
        className="flex max-w-full flex-wrap items-center justify-center gap-1 rounded-2xl border border-[var(--color-border-subtle)] bg-white p-1 shadow-[var(--shadow-xs)] sm:rounded-full"
      >
        {screens.map((screen, idx) => {
          const isSelected = idx === safeIndex;
          return (
            <button
              key={screen.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveIndex(idx)}
              className={`min-h-[38px] rounded-full px-3 text-xs font-medium whitespace-nowrap transition sm:px-4 sm:text-sm ${
                isSelected
                  ? 'bg-[var(--color-brand-primary)] text-white shadow-[var(--shadow-xs)]'
                  : 'text-[var(--color-slate-700)] hover:bg-[var(--color-bg-base)] hover:text-[var(--color-navy-900)]'
              }`}
            >
              {screen.tabLabel}
            </button>
          );
        })}
      </div>

      {/* 3D iPhone / 2D Fallback stage */}
      <div
        className={`relative mt-6 flex w-full shrink-0 items-center justify-center ${
          show3DCanvas
            ? compact
              ? 'h-[440px] max-w-[420px] sm:h-[490px] sm:max-w-[480px]'
              : 'h-[460px] max-w-[460px] sm:h-[540px] sm:max-w-[540px]'
            : compact
              ? 'min-h-[420px] max-w-[420px] py-2 sm:min-h-[480px] sm:max-w-[480px]'
              : 'min-h-[440px] max-w-[460px] py-2 sm:min-h-[520px] sm:max-w-[540px]'
        }`}
      >
        {show3DCanvas ? (
          <Suspense fallback={<IPhoneFallback2D screen={activeScreen} />}>
            <IPhoneCanvas screen={activeScreen} />
          </Suspense>
        ) : (
          <IPhoneFallback2D screen={activeScreen} />
        )}
      </div>

      {showCaption && (
        <div className="mt-4 max-w-md text-center">
          <div className="flex items-center justify-center gap-2">
            <Badge variant={isRealShot ? 'success' : 'warning'}>
              {isRealShot
                ? 'Gerçek Ekran Görüntüsü'
                : 'Örnek Arayüz / Mockup'}
            </Badge>
          </div>
          <p className="mt-2.5 text-sm font-semibold text-[var(--color-navy-900)]">
            {activeScreen.title}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[var(--color-slate-600)]">
            {activeScreen.caption}
          </p>
        </div>
      )}
    </div>
  );
}
