export type LegalDocId = 'privacy' | 'terms';

export type LegalOverallStatus = 'draft_review_required' | 'approved';

export interface LegalSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  requiresLegalReview: boolean;
  reviewNote?: string;
}

export interface LegalDocument {
  id: LegalDocId;
  slug: string;
  title: string;
  summary: string;
  lastReviewedAt: string | null;
  version: string | null;
  overallStatus: LegalOverallStatus;
  bannerNotice: string | null;
  sections: LegalSection[];
}
