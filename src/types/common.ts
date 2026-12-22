/**
 * Shared content primitives for BEÜN Academy static data layer.
 * Designed so v1 TypeScript data maps cleanly to a future Admin Panel / CMS API.
 */

export type VerificationStatus = 'verified' | 'pending_verification' | 'placeholder';

export interface ContentMeta {
  id: string;
  slug?: string;
  updatedAt: string | null;
  verified: boolean;
  status?: VerificationStatus;
  isDemo?: boolean;
}

/** Turkish v1 text type; keeps future i18n migration explicit. */
export type LocalizedText = string;

export interface EmptyStateCopy {
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
}

export interface CtaLink {
  label: string;
  to: string;
  external?: boolean;
}
