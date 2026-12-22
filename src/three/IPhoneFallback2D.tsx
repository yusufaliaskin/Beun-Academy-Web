import { Smartphone } from 'lucide-react';
import type { ScreenItem } from '../types';

interface IPhoneFallback2DProps {
  screen: ScreenItem;
  className?: string;
}

export function IPhoneFallback2D({
  screen,
  className = '',
}: IPhoneFallback2DProps) {
  const isRealShot =
    screen.assetType === 'real_screenshot' && Boolean(screen.imageSrc);

  return (
    <div
      data-testid="iphone-fallback-2d"
      className={`flex w-full items-center justify-center py-1 ${className}`}
    >
      <div className="relative w-full max-w-[238px] rounded-[40px] border-[7px] border-[#1d2939] bg-[#0b1220] p-2 shadow-[0_24px_60px_rgba(16,24,40,0.16)] sm:max-w-[264px]">
        {/* Dynamic Island pill */}
        <div
          aria-hidden="true"
          className="absolute top-3.5 left-1/2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-[#05070c]"
        />

        <div className="relative aspect-[9/19.5] w-full overflow-hidden rounded-[32px] bg-[#f5f7fa]">
          {isRealShot && screen.imageSrc ? (
            <img
              src={screen.imageSrc}
              alt={screen.imageAlt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full flex-col justify-between p-4 pt-12 text-left">
              <div>
                <div className="inline-flex rounded-full border border-[rgba(122,76,0,0.2)] bg-[#fff4df] px-2.5 py-0.5 text-[10px] font-semibold text-[#7a4c00]">
                  Örnek Arayüz / Mockup
                </div>

                <div className="mt-4 flex items-center gap-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--color-brand-primary)] text-white">
                    <Smartphone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-medium text-[#475569]">
                      BEÜN Academy
                    </p>
                    <h3 className="truncate text-sm font-bold text-[#101828]">
                      {screen.tabLabel}
                    </h3>
                  </div>
                </div>

                <div className="mt-4 rounded-2xl bg-[var(--color-brand-primary)] p-3.5 text-white">
                  <p className="text-[10px] font-medium text-white/80">
                    Örnek Modül
                  </p>
                  <p className="mt-1 text-xs font-semibold leading-snug">
                    {screen.title}
                  </p>
                  <div className="mt-3 h-1.5 w-full rounded-full bg-white/25">
                    <div className="h-full w-2/3 rounded-full bg-white" />
                  </div>
                </div>

                <ul className="mt-3 space-y-2">
                  {screen.highlights.slice(0, 3).map((item) => (
                    <li
                      key={item}
                      className="rounded-xl border border-black/5 bg-white px-3 py-2 text-[11px] font-medium text-[#344054] shadow-[var(--shadow-xs)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-4 gap-1 rounded-2xl border border-black/5 bg-white/95 px-2 py-2 text-center text-[9px] font-medium text-[#475569]">
                {['Ana Sayfa', 'Katalog', 'Quiz', 'İlerleme'].map((tab) => {
                  const active = screen.tabLabel
                    .toLocaleLowerCase('tr-TR')
                    .includes(tab.toLocaleLowerCase('tr-TR'));
                  return (
                    <span
                      key={tab}
                      className={
                        active ? 'font-semibold text-[var(--color-brand-primary)]' : ''
                      }
                    >
                      {tab === 'Ana Sayfa' ? 'Ana' : tab}
                    </span>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
