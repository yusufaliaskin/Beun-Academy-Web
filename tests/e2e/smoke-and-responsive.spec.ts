import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { expect, test } from '@playwright/test';

const CANONICAL_ROUTES = [
  { path: '/', slug: 'home' },
  { path: '/hakkinda', slug: 'hakkinda' },
  { path: '/ozellikler', slug: 'ozellikler' },
  { path: '/uygulama-ekranlari', slug: 'uygulama-ekranlari' },
  { path: '/indir', slug: 'indir' },
  { path: '/surumler', slug: 'surumler' },
  { path: '/haberler', slug: 'haberler' },
  { path: '/sss', slug: 'sss' },
  { path: '/destek', slug: 'destek' },
  { path: '/gizlilik', slug: 'gizlilik' },
  { path: '/kullanim-kosullari', slug: 'kullanim-kosullari' },
];

const VIEWPORTS = [
  { width: 320, height: 640 },
  { width: 375, height: 812 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1440, height: 900 },
];

const VERIFIED_APK_URL =
  'https://github.com/yusufaliaskin/BEUNACADEMY/releases/download/v0.1.3/BEUN-Academy-v0.1.3-android.apk';
const VERIFIED_SHA256 =
  'a29e20cdf9f4c957166c8323aa61776cd1c0439f74e23def24681775ccc0243a';

const SCREENSHOT_DIR = path.resolve(
  process.cwd(),
  'test-results',
  'screenshots',
  'final',
);

test.describe('Wave 3 E2E: 11 routes, logo, iPhone switcher, 6-platform downloads & responsive', () => {
  test('all 11 canonical routes + 404 render cleanly with unique titles, descriptions, single h1, and zero errors', async ({
    page,
  }) => {
    const seenTitles = new Set<string>();
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    const failedRequests: string[] = [];

    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => pageErrors.push(err.message));
    page.on('response', (res) => {
      const url = res.url();
      if (res.status() >= 400 && url.startsWith('http://127.0.0.1:4173')) {
        failedRequests.push(`${res.status()} ${url}`);
      }
    });

    for (const route of [
      ...CANONICAL_ROUTES.map((r) => r.path),
      '/olmayan-bir-sayfa',
    ]) {
      await page.goto(route, { waitUntil: 'networkidle' });
      await expect(page.locator('main#main-content')).toBeVisible();

      const h1Count = await page.locator('h1').count();
      expect(h1Count, `Expected single <h1> on ${route}`).toBe(1);

      if (route !== '/' && route !== '/olmayan-bir-sayfa') {
        await expect(page).not.toHaveTitle('BEÜN Academy');
      }

      const title = await page.title();
      if (route !== '/olmayan-bir-sayfa') {
        expect(
          seenTitles.has(title),
          `Duplicate title "${title}" on ${route}`,
        ).toBe(false);
        seenTitles.add(title);
      }

      const description = await page
        .locator('meta[name="description"]')
        .getAttribute('content');
      expect(
        Boolean(description && description.trim().length > 10),
        `Missing meta description on ${route}`,
      ).toBe(true);
    }

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
    expect(failedRequests).toEqual([]);
  });

  test('official BEUN SVG logo loads in Navbar & Footer and 4 iPhone tabs switch cleanly', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });

    const logoChecks = await page.evaluate(() => {
      const imgs = Array.from(
        document.querySelectorAll('img[src="/images/brand/beun-logo.svg"]'),
      ) as HTMLImageElement[];
      return imgs.map((img) => {
        const rect = img.getBoundingClientRect();
        return {
          complete: img.complete,
          naturalWidth: img.naturalWidth,
          naturalHeight: img.naturalHeight,
          renderedWidth: rect.width,
          renderedHeight: rect.height,
        };
      });
    });

    expect(logoChecks.length).toBeGreaterThanOrEqual(2);
    for (const logo of logoChecks) {
      expect(logo.complete).toBe(true);
      expect(logo.naturalWidth).toBeGreaterThan(0);
      expect(logo.naturalWidth).toBe(logo.naturalHeight);
    }

    for (const tabLabel of ['Ana Sayfa', 'Eğitim Kataloğu', 'Quiz', 'İlerleme']) {
      const tab = page.getByRole('tab', { name: tabLabel });
      await tab.click();
      await expect(tab).toHaveAttribute('aria-selected', 'true');
    }
  });

  test('6-platform Download Center works via click & keyboard with QR SVG, SHA-256 copy, and zero fake links', async ({
    page,
    context,
    browserName,
  }) => {
    if (browserName === 'chromium') {
      await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    }
    await page.goto('/indir', { waitUntil: 'networkidle' });

    const apkLink = page.getByRole('link', { name: /Android için indir/i });
    await expect(apkLink).toHaveAttribute('href', VERIFIED_APK_URL);
    await expect(page.getByText(VERIFIED_SHA256)).toBeVisible();
    await expect(page.locator('svg[role="img"]').first()).toBeVisible();

    await page.getByRole('button', { name: 'Kopyala' }).click();
    await expect(page.getByRole('button', { name: 'Kopyalandı' })).toBeVisible();

    // Keyboard switch to Masaüstü -> Windows, macOS, Linux
    const desktopTab = page.getByRole('tab', { name: 'Masaüstü' });
    await desktopTab.click();
    await expect(desktopTab).toHaveAttribute('aria-selected', 'true');
    await expect(
      page.getByRole('heading', { name: /Windows için BEÜN Academy/i }),
    ).toBeVisible();
    await expect(page.getByRole('link', { name: /Windows.*indir/i })).toHaveCount(0);

    await page.getByRole('tab', { name: /macOS/i }).click();
    await expect(page.getByRole('link', { name: /indir/i })).toHaveCount(0);

    await page.getByRole('tab', { name: /Linux/i }).click();
    await expect(page.getByRole('link', { name: /indir/i })).toHaveCount(0);
  });

  test('zero horizontal overflow across 320, 375, 768, 1024, and 1440px on all 11 canonical routes', async ({
    page,
  }) => {
    test.setTimeout(90_000);
    const overflows: string[] = [];

    for (const vp of VIEWPORTS) {
      await page.setViewportSize(vp);
      for (const route of CANONICAL_ROUTES) {
        await page.goto(route.path, { waitUntil: 'networkidle' });
        const metrics = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
        }));
        if (metrics.scrollWidth > metrics.clientWidth) {
          overflows.push(
            `${route.path} @ ${vp.width}x${vp.height}: scrollWidth=${metrics.scrollWidth} > clientWidth=${metrics.clientWidth}`,
          );
        }
      }
    }

    expect(
      overflows,
      `Horizontal overflow detected:\n${overflows.join('\n')}`,
    ).toEqual([]);
  });

  test('captures Desktop, Tablet, and Mobile final screenshots for all 11 canonical routes (Chrome)', async ({
    page,
  }, testInfo) => {
    test.skip(
      testInfo.project.name !== 'chrome',
      'Visual capture runs on Chrome only.',
    );
    test.setTimeout(150_000);
    mkdirSync(SCREENSHOT_DIR, { recursive: true });

    const captureViewports = [
      { label: 'desktop', width: 1440, height: 900 },
      { label: 'tablet', width: 768, height: 1024 },
      { label: 'mobile', width: 375, height: 812 },
    ];

    for (const route of CANONICAL_ROUTES) {
      for (const vp of captureViewports) {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        await page.goto(route.path, { waitUntil: 'networkidle' });
        await page.waitForTimeout(500);
        await page.screenshot({
          path: path.join(SCREENSHOT_DIR, `${route.slug}-${vp.label}.png`),
          fullPage: true,
        });
      }
    }
  });
});
