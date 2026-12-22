import { ArrowRight, Download, Laptop, ShieldCheck, Smartphone } from 'lucide-react';
import type { ReleaseRecord } from '../../types';
import { Section } from '../layout/Section';
import { Badge, Button, Reveal } from '../ui';

interface DownloadCtaProps {
  androidRelease: ReleaseRecord | null;
  windowsRelease: ReleaseRecord | null;
}

export function DownloadCta({
  androidRelease,
  windowsRelease,
}: DownloadCtaProps) {
  const version = androidRelease?.version ?? '0.1.3';
  const sizeLabel = androidRelease?.fileSizeLabel ?? '102,65 MB';
  const downloadUrl = androidRelease?.downloadUrl ?? null;

  return (
    <Section id="indir-ozet" className="bg-[var(--color-bg-base)]">
      <Reveal>
        <div className="rounded-[var(--radius-xl)] border border-[var(--color-border-subtle)] bg-white p-7 shadow-[var(--shadow-sm)] sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="success">
                  <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                  Android v{version}
                </Badge>
                <Badge variant="neutral">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  {sizeLabel}
                </Badge>
              </div>

              <h2 className="mt-4 text-[length:var(--text-h2)] font-bold leading-[1.12] tracking-[-0.028em] text-[var(--color-navy-900)]">
                BEÜN Academy&apos;yi Android cihazına indir.
              </h2>

              <p className="mt-3 max-w-xl text-[var(--color-slate-600)]">
                Doğrulanmış imzalı APK dosyasını doğrudan indir. Kurulum
                yönergesi, güncelleme adımları ve SHA-256 doğrulama özeti
                indirme sayfasında yer alır.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {downloadUrl ? (
                  <Button
                    href={downloadUrl}
                    target="_blank"
                    variant="primary"
                    size="lg"
                  >
                    <Download className="h-5 w-5" aria-hidden="true" />
                    APK İndir (v{version})
                  </Button>
                ) : (
                  <Button to="/indir" variant="primary" size="lg">
                    <Download className="h-5 w-5" aria-hidden="true" />
                    İndirme Sayfasına Git
                  </Button>
                )}

                <Button to="/indir" variant="secondary" size="lg">
                  Kurulum ve SHA-256
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-5">
              <div className="rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-base)] p-6">
                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-navy-900)]">
                    <Laptop
                      className="h-4 w-4 text-[var(--color-slate-600)]"
                      aria-hidden="true"
                    />
                    {windowsRelease?.label ?? 'Windows'}
                  </div>
                  <Badge variant="warning">Yakında</Badge>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-slate-600)]">
                  {windowsRelease?.availabilityNote ??
                    'Masaüstü sürümü henüz yayında değildir. Hazır olduğunda bu alanda güvenli indirme bağlantısıyla paylaşılacaktır.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
