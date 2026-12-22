/* eslint-disable react-refresh/only-export-components */
import { lazy, Suspense, type ReactNode } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { RootLayout } from '../components/layout/RootLayout';
import { HomePage } from '../pages/HomePage';

const AboutPage = lazy(() =>
  import('../pages/AboutPage').then((m) => ({ default: m.AboutPage })),
);
const FeaturesPage = lazy(() =>
  import('../pages/FeaturesPage').then((m) => ({ default: m.FeaturesPage })),
);
const ScreensPage = lazy(() =>
  import('../pages/ScreensPage').then((m) => ({ default: m.ScreensPage })),
);
const DownloadPage = lazy(() =>
  import('../pages/DownloadPage').then((m) => ({ default: m.DownloadPage })),
);
const ReleasesPage = lazy(() =>
  import('../pages/ReleasesPage').then((m) => ({ default: m.ReleasesPage })),
);
const NewsPage = lazy(() =>
  import('../pages/NewsPage').then((m) => ({ default: m.NewsPage })),
);
const NewsDetailPage = lazy(() =>
  import('../pages/NewsDetailPage').then((m) => ({
    default: m.NewsDetailPage,
  })),
);
const FaqPage = lazy(() =>
  import('../pages/FaqPage').then((m) => ({ default: m.FaqPage })),
);
const SupportPage = lazy(() =>
  import('../pages/SupportPage').then((m) => ({ default: m.SupportPage })),
);
const PrivacyPage = lazy(() =>
  import('../pages/PrivacyPage').then((m) => ({ default: m.PrivacyPage })),
);
const TermsPage = lazy(() =>
  import('../pages/TermsPage').then((m) => ({ default: m.TermsPage })),
);
const NotFoundPage = lazy(() =>
  import('../pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
);

function RouteFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="page-container flex min-h-[60vh] items-center justify-center py-16"
    >
      <div className="glass-surface inline-flex items-center gap-3 rounded-full px-5 py-3 text-sm font-medium text-[var(--color-slate-600)]">
        <span
          aria-hidden="true"
          className="h-4 w-4 animate-spin rounded-full border-2 border-[var(--color-brand-primary)] border-t-transparent"
        />
        Sayfa yükleniyor...
      </div>
    </div>
  );
}

function withSuspense(node: ReactNode) {
  return <Suspense fallback={<RouteFallback />}>{node}</Suspense>;
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'hakkinda', element: withSuspense(<AboutPage />) },
      { path: 'hakkimizda', element: <Navigate to="/hakkinda" replace /> },
      { path: 'ozellikler', element: withSuspense(<FeaturesPage />) },
      { path: 'uygulama-ekranlari', element: withSuspense(<ScreensPage />) },
      {
        path: 'ekranlar',
        element: <Navigate to="/uygulama-ekranlari" replace />,
      },
      { path: 'indir', element: withSuspense(<DownloadPage />) },
      { path: 'surumler', element: withSuspense(<ReleasesPage />) },
      { path: 'haberler', element: withSuspense(<NewsPage />) },
      { path: 'haberler/:slug', element: withSuspense(<NewsDetailPage />) },
      { path: 'sss', element: withSuspense(<FaqPage />) },
      { path: 'destek', element: withSuspense(<SupportPage />) },
      { path: 'gizlilik', element: withSuspense(<PrivacyPage />) },
      { path: 'kullanim-kosullari', element: withSuspense(<TermsPage />) },
      { path: '*', element: withSuspense(<NotFoundPage />) },
    ],
  },
]);
