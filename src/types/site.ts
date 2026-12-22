export type NavGroup = 'header' | 'footer' | 'legal';

export interface NavItem {
  label: string;
  to: string;
  group: NavGroup;
  external?: boolean;
  description?: string;
}

export interface SocialLink {
  id: string;
  label: string;
  href: string;
  iconKey: string;
}

export interface BrandConfig {
  name: string;
  shortName: string;
  tagline: string;
  universityRef: string;
  logoSrc: string;
  logoAlt: string;
}

export interface AdminPanelConfig {
  enabled: boolean;
  url: string | null;
  label: string;
  openInNewTab: boolean;
}

export interface SeoDefaults {
  titleTemplate: string;
  defaultTitle: string;
  description: string;
  locale: 'tr_TR';
  canonicalBaseUrl: string | null;
  ogImage: string | null;
  twitterCard: 'summary_large_image';
}

export interface ContactConfig {
  supportEmail: string | null;
  phone: string | null;
  address: string | null;
  githubUrl: string | null;
  issuesUrl: string | null;
  socialLinks: SocialLink[];
  note: string;
}

export interface SiteDisclaimers {
  officialNotice: string;
  previewDataNote: string;
  copyright: string;
}

export interface SiteConfig {
  brand: BrandConfig;
  navigation: NavItem[];
  adminPanel: AdminPanelConfig;
  seoDefaults: SeoDefaults;
  contact: ContactConfig;
  disclaimers: SiteDisclaimers;
}
