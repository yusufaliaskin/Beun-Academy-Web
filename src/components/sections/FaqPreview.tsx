import { ArrowRight } from 'lucide-react';
import type { FaqItem } from '../../types';
import { Section } from '../layout/Section';
import { Accordion, Button, Reveal } from '../ui';

interface FaqPreviewProps {
  items: FaqItem[];
}

export function FaqPreview({ items }: FaqPreviewProps) {
  const entries = items.map((item) => ({
    id: item.id,
    title: item.question,
    content: item.answer,
  }));

  return (
    <Section id="sss-ozet" className="bg-[var(--color-bg-base)]">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-brand-primary)]">
                Sıkça Sorulan Sorular
              </p>
              <h2 className="mt-2.5 text-[length:var(--text-h2)] font-bold leading-[1.15] tracking-[-0.025em] text-[var(--color-navy-900)]">
                Merak edilenler
              </h2>
            </div>
            <Button to="/sss" variant="secondary" size="sm">
              Tüm Sorular
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.06} className="mt-8">
          <Accordion items={entries} />
        </Reveal>
      </div>
    </Section>
  );
}
