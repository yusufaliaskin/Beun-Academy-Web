import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { contentRepository } from '../../lib/content';

const PRODUCT_LINKS = [
  { label: 'Ana Sayfa', to: '/' },
  { label: 'Özellikler', to: '/ozellikler' },
  { label: 'Ekranlar', to: '/uygulama-ekranlari' },
  { label: 'İndir', to: '/indir' },
  { label: 'Sürümler', to: '/surumler' },
];

const INFO_LINKS = [
  { label: 'Hakkında', to: '/hakkinda' },
  { label: 'Haberler', to: '/haberler' },
  { label: 'Sıkça Sorulan Sorular', to: '/sss' },
  { label: 'Destek', to: '/destek' },
];

const LEGAL_LINKS = [
  { label: 'Gizlilik Politikası', to: '/gizlilik' },
  { label: 'Kullanım Koşulları', to: '/kullanim-kosullari' },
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

export function Footer() {
  const [logoSrc, setLogoSrc] = useState('/images/brand/beun-logo.svg');
  const [logoAlt, setLogoAlt] = useState(
    'Bülent Ecevit Üniversitesi resmî logosu',
  );
  const adminLink = getValidatedAdminLink();
  const year = new Date().getFullYear();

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
    <footer className="border-t border-[var(--color-border-subtle)] bg-white">
      <div className="page-container py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="min-w-0">
            <Link
              to="/"
              className="inline-flex items-center gap-3 text-[var(--color-navy-900)] no-underline"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white p-1 shadow-[var(--shadow-xs)] ring-1 ring-black/5">
                <img
                  src={logoSrc}
                  alt={logoAlt}
                  width={36}
                  height={36}
                  className="h-9 w-9 shrink-0 object-contain"
                />
              </span>
              <span className="text-base font-semibold tracking-tight">
                BEÜN Academy
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-[var(--color-slate-600)]">
              Öğrenme yolları, video dersler, interaktif değerlendirmeler ve
              ilerleme takibini tek platformda birleştiren dijital eğitim
              deneyimi.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-slate-600)]">
              Platform
            </h2>
            <ul className="mt-4 space-y-2">
              {PRODUCT_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex min-h-[32px] items-center text-sm text-[var(--color-slate-700)] transition hover:text-[var(--color-brand-primary)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-slate-600)]">
              Bilgi ve Destek
            </h2>
            <ul className="mt-4 space-y-2">
              {INFO_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex min-h-[32px] items-center text-sm text-[var(--color-slate-700)] transition hover:text-[var(--color-brand-primary)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              {adminLink && (
                <li>
                  <a
                    href={adminLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[32px] items-center text-sm text-[var(--color-slate-700)] transition hover:text-[var(--color-brand-primary)]"
                  >
                    {adminLink.label}
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-slate-600)]">
              Yasal
            </h2>
            <ul className="mt-4 space-y-2">
              {LEGAL_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex min-h-[32px] items-center text-sm text-[var(--color-slate-700)] transition hover:text-[var(--color-brand-primary)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[var(--color-border-subtle)] pt-6 text-xs text-[var(--color-slate-600)] sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} BEÜN Academy. Tüm hakları saklıdır.</p>
          <p>Android v0.1.3 yayında · Diğer platformlar henüz yayımlanmadı</p>
        </div>
      </div>
    </footer>
  );
}
