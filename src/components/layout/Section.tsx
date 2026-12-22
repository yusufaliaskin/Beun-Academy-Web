import type { ReactNode } from 'react';

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
}

export function Section({
  id,
  children,
  className = '',
  containerClassName = '',
}: SectionProps) {
  return (
    <section
      id={id}
      className={`py-[var(--space-section-y)] ${className}`}
    >
      <div className={`page-container min-w-0 ${containerClassName}`}>
        {children}
      </div>
    </section>
  );
}
