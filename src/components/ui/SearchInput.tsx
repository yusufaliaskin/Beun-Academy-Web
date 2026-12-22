import { useId } from 'react';
import { Search, X } from 'lucide-react';

export interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
  clearLabel?: string;
  className?: string;
}

export function SearchInput({
  value,
  onChange,
  placeholder = 'Sorularda veya konularda ara...',
  label = 'Arama',
  clearLabel = 'Aramayı temizle',
  className = '',
}: SearchInputProps) {
  const inputId = useId();

  return (
    <div className={`relative w-full min-w-0 ${className}`}>
      <label htmlFor={inputId} className="sr-only">
        {label}
      </label>
      <Search
        className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[var(--color-slate-500)]"
        aria-hidden="true"
      />
      <input
        id={inputId}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="glass-surface-strong min-h-[48px] w-full rounded-full py-2.5 pr-12 pl-11 text-sm text-[var(--color-navy-900)] placeholder:text-[var(--color-slate-500)] transition focus:border-[var(--color-brand-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-glow)]"
      />
      {value.length > 0 && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label={clearLabel}
          className="absolute top-1/2 right-1.5 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-[var(--color-slate-600)] transition hover:bg-black/5 hover:text-[var(--color-navy-900)]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
