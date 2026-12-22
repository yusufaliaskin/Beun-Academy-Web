import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { Section } from '../components/layout/Section';
import {
  Badge,
  Breadcrumb,
  Button,
  GlassCard,
  Reveal,
  SeoHead,
} from '../components/ui';
import { contentRepository } from '../lib/content';
import { buildBreadcrumbListJsonLd } from '../lib/seo/jsonLd';
import type { ReleaseRecord } from '../types';

export function ReleasesPage() {
  const [releases, setReleases] = useState<ReleaseRecord[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    void contentRepository.getReleases().then((data) => {
      if (active) setReleases(data);
    });
    return () => {
      active = false;
    };
  }, []);

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      textarea.remove();
      setCopiedId(id);
    }
    window.setTimeout(() => setCopiedId(null), 2400);
  };

  return (
    <>
      <SeoHead
        title="Sürümler"
        description="BEÜN Academy yayımlanan sürüm geçmişi, sürüm notları ve doğrulanmış SHA-256 özetleri."
        path="/surumler"
        jsonLd={buildBreadcrumbListJsonLd([
          { name: 'Ana Sayfa', itemUrl: '/' },
          { name: 'Sürümler', itemUrl: '/surumler' },
        ])}
      />

      <Section className="bg-white">
        <Breadcrumb
          items={[{ label: 'Ana Sayfa', to: '/' }, { label: 'Sürümler' }]}
        />

        <div className="mt-6 max-w-3xl">
          <Badge variant="brand">Sürüm Geçmişi</Badge>
          <h1 className="mt-4 text-[length:var(--text-h2)] font-bold tracking-[-0.028em] text-[var(--color-navy-900)]">
            Sürümler
          </h1>
          <p className="mt-3 text-[length:var(--text-body-lg)] text-[var(--color-slate-600)]">
            Yalnızca resmî ve doğrulanmış sürümler burada listelenir. Eski veya
            doğrulanmamış paket kayıtları uydurulmaz.
          </p>
        </div>

        <div className="mt-10 space-y-6">
          {releases.map((release, idx) => (
            <Reveal key={release.id} delay={idx * 0.04}>
              <GlassCard padding="lg" className="bg-[var(--color-bg-base)]">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--color-brand-primary)] text-white">
                      <Smartphone className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-[var(--color-navy-900)]">
                        BEÜN Academy {release.label}{' '}
                        {release.version ? `v${release.version}` : ''}
                      </h2>
                      <p className="mt-0.5 text-sm text-[var(--color-slate-600)]">
                        {release.releaseDate ?? 'Tarih belirtilmedi'} ·{' '}
                        {release.fileSizeLabel ?? '—'}
                        {release.versionCode
                          ? ` · versionCode ${release.versionCode}`
                          : ''}
                      </p>
                    </div>
                  </div>
                  <Badge variant="success">Yayımda</Badge>
                </div>

                {release.releaseNotes.length > 0 && (
                  <ul className="mt-6 list-disc space-y-1.5 pl-5 text-sm text-[var(--color-slate-700)]">
                    {release.releaseNotes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                )}

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  {release.downloadUrl && (
                    <Button
                      href={release.downloadUrl}
                      target="_blank"
                      variant="primary"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      Android için indir
                    </Button>
                  )}
                  {release.sourceUrl && (
                    <Button
                      href={release.sourceUrl}
                      target="_blank"
                      variant="secondary"
                    >
                      GitHub Sürümü
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  )}
                  <Button to="/indir" variant="glass">
                    Kurulum Rehberi
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>

                {release.sha256 && (
                  <div className="mt-6 rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-white p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-navy-900)]">
                        <ShieldCheck
                          className="h-4 w-4 text-[var(--color-brand-primary)]"
                          aria-hidden="true"
                        />
                        SHA-256
                      </span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => void handleCopy(release.id, release.sha256!)}
                      >
                        {copiedId === release.id ? (
                          <>
                            <Check className="h-4 w-4" aria-hidden="true" />
                            Kopyalandı
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" aria-hidden="true" />
                            Kopyala
                          </>
                        )}
                      </Button>
                    </div>
                    <code className="mt-2 block font-mono text-xs break-all text-[var(--color-slate-700)]">
                      {release.sha256}
                    </code>
                  </div>
                )}
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
