import { expect, test } from '@playwright/test';

test.describe('Three.js 3D iPhone fallback & prefers-reduced-motion compliance', () => {
  test('renders IPhoneFallback2D cleanly when WebGL is disabled/unavailable', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    const consoleErrors: string[] = [];

    page.on('pageerror', (err) => pageErrors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    await page.addInitScript(() => {
      const origGetContext = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (
        type: string,
        ...args: unknown[]
      ) {
        if (type === 'webgl' || type === 'webgl2' || type === 'experimental-webgl') {
          return null;
        }
        return origGetContext.apply(this, [type, ...args] as Parameters<
          typeof origGetContext
        >);
      };
    });

    await page.goto('/', { waitUntil: 'networkidle' });
    await expect(page.getByTestId('iphone-fallback-2d')).toBeVisible();
    await expect(page.getByTestId('iphone-webgl-canvas')).toHaveCount(0);

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('renders static IPhoneFallback2D when prefers-reduced-motion: reduce is active', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    const consoleErrors: string[] = [];

    page.on('pageerror', (err) => pageErrors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/', { waitUntil: 'networkidle' });

    await expect(page.getByTestId('iphone-fallback-2d')).toBeVisible();
    await expect(page.getByTestId('iphone-webgl-canvas')).toHaveCount(0);

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });
});
