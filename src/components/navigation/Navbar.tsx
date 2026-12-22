import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { contentRepository } from '../../lib/content';
import { Button } from '../ui/Button';
import { MobileDrawer, type NavEntry } from './MobileDrawer';

const CENTER_NAV_ITEMS: NavEntry[] = [
  { label: 'Ana Sayfa', to: '/' },
  { label: 'Özellikler', to: '/ozellikler' },
  { label: 'Ekranlar', to: '/uygulama-ekranlari' },
  { label: 'Hakkında', to: '/hakkinda' },
  { label: 'Haberler', to: '/haberler' },
];

const MOBILE_NAV_ITEMS: NavEntry[] = [
  ...CENTER_NAV_ITEMS,
  { label: 'Sürümler', to: '/surumler' },
  { label: 'SSS', to: '/sss' },
  { label: 'Destek', to: '/destek' },
];

function getValidatedAdminLink(): { label: string; url: string } | null {
  const raw = import.meta.env.VITE_ADMIN_PANEL_URL;
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed.startsWith('https://')) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') return null;
    return { label: 'Yönetim Paneli', url: parsed.toString() };
  } catch {
    return null;
  }
}

export function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [logoSrc, setLogoSrc] = useState('/images/brand/beun-logo.svg');
  const [logoAlt, setLogoAlt] = useState(
    'Bülent Ecevit Üniversitesi resmî logosu',
  );
  const adminLink = getValidatedAdminLink();

  useEffect(() => {
    let active = true;
    void contentRepository.getSiteConfig().then((cfg) => {
      if (!active) return;
      if (cfg.brand.logoSrc) setLogoSrc(cfg.brand.logoSrc);
      if (cfg.brand.logoAlt) setLogoAlt(cfg.brand.logoAlt);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <header className="glass-nav sticky top-0 z-[var(--z-sticky-nav)] h-[var(--nav-height)]">
        <div className="page-container flex h-full items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2.5 text-[var(--color-navy-900)] no-underline"
            aria-label="BEÜN Academy Ana Sayfa"
          >
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white p-1 shadow-[var(--shadow-xs)] ring-1 ring-black/5">
              <img
                src={logoSrc}
                alt={logoAlt}
                width={36}
                height={36}
                className="h-9 w-9 shrink-0 object-contain"
              />
            </span>
            <span className="text-[15px] font-semibold tracking-tight text-[var(--color-navy-900)] sm:text-base">
              BEÜN Academy
            </span>
          </Link>

          <nav
            className="hidden items-center gap-0.5 lg:flex"
            aria-label="Ana navigasyon"
          >
            {CENTER_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `inline-flex min-h-[38px] items-center rounded-full px-3.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-[var(--color-brand-soft)] text-[var(--color-brand-primary)]'
                      : 'text-[var(--color-slate-700)] hover:bg-black/5 hover:text-[var(--color-navy-900)]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-1.5 lg:flex">
            {adminLink && (
              <a
                href={adminLink.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center rounded-full px-3 text-sm font-medium text-[var(--color-slate-600)] transition hover:bg-black/5 hover:text-[var(--color-navy-900)]"
              >
                {adminLink.label}
              </a>
            )}
            <NavLink
              to="/destek"
              className={({ isActive }) =>
                `inline-flex min-h-[38px] items-center rounded-full px-3.5 text-sm font-medium transition ${
                  isActive
                    ? 'bg-[var(--color-brand-soft)] text-[var(--color-brand-primary)]'
                    : 'text-[var(--color-slate-700)] hover:bg-black/5 hover:text-[var(--color-navy-900)]'
                }`
              }
            >
              Destek
            </NavLink>
            <Button to="/indir" variant="primary" size="sm">
              İndir
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Menüyü aç"
            aria-expanded={drawerOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--color-navy-900)] transition hover:bg-black/5 lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      <MobileDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        items={MOBILE_NAV_ITEMS}
        logoSrc={logoSrc}
        logoAlt={logoAlt}
        adminLink={adminLink}
      />
    </>
  );
}
