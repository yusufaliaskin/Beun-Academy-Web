import { useEffect, useMemo, useState, type KeyboardEvent } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  Laptop,
  Monitor,
  ShieldCheck,
  Smartphone,
  Tablet,
  Terminal,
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
import { ApkQrCode } from '../components/download/ApkQrCode';
import { contentRepository } from '../lib/content';
import {
  buildBreadcrumbListJsonLd,
  buildSoftwareApplicationJsonLd,
} from '../lib/seo/jsonLd';
import type {
  DownloadGroup,
  DownloadPlatformId,
  PlatformDownloadEntry,
  ReleaseRecord,
} from '../types';

const GROUP_LABELS: { id: DownloadGroup; label: string }[] = [
  { id: 'mobile', label: 'Mobil' },
  { id: 'desktop', label: 'Masaüstü' },
];

const PLATFORM_ICONS: Record<DownloadPlatformId, typeof Smartphone> = {
  android: Smartphone,
  iphone: Smartphone,
  ipad: Tablet,
  windows: Laptop,
  macos: Monitor,
  linux: Terminal,
};

export function DownloadPage() {
  const [downloads, setDownloads] = useState<PlatformDownloadEntry[]>([]);
  const [releases, setReleases] = useState<ReleaseRecord[]>([]);
  const [activeGroup, setActiveGroup] = useState<DownloadGroup>('mobile');
  const [activePlatform, setActivePlatform] =
    useState<DownloadPlatformId>('android');
  const [copiedHash, setCopiedHash] = useState(false);

  useEffect(() => {
    let active = true;
    void Promise.all([
      contentRepository.getDownloads(),
      contentRepository.getReleases(),
    ]).then(([dlList, relList]) => {
      if (!active) return;
      setDownloads(dlList);
      setReleases(relList);
    });
    return () => {
      active = false;
    };
  }, []);

  const groupPlatforms = useMemo(
    () => downloads.filter((item) => item.group === activeGroup),
    [downloads, activeGroup],
  );

  const selectedEntry = useMemo(() => {
    const match = groupPlatforms.find((item) => item.id === activePlatform);
    return match ?? groupPlatforms[0] ?? null;
  }, [groupPlatforms, activePlatform]);

  const linkedRelease = useMemo(() => {
    if (!selectedEntry?.releaseId) return null;
    return releases.find((r) => r.id === selectedEntry.releaseId) ?? null;
  }, [selectedEntry, releases]);

  const androidRelease = useMemo(
    () => releases.find((r) => r.id === 'android-v0.1.3') ?? null,
    [releases],
  );

  const handleGroupChange = (group: DownloadGroup) => {
    setActiveGroup(group);
    const first = downloads.find((item) => item.group === group);
    if (first) setActivePlatform(first.id);
  };

  const handleGroupKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      handleGroupChange(activeGroup === 'mobile' ? 'desktop' : 'mobile');
    }
  };

  const handlePlatformKeyDown = (
    event: KeyboardEvent<HTMLDivElement>,
    items: PlatformDownloadEntry[],
  ) => {
    if (items.length === 0) return;
    const currentIndex = Math.max(
      0,
      items.findIndex((item) => item.id === selectedEntry?.id),
    );
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      setActivePlatform(items[(currentIndex + 1) % items.length].id);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setActivePlatform(
        items[(currentIndex - 1 + items.length) % items.length].id,
      );
    }
  };

  const handleCopyHash = async (hash: string) => {
    try {
      await navigator.clipboard.writeText(hash);
      setCopiedHash(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = hash;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      textarea.remove();
      setCopiedHash(true);
    }
    window.setTimeout(() => setCopiedHash(false), 2400);
  };

  const jsonLd = useMemo(() => {
    const schemas = [
      buildBreadcrumbListJsonLd([
        { name: 'Ana Sayfa', itemUrl: '/' },
        { name: 'İndir', itemUrl: '/indir' },
      ]),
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

  const SelectedIcon = selectedEntry
    ? PLATFORM_ICONS[selectedEntry.id]
    : Smartphone;

  return (
    <>
      <SeoHead
        title="İndir"
        description="BEÜN Academy'yi cihazına indir. Android v0.1.3 doğrulanmış APK, QR kod, SHA-256 özeti, kurulum adımları ve diğer platformların güncel durumu."
        path="/indir"
        jsonLd={jsonLd}
      />

      <Section className="bg-white">
        <Breadcrumb
          items={[{ label: 'Ana Sayfa', to: '/' }, { label: 'İndir' }]}
        />

        <div className="mx-auto mt-8 max-w-3xl text-center">
          <Badge variant="brand">İndirme Merkezi</Badge>
          <h1 className="mt-4 text-[length:var(--text-hero)] font-bold leading-[1.06] tracking-[-0.032em] text-[var(--color-navy-900)]">
            BEÜN Academy&apos;yi cihazına indir.
          </h1>
          <p className="mt-4 text-[length:var(--text-body-lg)] text-[var(--color-slate-600)]">
            Doğrulanmış Android sürümünü doğrudan indir; diğer mobil ve
            masaüstü platformların güncel yayın durumunu şeffaf biçimde incele.
          </p>

          {/* Top Group Switcher: Mobil | Masaüstü */}
          <div
            role="tablist"
            aria-label="Platform grubu seçici"
            onKeyDown={handleGroupKeyDown}
            className="mx-auto mt-8 inline-flex rounded-full border border-[var(--color-border-subtle)] bg-[var(--color-bg-base)] p-1 shadow-[var(--shadow-xs)]"
          >
            {GROUP_LABELS.map((group) => {
              const selected = activeGroup === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleGroupChange(group.id)}
                  className={`min-h-[42px] rounded-full px-6 text-sm font-semibold transition ${
                    selected
                      ? 'bg-[var(--color-navy-900)] text-white shadow-[var(--shadow-xs)]'
                      : 'text-[var(--color-slate-700)] hover:text-[var(--color-navy-900)]'
                  }`}
                >
                  {group.label}
                </button>
              );
            })}
          </div>

          {/* Secondary Platform Switcher */}
          <div
            role="tablist"
            aria-label="Platform seçici"
            onKeyDown={(e) => handlePlatformKeyDown(e, groupPlatforms)}
            className="mt-4 flex flex-wrap items-center justify-center gap-2"
          >
            {groupPlatforms.map((item) => {
              const Icon = PLATFORM_ICONS[item.id];
              const selected = selectedEntry?.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActivePlatform(item.id)}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 text-sm font-medium transition ${
                    selected
                      ? 'border-[var(--color-brand-primary)] bg-[var(--color-brand-soft)] text-[var(--color-brand-primary)]'
                      : 'border-[var(--color-border-subtle)] bg-white text-[var(--color-slate-700)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-navy-900)]'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {item.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Platform Panel */}
        {selectedEntry && (
          <div
            role="tabpanel"
            aria-label={`${selectedEntry.name} indirme bilgileri`}
            className="mt-10"
          >
            {selectedEntry.status === 'available' && linkedRelease ? (
              <div className="space-y-8">
                <GlassCard
                  padding="lg"
                  className="bg-[var(--color-bg-base)]"
                >
                  <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
                    <div className="min-w-0 lg:col-span-8">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <Badge variant="success">
                          <SelectedIcon
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          {selectedEntry.badgeText}
                        </Badge>
                        <Badge variant="neutral">
                          v{linkedRelease.version} · APK
                        </Badge>
                      </div>

                      <h2 className="mt-4 text-[length:var(--text-h2)] font-bold tracking-[-0.025em] text-[var(--color-navy-900)]">
                        {selectedEntry.headline}
                      </h2>
                      <p className="mt-2.5 max-w-2xl text-[var(--color-slate-600)]">
                        {selectedEntry.summary}
                      </p>

                      <dl className="mt-6 grid grid-cols-2 gap-4 rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-white p-4 text-sm sm:grid-cols-4">
                        <div>
                          <dt className="text-xs text-[var(--color-slate-600)]">
                            Sürüm
                          </dt>
                          <dd className="mt-1 font-semibold text-[var(--color-navy-900)]">
                            v{linkedRelease.version}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-[var(--color-slate-600)]">
                            Boyut
                          </dt>
                          <dd className="mt-1 font-semibold text-[var(--color-navy-900)]">
                            {linkedRelease.fileSizeLabel}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-[var(--color-slate-600)]">
                            Yayın Tarihi
                          </dt>
                          <dd className="mt-1 font-semibold text-[var(--color-navy-900)]">
                            {linkedRelease.releaseDate}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-[var(--color-slate-600)]">
                            versionCode
                          </dt>
                          <dd className="mt-1 font-semibold text-[var(--color-navy-900)]">
                            {linkedRelease.versionCode}
                          </dd>
                        </div>
                      </dl>

                      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                        {linkedRelease.downloadUrl && (
                          <Button
                            href={linkedRelease.downloadUrl}
                            target="_blank"
                            variant="primary"
                            size="lg"
                          >
                            <Download className="h-5 w-5" aria-hidden="true" />
                            Android için indir
                          </Button>
                        )}
                        <Button to="/surumler" variant="secondary" size="lg">
                          Tüm sürümleri görüntüle
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Button>
                        {linkedRelease.sourceUrl && (
                          <Button
                            href={linkedRelease.sourceUrl}
                            target="_blank"
                            variant="ghost"
                            size="lg"
                          >
                            GitHub Sürümü
                            <ExternalLink
                              className="h-4 w-4"
                              aria-hidden="true"
                            />
                          </Button>
                        )}
                      </div>
                    </div>

                    {linkedRelease.downloadUrl && (
                      <div className="flex justify-center lg:col-span-4 lg:justify-end">
                        <ApkQrCode
                          url={linkedRelease.downloadUrl}
                          caption="Telefonunla tara"
                        />
                      </div>
                    )}
                  </div>
                </GlassCard>

                {/* SHA-256 Verification */}
                {linkedRelease.sha256 && (
                  <Reveal>
                    <GlassCard id="sha256" className="bg-white">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <ShieldCheck
                            className="h-5 w-5 text-[var(--color-brand-primary)]"
                            aria-hidden="true"
                          />
                          <h3 className="text-xl font-semibold text-[var(--color-navy-900)]">
                            SHA-256 Dosya Doğrulama
                          </h3>
                        </div>
                        <Badge variant="success">Doğrulandı</Badge>
                      </div>

                      <p className="mt-2.5 text-sm text-[var(--color-slate-600)]">
                        Dosya boyutu:{' '}
                        <strong>
                          {linkedRelease.fileSizeBytes?.toLocaleString('tr-TR')}{' '}
                          bayt ({linkedRelease.fileSizeLabel})
                        </strong>
                        . İndirdiğiniz APK bütünlüğünü aşağıdaki SHA-256
                        özetiyle karşılaştırabilirsiniz.
                      </p>

                      <div className="mt-4 flex flex-col gap-3 rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-base)] p-4 sm:flex-row sm:items-center sm:justify-between">
                        <code className="font-mono text-xs break-all text-[var(--color-navy-900)] sm:text-sm">
                          {linkedRelease.sha256}
                        </code>
                        <Button
                          type="button"
                          variant="secondary"
                          size="sm"
                          onClick={() =>
                            void handleCopyHash(linkedRelease.sha256!)
                          }
                          className="shrink-0"
                        >
                          {copiedHash ? (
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
                    </GlassCard>
                  </Reveal>
                )}

                {/* Install Guide & System Requirements */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  {linkedRelease.installSteps.length > 0 && (
                    <GlassCard id="kurulum" className="bg-white lg:col-span-7">
                      <h3 className="text-xl font-semibold text-[var(--color-navy-900)]">
                        Android Kurulum Adımları
                      </h3>
                      <ol className="mt-5 space-y-4">
                        {linkedRelease.installSteps.map((step) => (
                          <li key={step.order} className="flex gap-3.5">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-primary)] text-xs font-bold text-white">
                              {step.order}
                            </span>
                            <div className="min-w-0">
                              <h4 className="text-sm font-semibold text-[var(--color-navy-900)]">
                                {step.title}
                              </h4>
                              <p className="mt-1 text-sm text-[var(--color-slate-600)]">
                                {step.description}
                              </p>
                              {step.warning && (
                                <p className="mt-1.5 rounded bg-[var(--color-warning-bg)] px-2.5 py-1 text-xs text-[var(--color-warning-text)]">
                                  {step.warning}
                                </p>
                              )}
                            </div>
                          </li>
                        ))}
                      </ol>
                    </GlassCard>
                  )}

                  {selectedEntry.systemRequirements && (
                    <GlassCard className="bg-white lg:col-span-5">
                      <h3 className="text-xl font-semibold text-[var(--color-navy-900)]">
                        Sistem Gereksinimleri
                      </h3>
                      <dl className="mt-5 divide-y divide-[var(--color-border-subtle)] text-sm">
                        {selectedEntry.systemRequirements.map((req) => (
                          <div
                            key={req.label}
                            className="flex flex-col gap-1 py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4"
                          >
                            <dt className="text-[var(--color-slate-600)]">
                              {req.label}
                            </dt>
                            <dd className="font-medium text-[var(--color-navy-900)] sm:text-right">
                              {req.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                      <p className="mt-4 rounded-[var(--radius-sm)] bg-[var(--color-bg-base)] px-3.5 py-2.5 text-xs text-[var(--color-slate-600)]">
                        {selectedEntry.requirementsNote}
                      </p>
                    </GlassCard>
                  )}
                </div>
              </div>
            ) : (
              /* Honest unreleased platform card — zero fake download buttons */
              <GlassCard
                padding="lg"
                className="mx-auto max-w-2xl bg-[var(--color-bg-base)] text-center"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[var(--color-slate-600)] shadow-[var(--shadow-xs)] ring-1 ring-black/5">
                  <SelectedIcon className="h-7 w-7" aria-hidden="true" />
                </div>
                <div className="mt-5 flex justify-center">
                  <Badge variant="warning">{selectedEntry.statusLabel}</Badge>
                </div>
                <h2 className="mt-4 text-[length:var(--text-h2)] font-bold tracking-[-0.025em] text-[var(--color-navy-900)]">
                  {selectedEntry.headline}
                </h2>
                <p className="mx-auto mt-3 max-w-lg text-[var(--color-slate-600)]">
                  {selectedEntry.statusDetail}
                </p>
                <p className="mx-auto mt-5 max-w-md rounded-[var(--radius-sm)] bg-white px-4 py-3 text-xs text-[var(--color-slate-600)] ring-1 ring-black/5">
                  Sistem gereksinimleri: {selectedEntry.requirementsNote}
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <Button
                    type="button"
                    variant="primary"
                    onClick={() => {
                      setActiveGroup('mobile');
                      setActivePlatform('android');
                    }}
                  >
                    <Smartphone className="h-4 w-4" aria-hidden="true" />
                    Android sürümünü görüntüle
                  </Button>
                  <Button to="/surumler" variant="secondary">
                    Sürüm geçmişi
                  </Button>
                </div>
              </GlassCard>
            )}
          </div>
        )}

        {/* Quick Links & Support CTA */}
        <div className="mt-12 grid grid-cols-1 gap-4 border-t border-[var(--color-border-subtle)] pt-10 sm:grid-cols-3">
          <Button to="/sss" variant="glass" fullWidth>
            Sıkça Sorulan Sorular
          </Button>
          <Button to="/surumler" variant="glass" fullWidth>
            Sürüm Geçmişi
          </Button>
          <Button to="/ozellikler" variant="glass" fullWidth>
            Uygulama Özellikleri
          </Button>
        </div>

        <GlassCard className="mt-8 flex flex-col gap-4 bg-[var(--color-bg-base)] sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-[var(--color-navy-900)]">
              Bir sorun mu yaşıyorsun?
            </h2>
            <p className="mt-1 text-sm text-[var(--color-slate-600)]">
              Kurulum, doğrulama veya kullanım konularında destek sayfasına
              göz atabilirsin.
            </p>
          </div>
          <Button to="/destek" variant="secondary">
            Destek sayfasına git
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </GlassCard>
      </Section>
    </>
  );
}
