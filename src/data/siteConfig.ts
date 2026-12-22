import type { AdminPanelConfig, SiteConfig } from '../types';

function readEnvValue(key: string): string | undefined {
  const meta = import.meta as unknown as { env?: Record<string, string | undefined> };
  return meta.env?.[key];
}

function resolveAdminPanelConfig(): AdminPanelConfig {
  const rawUrl = readEnvValue('VITE_ADMIN_PANEL_URL')?.trim();
  if (!rawUrl) {
    return {
      enabled: false,
      url: null,
      label: 'Yönetim Paneli',
      openInNewTab: true,
    };
  }

  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') {
      return {
        enabled: false,
        url: null,
        label: 'Yönetim Paneli',
        openInNewTab: true,
      };
    }

    return {
      enabled: true,
      url: parsed.toString(),
      label: 'Yönetim Paneli',
      openInNewTab: true,
    };
  } catch {
    return {
      enabled: false,
      url: null,
      label: 'Yönetim Paneli',
      openInNewTab: true,
    };
  }
}

function resolveCanonicalBaseUrl(): string | null {
  const rawUrl = readEnvValue('VITE_SITE_URL')?.trim();
  if (!rawUrl) return null;

  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return null;
    }
    return parsed.origin;
  } catch {
    return null;
  }
}

export const siteConfig: SiteConfig = {
  brand: {
    name: 'BEÜN Academy',
    shortName: 'BEÜN Academy',
    tagline: 'Mobil öğrenme deneyimi için sade, hızlı ve odaklı bir dijital akademi.',
    universityRef: 'Bülent Ecevit Üniversitesi öğrencileri ve öğrenmeye meraklı kullanıcılar için tasarlanmış dijital öğrenme platformu',
    logoSrc: '/images/brand/beun-logo.svg',
    logoAlt: 'Bülent Ecevit Üniversitesi resmî logosu',
  },
  navigation: [
    // Header navigation — center: Ana Sayfa, Özellikler, Ekranlar, Hakkında, Haberler; right: Destek, İndir
    { label: 'Ana Sayfa', to: '/', group: 'header' },
    { label: 'Özellikler', to: '/ozellikler', group: 'header' },
    { label: 'Ekranlar', to: '/uygulama-ekranlari', group: 'header' },
    { label: 'Hakkında', to: '/hakkinda', group: 'header' },
    { label: 'Haberler', to: '/haberler', group: 'header' },
    { label: 'Destek', to: '/destek', group: 'header' },
    { label: 'İndir', to: '/indir', group: 'header' },

    // Footer extended navigation (all canonical routes)
    { label: 'Ana Sayfa', to: '/', group: 'footer' },
    { label: 'Hakkında', to: '/hakkinda', group: 'footer' },
    { label: 'Özellikler', to: '/ozellikler', group: 'footer' },
    { label: 'Uygulama Ekranları', to: '/uygulama-ekranlari', group: 'footer' },
    { label: 'İndirme Merkezi', to: '/indir', group: 'footer' },
    { label: 'Sürümler', to: '/surumler', group: 'footer' },
    { label: 'Haberler ve Duyurular', to: '/haberler', group: 'footer' },
    { label: 'Sıkça Sorulan Sorular', to: '/sss', group: 'footer' },
    { label: 'Destek', to: '/destek', group: 'footer' },

    // Legal navigation
    { label: 'Gizlilik Politikası', to: '/gizlilik', group: 'legal' },
    { label: 'Kullanım Koşulları', to: '/kullanim-kosullari', group: 'legal' },
  ],
  adminPanel: resolveAdminPanelConfig(),
  seoDefaults: {
    titleTemplate: '%s | BEÜN Academy',
    defaultTitle: 'BEÜN Academy — Dijital Öğrenme Uygulaması',
    description:
      'BEÜN Academy mobil uygulamasının özellikleri, ekran önizlemeleri, kurulum rehberi ve doğrulanmış Android v0.1.3 indirme bağlantısı.',
    locale: 'tr_TR',
    canonicalBaseUrl: resolveCanonicalBaseUrl(),
    ogImage: null,
    twitterCard: 'summary_large_image',
  },
  contact: {
    supportEmail: null,
    phone: null,
    address: null,
    githubUrl: 'https://github.com/yusufaliaskin/BEUNACADEMY',
    issuesUrl: 'https://github.com/yusufaliaskin/BEUNACADEMY/issues',
    socialLinks: [],
    note: 'Resmî destek e-posta adresi ve kurumsal iletişim kanalları doğrulandığında bu alanda yayınlanacaktır.',
  },
  disclaimers: {
    officialNotice:
      'Bu web sitesi BEÜN Academy v1 tanıtım ve sürüm dağıtım arayüzüdür. Doğrulanmamış kurumsal iletişim bilgileri veya istatistikler yayınlanmaz.',
    previewDataNote:
      'Ekran önizlemeleri aksi belirtilmediği sürece örnek arayüz gösterimidir (mockup) ve temsilî içerik taşır.',
    copyright: 'BEÜN Academy',
  },
};
