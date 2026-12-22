import type { HTMLAttributes, ReactNode } from 'react';

export interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  strong?: boolean;
  hoverable?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const PADDING_CLASSES: Record<NonNullable<GlassCardProps['padding']>, string> = {
  none: '',
  sm: 'p-4 sm:p-5',
  md: 'p-6 sm:p-7',
  lg: 'p-7 sm:p-10',
};

export function GlassCard({
  children,
  strong = false,
  hoverable = false,
  padding = 'md',
  className = '',
  ...rest
}: GlassCardProps) {
  const classes = [
    strong ? 'glass-surface-strong' : 'glass-surface',
    hoverable ? 'glass-card-hover' : '',
    'rounded-[var(--radius-lg)] min-w-0',
    PADDING_CLASSES[padding],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} {...rest}>
      {children}
    </div>
  );
}
