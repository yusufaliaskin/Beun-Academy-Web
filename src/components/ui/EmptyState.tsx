import type { ReactNode } from 'react';
import { Inbox } from 'lucide-react';
import { GlassCard } from './GlassCard';
import { Button } from './Button';

export interface EmptyStateProps {
  title: string;
  description: string;
  icon?: ReactNode;
  actionLabel?: string;
  actionTo?: string;
  className?: string;
}

export function EmptyState({
  title,
  description,
  icon,
  actionLabel,
  actionTo,
  className = '',
}: EmptyStateProps) {
  return (
    <GlassCard
      className={`mx-auto max-w-xl text-center ${className}`}
      padding="lg"
    >
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-brand-soft)] text-[var(--color-brand-primary)]">
        {icon ?? <Inbox className="h-6 w-6" aria-hidden="true" />}
      </div>
      <h2 className="mt-4 text-xl font-semibold text-[var(--color-navy-900)]">
        {title}
      </h2>
      <p className="mt-2 text-sm text-[var(--color-slate-600)]">
        {description}
      </p>
      {actionLabel && actionTo && (
        <div className="mt-6">
          <Button to={actionTo} variant="secondary">
            {actionLabel}
          </Button>
        </div>
      )}
    </GlassCard>
  );
}
