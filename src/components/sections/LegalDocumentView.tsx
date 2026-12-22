import { AlertTriangle, FileCheck2 } from 'lucide-react';
import type { LegalDocument } from '../../types';
import { Section } from '../layout/Section';
import { Badge, Breadcrumb, GlassCard, Reveal, SeoHead } from '../ui';
import { buildBreadcrumbListJsonLd } from '../../lib/seo/jsonLd';

interface LegalDocumentViewProps {
  document: LegalDocument | null;
  fallbackTitle: string;
  fallbackDescription: string;
  path: string;
}

export function LegalDocumentView({
  document,
  fallbackTitle,
  fallbackDescription,
  path,
}: LegalDocumentViewProps) {
  const title = document?.title ?? fallbackTitle;
  const summary = document?.summary ?? fallbackDescription;
  const isDraft = document?.overallStatus === 'draft_review_required';

  return (
    <>
      <SeoHead
        title={title}
        description={summary}
        path={path}
        jsonLd={buildBreadcrumbListJsonLd([
          { name: 'Ana Sayfa', itemUrl: '/' },
          { name: title, itemUrl: path },
        ])}
      />

      <Section>
        <Breadcrumb
          items={[{ label: 'Ana Sayfa', to: '/' }, { label: title }]}
        />

        <div className="mt-6 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            {isDraft ? (
              <Badge variant="warning">
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                Taslak — Hukuki İnceleme Gerekli
              </Badge>
            ) : (
              <Badge variant="success">
                <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                Onaylanmış Metin
              </Badge>
            )}
            {document?.version && (
              <Badge variant="neutral">Sürüm {document.version}</Badge>
            )}
          </div>

          <h1 className="mt-4 text-[length:var(--text-h2)] font-bold tracking-[-0.025em] text-[var(--color-navy-900)]">
            {title}
          </h1>
          <p className="mt-3 text-[var(--color-slate-600)]">{summary}</p>
        </div>

        {isDraft && (
          <Reveal className="mt-6">
            <div
              role="note"
              className="rounded-[var(--radius-md)] border border-[rgba(122,76,0,0.22)] bg-[var(--color-warning-bg)] px-5 py-4 text-sm text-[var(--color-warning-text)]"
            >
              <strong className="font-semibold">Önemli Bilgilendirme: </strong>
              {document?.bannerNotice ??
                'Bu belge taslak niteliğindedir ve yayına alınmadan önce hukuki inceleme ve onay gerektirir.'}
            </div>
          </Reveal>
        )}

        {document && document.sections.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <aside className="lg:col-span-4">
              <GlassCard padding="sm" className="lg:sticky lg:top-[calc(var(--nav-height)+24px)]">
                <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-slate-600)]">
                  Bölümler
                </h2>
                <nav aria-label="Belge bölümleri" className="mt-3">
                  <ul className="space-y-1">
                    {document.sections.map((section) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="flex min-h-[36px] items-center rounded-[var(--radius-sm)] px-2.5 text-sm text-[var(--color-slate-700)] transition hover:bg-[var(--color-brand-soft)] hover:text-[var(--color-brand-primary)]"
                        >
                          {section.heading}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </GlassCard>
            </aside>

            <div className="space-y-5 lg:col-span-8">
              {document.sections.map((section, idx) => (
                <Reveal key={section.id} delay={idx * 0.03}>
                  <GlassCard id={section.id}>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <h2 className="text-xl font-semibold text-[var(--color-navy-900)]">
                        {section.heading}
                      </h2>
                      {section.requiresLegalReview && (
                        <Badge variant="warning">
                          Hukuki Doğrulama Gerekli
                        </Badge>
                      )}
                    </div>

                    <div className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--color-slate-700)]">
                      {section.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>

                    {section.bullets && section.bullets.length > 0 && (
                      <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-[var(--color-slate-700)]">
                        {section.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    )}

                    {section.reviewNote && (
                      <p className="mt-4 rounded-[var(--radius-sm)] bg-[var(--color-bg-base)] px-3.5 py-2.5 text-xs text-[var(--color-slate-600)]">
                        <strong className="font-semibold">İnceleme Notu: </strong>
                        {section.reviewNote}
                      </p>
                    )}
                  </GlassCard>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </Section>
    </>
  );
}
