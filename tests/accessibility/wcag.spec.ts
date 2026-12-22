import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const CANONICAL_ROUTES = [
  '/',
  '/hakkinda',
  '/ozellikler',
  '/uygulama-ekranlari',
  '/indir',
  '/surumler',
  '/haberler',
  '/sss',
  '/destek',
  '/gizlilik',
  '/kullanim-kosullari',
];

test.describe('WCAG 2.2 AA Accessibility audit (all 11 canonical routes)', () => {
  for (const route of CANONICAL_ROUTES) {
    test(`zero critical or serious axe-core violations on ${route}`, async ({
      page,
    }) => {
      await page.goto(route, { waitUntil: 'networkidle' });
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
        .analyze();

      const blocking = results.violations.filter(
        (v) => v.impact === 'critical' || v.impact === 'serious',
      );
      const summary = blocking
        .map(
          (v) =>
            `[${v.impact}] ${v.id}: ${v.help} (${v.nodes.length} nodes: ${v.nodes
              .slice(0, 3)
              .map((n) => n.target.join(' '))
              .join(', ')})`,
        )
        .join('\n  ');

      expect(blocking, `WCAG 2.2 AA violations on ${route}:\n  ${summary}`).toEqual(
        [],
      );
    });
  }

  test('keyboard Tab reaches skip-to-content link and targets #main-content', async ({
    page,
  }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.keyboard.press('Tab');

    const skipLink = page.getByRole('link', { name: /[İi]çeriğe atla/ });
    await expect(skipLink).toBeFocused();
    await expect(skipLink).toHaveAttribute('href', '#main-content');
  });
});
