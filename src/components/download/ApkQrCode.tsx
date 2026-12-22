import { useMemo } from 'react';
import { encode } from 'uqr';

interface ApkQrCodeProps {
  url: string;
  caption?: string;
}

export function ApkQrCode({
  url,
  caption = 'Telefonunla tara',
}: ApkQrCodeProps) {
  const { size, pathData } = useMemo(() => {
    const result = encode(url, { ecc: 'M', border: 2 });
    const parts: string[] = [];
    for (let y = 0; y < result.size; y += 1) {
      for (let x = 0; x < result.size; x += 1) {
        if (result.data[y]?.[x]) {
          parts.push(`M${x} ${y}h1v1h-1z`);
        }
      }
    }
    return { size: result.size, pathData: parts.join('') };
  }, [url]);

  return (
    <div className="flex flex-col items-center rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-white p-4 text-center shadow-[var(--shadow-xs)]">
      <svg
        role="img"
        aria-label="Android APK indirme QR kodu"
        viewBox={`0 0 ${size} ${size}`}
        className="h-32 w-32 sm:h-40 sm:w-40"
        shapeRendering="crispEdges"
      >
        <rect width={size} height={size} fill="#FFFFFF" />
        <path d={pathData} fill="#101828" />
      </svg>
      <p className="mt-2.5 text-xs font-semibold text-[var(--color-navy-900)]">
        {caption}
      </p>
      <p className="mt-0.5 text-[11px] text-[var(--color-slate-600)]">
        Doğrudan APK bağlantısı
      </p>
    </div>
  );
}
