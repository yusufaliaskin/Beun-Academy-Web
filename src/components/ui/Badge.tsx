import type { ReactNode } from 'react';

export type BadgeVariant = 'brand' | 'neutral' | 'success' | 'warning' | 'glass';

export interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  brand:
    'bg-[var(--color-brand-soft)] text-[var(--color-brand-primary)] border border-[rgba(0,50,160,0.14)]',
  neutral:
    'bg-[var(--color-bg-muted)] text-[var(--color-slate-700)] border border-[var(--color-border-subtle)]',
  success:
    'bg-[var(--color-success-bg)] text-[var(--color-success-text)] border border-[rgba(15,81,50,0.16)]',
  warning:
    'bg-[var(--color-warning-bg)] text-[var(--color-warning-text)] border border-[rgba(122,76,0,0.16)]',
  glass:
    'glass-surface text-[var(--color-navy-900)]',
};

export function Badge({
  children,
  variant = 'brand',
  className = '',
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold leading-none whitespace-nowrap ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
