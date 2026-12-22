import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumb({ items, className = '' }: BreadcrumbProps) {
  return (
    <nav aria-label="Sayfa yolu" className={`min-w-0 ${className}`}>
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-[var(--color-slate-600)]">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <Fragment key={`${item.label}-${idx}`}>
              <li className="inline-flex items-center">
                {item.to && !isLast ? (
                  <Link
                    to={item.to}
                    className="inline-flex min-h-[32px] items-center rounded text-[var(--color-slate-600)] transition hover:text-[var(--color-brand-primary)]"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span
                    aria-current={isLast ? 'page' : undefined}
                    className="font-medium text-[var(--color-navy-900)]"
                  >
                    {item.label}
                  </span>
                )}
              </li>
              {!isLast && (
                <li aria-hidden="true" className="text-[var(--color-slate-500)]">
                  <ChevronRight className="h-4 w-4" />
                </li>
              )}
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
