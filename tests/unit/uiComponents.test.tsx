import { useState } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import {
  Accordion,
  Breadcrumb,
  Button,
  EmptyState,
  Modal,
  SearchInput,
  SeoHead,
} from '../../src/components/ui';
import { ScreensPreview } from '../../src/components/sections/ScreensPreview';
import {
  buildBreadcrumbListJsonLd,
  buildFaqPageJsonLd,
  buildOrganizationJsonLd,
  buildSoftwareApplicationJsonLd,
} from '../../src/lib/seo/jsonLd';

describe('UI Design System components', () => {
  it('Button renders button, internal Link, and safe external anchor across variants', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <MemoryRouter>
        <Button variant="primary" size="lg" onClick={onClick}>
          Birincil
        </Button>
        <Button variant="secondary" to="/indir">
          İndirme Merkezi
        </Button>
        <Button
          variant="glass"
          href="https://github.com/yusufaliaskin/BEUNACADEMY"
          target="_blank"
        >
          GitHub
        </Button>
        <Button variant="ghost" size="sm">
          İptal
        </Button>
      </MemoryRouter>,
    );

    const primaryBtn = screen.getByRole('button', { name: 'Birincil' });
    await user.click(primaryBtn);
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(primaryBtn).toHaveClass('min-h-[50px]');

    const internalLink = screen.getByRole('link', { name: 'İndirme Merkezi' });
    expect(internalLink).toHaveAttribute('href', '/indir');

    const externalLink = screen.getByRole('link', { name: 'GitHub' });
    expect(externalLink).toHaveAttribute('target', '_blank');
    expect(externalLink).toHaveAttribute('rel', 'noopener noreferrer');

    expect(screen.getByRole('button', { name: 'İptal' })).toHaveClass(
      'min-h-[44px]',
    );
  });

  it('Accordion toggles aria-expanded, maps aria-controls, and supports keyboard activation', async () => {
    const user = userEvent.setup();
    render(
      <Accordion
        items={[
          { id: 'q1', title: 'Soru 1', content: 'Cevap 1 içeriği' },
          { id: 'q2', title: 'Soru 2', content: 'Cevap 2 içeriği' },
        ]}
      />,
    );

    const trigger1 = screen.getByRole('button', { name: 'Soru 1' });
    const trigger2 = screen.getByRole('button', { name: 'Soru 2' });
    expect(trigger1).toHaveAttribute('aria-expanded', 'false');
    expect(trigger2).toHaveAttribute('aria-expanded', 'false');

    await user.click(trigger1);
    expect(trigger1).toHaveAttribute('aria-expanded', 'true');
    const panelId = trigger1.getAttribute('aria-controls');
    expect(panelId).toBeTruthy();
    expect(screen.getByRole('region', { name: 'Soru 1' })).toHaveAttribute(
      'id',
      panelId,
    );

    trigger2.focus();
    await user.keyboard('{Enter}');
    expect(trigger2).toHaveAttribute('aria-expanded', 'true');
    expect(trigger1).toHaveAttribute('aria-expanded', 'false');
  });

  it('SearchInput updates value on typing and clears via clear button', async () => {
    const user = userEvent.setup();
    function ControlledSearch() {
      const [query, setQuery] = useState('');
      return <SearchInput value={query} onChange={setQuery} />;
    }

    render(<ControlledSearch />);
    const input = screen.getByRole('searchbox', { name: 'Arama' });
    expect(
      screen.queryByRole('button', { name: 'Aramayı temizle' }),
    ).not.toBeInTheDocument();

    await user.type(input, 'İndirme');
    expect(input).toHaveValue('İndirme');

    const clearBtn = screen.getByRole('button', { name: 'Aramayı temizle' });
    await user.click(clearBtn);
    expect(input).toHaveValue('');
  });

  it('Modal renders accessible dialog, locks body scroll, and closes on Escape', () => {
    const onClose = vi.fn();
    const { rerender } = render(
      <Modal isOpen={false} onClose={onClose} title="Önizleme">
        <p>Modal içeriği</p>
      </Modal>,
    );

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    rerender(
      <Modal isOpen={true} onClose={onClose} title="Önizleme">
        <p>Modal içeriği</p>
      </Modal>,
    );

    const dialog = screen.getByRole('dialog', { name: 'Önizleme' });
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(document.body.style.overflow).toBe('hidden');
    expect(screen.getByText('Modal içeriği')).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);

    rerender(
      <Modal isOpen={false} onClose={onClose} title="Önizleme">
        <p>Modal içeriği</p>
      </Modal>,
    );
    expect(document.body.style.overflow).toBe('');
  });

  it('EmptyState renders title, description, and optional action link', () => {
    render(
      <MemoryRouter>
        <EmptyState
          title="Henüz duyuru yok"
          description="Yeni duyurular burada yayınlanacaktır."
          actionLabel="İndirmeye Git"
          actionTo="/indir"
        />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { name: 'Henüz duyuru yok' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Yeni duyurular burada yayınlanacaktır.'),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'İndirmeye Git' }),
    ).toHaveAttribute('href', '/indir');
  });

  it('Breadcrumb renders navigation landmark with aria-current on the last item', () => {
    render(
      <MemoryRouter>
        <Breadcrumb
          items={[{ label: 'Ana Sayfa', to: '/' }, { label: 'Özellikler' }]}
        />
      </MemoryRouter>,
    );

    const nav = screen.getByRole('navigation', { name: 'Sayfa yolu' });
    expect(nav).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ana Sayfa' })).toHaveAttribute(
      'href',
      '/',
    );
    expect(screen.getByText('Özellikler')).toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  it('SeoHead updates title, meta description, canonical, OG tags, and JSON-LD', () => {
    const jsonLd = buildSoftwareApplicationJsonLd({
      name: 'BEÜN Academy',
      version: '0.1.3',
      downloadUrl:
        'https://github.com/yusufaliaskin/BEUNACADEMY/releases/download/v0.1.3/BEUN-Academy-v0.1.3-android.apk',
      operatingSystem: 'Android',
      fileSizeBytes: 107636936,
      datePublished: '2026-12-21',
    });

    const { rerender } = render(
      <SeoHead
        title="İndir"
        description="Doğrulanmış Android APK indirme sayfası."
        path="/indir"
        jsonLd={jsonLd}
      />,
    );

    expect(document.title).toBe('İndir | BEÜN Academy');
    expect(
      document.head.querySelector('meta[name="description"]'),
    ).toHaveAttribute('content', 'Doğrulanmış Android APK indirme sayfası.');
    expect(
      document.head.querySelector('link[rel="canonical"]')?.getAttribute('href'),
    ).toContain('/indir');
    expect(
      document.head.querySelector('meta[property="og:locale"]'),
    ).toHaveAttribute('content', 'tr_TR');

    const script = document.getElementById('beun-seo-jsonld');
    expect(script).not.toBeNull();
    const parsed = JSON.parse(script?.textContent ?? '{}');
    expect(parsed['@type']).toBe('SoftwareApplication');
    expect(parsed.softwareVersion).toBe('0.1.3');
    expect(parsed.aggregateRating).toBeUndefined();

    rerender(
      <SeoHead
        title="BEÜN Academy"
        description="Ana sayfa açıklaması."
        path="/"
      />,
    );
    expect(document.title).toBe('BEÜN Academy');
    expect(document.getElementById('beun-seo-jsonld')).toBeNull();
  });

  it('jsonLd builders produce valid schema objects without fabricated ratings', () => {
    const org = buildOrganizationJsonLd({ name: 'BEÜN Academy' });
    expect(org['@type']).toBe('Organization');

    const faq = buildFaqPageJsonLd([
      { question: 'Soru?', answer: 'Cevap.' },
    ]);
    expect(faq['@type']).toBe('FAQPage');

    const crumbs = buildBreadcrumbListJsonLd([
      { name: 'Ana Sayfa', itemUrl: 'https://example.com/' },
      { name: 'SSS' },
    ]);
    expect(crumbs['@type']).toBe('BreadcrumbList');
  });

  it('ScreensPreview renders <img> for real_screenshot and mockup badge for illustrative_mockup', () => {
    render(
      <MemoryRouter>
        <ScreensPreview
          screens={[
            {
              id: 'real-1',
              title: 'Gerçek Ana Ekran',
              caption: 'Uygulamadan gerçek görüntü',
              description: 'Gerçek ekran açıklaması',
              assetType: 'real_screenshot',
              platform: 'android',
              imageSrc: '/images/screens/home-android.webp',
              imageAlt: 'BEÜN Academy gerçek ana ekran görüntüsü',
              aspectRatio: '9/19.5',
              badgeLabel: 'Gerçek Ekran Görüntüsü',
              isMockup: false,
              highlights: ['Ana sayfa'],
              order: 1,
            },
            {
              id: 'mockup-1',
              title: 'Mockup Ekran',
              caption: 'Temsilî arayüz çizimi',
              description: 'Mockup açıklaması',
              assetType: 'illustrative_mockup',
              platform: 'android',
              imageSrc: null,
              imageAlt: 'Örnek mockup çizimi',
              aspectRatio: '9/19.5',
              badgeLabel: 'Örnek Arayüz',
              isMockup: true,
              highlights: ['Quiz'],
              order: 2,
            },
          ]}
        />
      </MemoryRouter>,
    );

    const img = screen.getByRole('img', {
      name: 'BEÜN Academy gerçek ana ekran görüntüsü',
    });
    expect(img).toHaveAttribute('src', '/images/screens/home-android.webp');
    expect(img).toHaveAttribute('loading', 'lazy');
    expect(img).toHaveAttribute('decoding', 'async');
    expect(screen.getByText('Gerçek Ekran Görüntüsü')).toBeInTheDocument();
    expect(screen.getByText('Örnek Arayüz')).toBeInTheDocument();
  });
});
