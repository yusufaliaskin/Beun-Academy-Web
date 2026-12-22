import { useEffect, useState } from 'react';

/**
 * Tracks normalized scroll progress (0..1) over a specified vertical distance (px).
 */
export function useScrollProgress(rangePx = 700): number {
  const [progress, setProgress] = useState<number>(0);

  useEffect(() => {
    if (typeof window === 'undefined' || rangePx <= 0) return undefined;

    let rafId = 0;

    const update = () => {
      const y = window.scrollY || window.pageYOffset || 0;
      const next = Math.min(1, Math.max(0, y / rangePx));
      setProgress(next);
      rafId = 0;
    };

    const handleScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [rangePx]);

  return progress;
}
