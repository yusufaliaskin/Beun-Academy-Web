import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MotionConfig } from 'motion/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AboutPage } from '../../src/pages/AboutPage';
import { DownloadPage } from '../../src/pages/DownloadPage';
import { FaqPage } from '../../src/pages/FaqPage';
import { FeaturesPage } from '../../src/pages/FeaturesPage';
import { NewsPage } from '../../src/pages/NewsPage';
import { PrivacyPage } from '../../src/pages/PrivacyPage';
import { ReleasesPage } from '../../src/pages/ReleasesPage';
import { ScreensPage } from '../../src/pages/ScreensPage';
import { SupportPage } from '../../src/pages/SupportPage';
import { TermsPage } from '../../src/pages/TermsPage';

const VERIFIED_APK_URL =
  'https://github.com/yusufaliaskin/BEUNACADEMY/releases/download/v0.1.3/BEUN-Academy-v0.1.3-android.apk';
const VERIFIED_SHA256 =
  'a29e20cdf9f4c957166c8323aa61776cd1c0439f74e23def24681775ccc0243a';

function renderPage(ui: React.ReactElement) {
  return render(
    <MemoryRouter>
      <MotionConfig reducedMotion="user">{ui}</MotionConfig>
    </MemoryRouter>,
  );
}

describe('Inner pages verification (Wave 3)', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('DownloadPage supports 6-platform switching, Android v0.1.3 QR + SHA-256 copy, and zero fake links on unreleased platforms', async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    const { container } = renderPage(<DownloadPage />);

    await waitFor(() => {
      expect(screen.getByText(VERIFIED_SHA256)).toBeInTheDocument();
    });

    // Android verified APK link + inline SVG QR code
    const apkLink = screen.getByRole('link', { name: /Android için indir/i });
    expect(apkLink).toHaveAttribute('href', VERIFIED_APK_URL);
    expect(container.querySelector('svg[role="img"]')).not.toBeNull();

    // SHA-256 copy feedback
    await user.click(screen.getByRole('button', { name: 'Kopyala' }));
    expect(writeText).toHaveBeenCalledWith(VERIFIED_SHA256);
    expect(
      await screen.findByRole('button', { name: 'Kopyalandı' }),
    ).toBeInTheDocument();

    // Mobile unreleased platforms: iPhone & iPad (zero active download links)
    await user.click(screen.getByRole('tab', { name: /iPhone/i }));
    expect(screen.getByText(/App Store sürümü bulunmuyor/i)).toBeInTheDocument();
    expect(
      screen.queryByRole('link', { name: /indir/i }),
    ).not.toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: /iPad/i }));
    expect(
      screen.queryByRole('link', { name: /indir/i }),
    ).not.toBeInTheDocument();

    // Switch to Masaüstü group -> Windows, macOS, Linux (zero active download links)
    await user.click(screen.getByRole('tab', { name: 'Masaüstü' }));
    expect(
      screen.getByRole('heading', { name: /Windows için BEÜN Academy/i }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('link', { name: /Windows.*indir/i }),
    ).not.toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: /macOS/i }));
    expect(
      screen.queryByRole('link', { name: /indir/i }),
    ).not.toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: /Linux/i }));
    expect(
      screen.queryByRole('link', { name: /indir/i }),
    ).not.toBeInTheDocument();
  });

  it('ReleasesPage lists only verified Android v0.1.3 release', async () => {
    renderPage(<ReleasesPage />);
    expect(
      await screen.findByRole('heading', { name: 'Sürümler' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /BEÜN Academy Android \(APK\) v0\.1\.3/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(VERIFIED_SHA256)).toBeInTheDocument();
  });

  it('FaqPage supports live Turkish search, category filter, and empty-result reset', async () => {
    const user = userEvent.setup();
    renderPage(<FaqPage />);

    await waitFor(() => {
      expect(
        screen.getAllByRole('button').filter((b) => b.hasAttribute('aria-expanded'))
          .length,
      ).toBe(12);
    });

    const installCategoryBtn = screen.getByRole('button', {
      name: 'Android Kurulum',
    });
    await user.click(installCategoryBtn);
    expect(installCategoryBtn).toHaveAttribute('aria-pressed', 'true');

    const searchInput = screen.getByRole('searchbox', { name: 'SSS içinde ara' });
    await user.type(searchInput, 'BİLİNMEYEN');
    await waitFor(() => {
      expect(
        screen.getByRole('button', { name: /Bilinmeyen uygulama/i }),
      ).toBeInTheDocument();
    });

    await user.clear(searchInput);
    await user.type(searchInput, 'OLMAYANTERİMXYZ');
    expect(
      await screen.findByRole('heading', {
        name: 'Aramanızla eşleşen soru bulunamadı',
      }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Filtreleri Sıfırla' }));
    await waitFor(() => {
      expect(
        screen.getAllByRole('button').filter((b) => b.hasAttribute('aria-expanded'))
          .length,
      ).toBe(12);
    });
  });

  it('FeaturesPage, NewsPage, PrivacyPage, TermsPage, SupportPage, AboutPage, and ScreensPage render honestly', async () => {
    const { unmount: u1 } = renderPage(<FeaturesPage />);
    expect(
      await screen.findByRole('heading', {
        name: /Öğrenme deneyiminin her aşaması bir arada/i,
      }),
    ).toBeInTheDocument();
    u1();

    const { unmount: u2 } = renderPage(<NewsPage />);
    expect(
      await screen.findByRole('heading', {
        name: /Henüz yayınlanmış bir duyuru yok/i,
      }),
    ).toBeInTheDocument();
    u2();

    const { unmount: u3 } = renderPage(<PrivacyPage />);
    expect(
      await screen.findByRole('heading', { name: 'Gizlilik Politikası' }),
    ).toBeInTheDocument();
    expect(
      screen.getAllByText('Hukuki Doğrulama Gerekli').length,
    ).toBeGreaterThan(0);
    u3();

    const { unmount: u4 } = renderPage(<TermsPage />);
    expect(
      await screen.findByRole('heading', { name: 'Kullanım Koşulları' }),
    ).toBeInTheDocument();
    expect(
      screen.getAllByText('Hukuki Doğrulama Gerekli').length,
    ).toBeGreaterThan(0);
    u4();

    const { container: supportContainer, unmount: u5 } = renderPage(
      <SupportPage />,
    );
    expect(
      await screen.findByRole('heading', { name: /Yardıma mı ihtiyacın var/i }),
    ).toBeInTheDocument();
    expect(supportContainer.textContent).not.toMatch(
      /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/,
    );
    u5();

    const { unmount: u6 } = renderPage(<AboutPage />);
    expect(
      await screen.findByRole('heading', { name: /Hakkında|Hakkımızda/i }),
    ).toBeInTheDocument();
    u6();

    renderPage(<ScreensPage />);
    expect(
      await screen.findByRole('heading', { name: /Ekranlar/i }),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/Örnek Arayüz/i).length).toBeGreaterThan(0);
  });
});
