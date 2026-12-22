import { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { X } from 'lucide-react';
import { Button } from '../ui/Button';

export interface NavEntry {
  label: string;
  to: string;
}

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: NavEntry[];
  logoSrc: string;
  logoAlt: string;
  adminLink?: { label: string; url: string } | null;
}

export function MobileDrawer({
  isOpen,
  onClose,
  items,
  logoSrc,
  logoAlt,
  adminLink,
}: MobileDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[var(--z-mobile-drawer)] lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobil navigasyon menüsü"
    >
      <div
        className="absolute inset-0 bg-[var(--color-navy-950)]/35 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className="absolute inset-y-0 right-0 flex w-full max-w-[320px] flex-col bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-[var(--color-border-subtle)] pb-4">
          <span className="inline-flex items-center gap-2.5 text-base font-semibold tracking-tight text-[var(--color-navy-900)]">
            <img
              src={logoSrc}
              alt={logoAlt}
              width={32}
              height={32}
              className="h-8 w-8 shrink-0 object-contain"
            />
            BEÜN Academy
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Menüyü kapat"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--color-navy-900)] transition hover:bg-[var(--color-brand-soft)]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav className="mt-6 flex flex-1 flex-col gap-1" aria-label="Mobil ana menü">
          {items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={onClose}
              className={({ isActive }) =>
                `flex min-h-[44px] items-center rounded-[var(--radius-sm)] px-4 text-base font-medium transition ${
                  isActive
                    ? 'bg-[var(--color-brand-soft)] text-[var(--color-brand-primary)]'
                    : 'text-[var(--color-navy-900)] hover:bg-black/5'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          {adminLink && (
            <a
              href={adminLink.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="mt-3 flex min-h-[44px] items-center rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] px-4 text-sm font-medium text-[var(--color-slate-600)] transition hover:bg-black/5"
            >
              {adminLink.label}
            </a>
          )}
        </nav>

        <Button
          to="/indir"
          variant="primary"
          size="lg"
          fullWidth
          onClick={onClose}
          className="mt-6"
        >
          Uygulamayı İndir
        </Button>
      </aside>
    </div>
  );
}
