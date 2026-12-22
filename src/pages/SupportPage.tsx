import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Download,
  ExternalLink,
  HelpCircle,
  Info,
  Newspaper,
  ShieldCheck,
  Tag,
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
import type { SiteConfig } from '../types';

const QUICK_HELP = [
  {
    icon: HelpCircle,
    title: 'Sıkça Sorulan Sorular',
    description:
      'Kurulum, hesap, eğitim içerikleri ve platform durumlarıyla ilgili hızlı yanıtlar.',
    to: '/sss',
    actionLabel: 'SSS Sayfasına Git',
  },
  {
    icon: Download,
    title: 'İndirme Merkezi',
    description:
      'Doğrulanmış Android v0.1.3 APK, QR kod ve kurulum adımlarına ulaş.',
    to: '/indir',
    actionLabel: 'İndirme Merkezi',
  },
  {
    icon: Tag,
    title: 'Sürümler',
    description:
      'Yayımlanan sürüm geçmişini ve SHA-256 doğrulama özetlerini incele.',
    to: '/surumler',
    actionLabel: 'Sürümleri Görüntüle',
  },
  {
    icon: Newspaper,
    title: 'Haberler ve Duyurular',
    description:
      'Resmî duyurular ve planlı güncellemeleri takip et.',
    to: '/haberler',
    actionLabel: 'Haberlere Git',
  },
];

export function SupportPage() {
  const [siteConfig, setSiteConfig] = useState<SiteConfig | null>(null);

  useEffect(() => {
    let active = true;
    void contentRepository.getSiteConfig().then((cfg) => {
      if (active) setSiteConfig(cfg);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <SeoHead
        title="Destek"
        description="BEÜN Academy kurulum, güncelleme, sürüm doğrulama ve sıkça sorulan sorular için destek merkezi."
        path="/destek"
        jsonLd={buildBreadcrumbListJsonLd([
          { name: 'Ana Sayfa', itemUrl: '/' },
          { name: 'Destek', itemUrl: '/destek' },
        ])}
      />

      <Section className="bg-white">
        <Breadcrumb
          items={[{ label: 'Ana Sayfa', to: '/' }, { label: 'Destek' }]}
        />

        <div className="mt-6 max-w-3xl">
          <Badge variant="brand">Yardım Merkezi</Badge>
          <h1 className="mt-4 text-[length:var(--text-h2)] font-bold tracking-[-0.028em] text-[var(--color-navy-900)]">
            Yardıma mı ihtiyacın var?
          </h1>
          <p className="mt-3 text-[length:var(--text-body-lg)] text-[var(--color-slate-600)]">
            Kurulum, güncelleme ve kullanım süreçlerinde en hızlı yanıtlar için
            aşağıdaki rehberleri ve bağlantıları kullanabilirsin.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {QUICK_HELP.map((card, idx) => {
            const Icon = card.icon;
            return (
              <Reveal key={card.title} delay={idx * 0.04}>
                <GlassCard
                  hoverable
                  className="flex h-full flex-col bg-[var(--color-bg-base)]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] bg-white text-[var(--color-brand-primary)] shadow-[var(--shadow-xs)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 text-lg font-semibold text-[var(--color-navy-900)]">
                    {card.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--color-slate-600)]">
                    {card.description}
                  </p>
                  <div className="mt-5">
                    <Button to={card.to} variant="secondary" size="sm">
                      {card.actionLabel}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>

        <GlassCard className="mt-10 bg-[var(--color-bg-base)]">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-info-bg)] text-[var(--color-info-text)]">
              <Info className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2 className="text-xl font-semibold text-[var(--color-navy-900)]">
                İletişim ve Geri Bildirim Notu
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-slate-700)]">
                {siteConfig?.contact.note ??
                  'Resmi kurumsal destek e-posta adresi veya telefon bilgisi henüz bu sayfaya tanımlanmamıştır. Doğrulanmamış iletişim bilgileri şeffaflık ilkemiz gereği paylaşılmaz.'}
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                {siteConfig?.contact.issuesUrl && (
                  <Button
                    href={siteConfig.contact.issuesUrl}
                    target="_blank"
                    variant="primary"
                    size="sm"
                  >
                    Teknik Sorun Bildir (GitHub)
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </Button>
                )}
                {siteConfig?.contact.githubUrl && (
                  <Button
                    href={siteConfig.contact.githubUrl}
                    target="_blank"
                    variant="glass"
                    size="sm"
                  >
                    GitHub Deposu
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </Button>
                )}
                <Button to="/indir#sha256" variant="ghost" size="sm">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  SHA-256 Doğrulama
                </Button>
              </div>
            </div>
          </div>
        </GlassCard>
      </Section>
    </>
  );
}
