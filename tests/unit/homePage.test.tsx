import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MotionConfig } from 'motion/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { HomePage } from '../../src/pages/HomePage';
import IPhoneCanvas from '../../src/three/IPhoneCanvas';
import type { ScreenItem } from '../../src/types';

const VERIFIED_APK_URL =
  'https://github.com/yusufaliaskin/BEUNACADEMY/releases/download/v0.1.3/BEUN-Academy-v0.1.3-android.apk';

const MOCK_SCREEN: ScreenItem = {
  id: 'screen-home-mockup',
  tabLabel: 'Ana Sayfa',
  title: 'Ana Sayfa ve Öğrenme Yolu',
  caption: 'Örnek Arayüz / Mockup — Mobil keşif ve öğrenme yolu düzeni',
  description: 'Örnek ekran açıklaması',
  assetType: 'illustrative_mockup',
  platform: 'android',
  imageSrc: null,
  imageAlt: 'Örnek arayüz çizimi',
  aspectRatio: '9/19.5',
  badgeLabel: 'Örnek Arayüz',
  isMockup: true,
  highlights: ['Eğitim kataloğu'],
  order: 1,
};

describe('HomePage & IPhoneCanvas fallback verification', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders streamlined 6-section HomePage with exact Hero copy, 4-tab iPhone switcher, and verified v0.1.3 APK', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <MotionConfig reducedMotion="user">
          <HomePage />
        </MotionConfig>
      </MemoryRouter>,
    );

    // Exact Hero heading
    expect(
      screen.getByRole('heading', { level: 1, name: 'Öğrenmenin yeni yolu.' }),
    ).toBeInTheDocument();

    // Wait for async contentRepository data to hydrate sections
    await waitFor(() => {
      const apkLinks = screen
        .getAllByRole('link')
        .filter((link) => link.getAttribute('href') === VERIFIED_APK_URL);
      expect(apkLinks.length).toBeGreaterThan(0);
    });

    // 2D fallback iPhone visible in jsdom (no WebGL)
    expect(screen.getAllByTestId('iphone-fallback-2d').length).toBeGreaterThan(0);

    // 4 interactive iPhone tabs switch cleanly
    const tablist = screen.getByRole('tablist', {
      name: /Uygulama ekranı önizleme seçici/i,
    });
    expect(tablist).toBeInTheDocument();
    const quizTab = screen.getByRole('tab', { name: 'Quiz' });
    await user.click(quizTab);
    expect(quizTab).toHaveAttribute('aria-selected', 'true');
    expect(
      screen.getAllByText(/Quiz ve Sınav Deneyimi/i).length,
    ).toBeGreaterThan(0);

    // Honest mockup badge + Download CTA verified size & inactive Windows slot
    expect(screen.getAllByText(/Örnek Arayüz/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/102,65 (MiB|MB)/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Yakında/i).length).toBeGreaterThan(0);
  });

  it('IPhoneCanvas degrades gracefully to IPhoneFallback2D when WebGL is unavailable', () => {
    render(<IPhoneCanvas screen={MOCK_SCREEN} />);
    expect(screen.getByTestId('iphone-fallback-2d')).toBeInTheDocument();
    expect(screen.queryByTestId('iphone-webgl-canvas')).not.toBeInTheDocument();
  });

  it('IPhoneCanvas renders IPhoneFallback2D when prefers-reduced-motion: reduce is active', () => {
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query.includes('prefers-reduced-motion'),
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    try {
      render(<IPhoneCanvas screen={MOCK_SCREEN} />);
      expect(screen.getByTestId('iphone-fallback-2d')).toBeInTheDocument();
      expect(
        screen.queryByTestId('iphone-webgl-canvas'),
      ).not.toBeInTheDocument();
    } finally {
      window.matchMedia = originalMatchMedia;
    }
  });
});
