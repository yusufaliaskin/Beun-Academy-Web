import { render, screen, waitFor } from '@testing-library/react';
import { MotionConfig } from 'motion/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { router as appRouter } from '../../src/app/router';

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

describe('routing, redirects & layout landmarks', () => {
  it.each([...CANONICAL_ROUTES, '/olmayan-bir-sayfa'])(
    'renders route %s without errors and exposes core landmarks',
    (routePath) => {
      window.scrollTo = vi.fn();
      const testRouter = createMemoryRouter(appRouter.routes, {
        initialEntries: [routePath],
      });

      render(
        <MotionConfig reducedMotion="user">
          <RouterProvider router={testRouter} />
        </MotionConfig>,
      );

      const skipLink = screen.getByRole('link', { name: /[İi]çeriğe atla/ });
      expect(skipLink).toHaveAttribute('href', '#main-content');
      expect(screen.getByRole('banner')).toBeInTheDocument();
      expect(screen.getByRole('main')).toHaveAttribute('id', 'main-content');
      expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    },
  );

  it.each([
    ['/hakkimizda', '/hakkinda'],
    ['/ekranlar', '/uygulama-ekranlari'],
  ])('redirects legacy route %s to %s', async (legacyPath, targetPath) => {
    window.scrollTo = vi.fn();
    const testRouter = createMemoryRouter(appRouter.routes, {
      initialEntries: [legacyPath],
    });

    render(
      <MotionConfig reducedMotion="user">
        <RouterProvider router={testRouter} />
      </MotionConfig>,
    );

    await waitFor(() => {
      expect(testRouter.state.location.pathname).toBe(targetPath);
    });
  });
});
