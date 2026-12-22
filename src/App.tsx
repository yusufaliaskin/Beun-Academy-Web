import { Component, type ErrorInfo, type ReactNode } from 'react';
import { MotionConfig } from 'motion/react';
import { RouterProvider } from 'react-router-dom';
import { router } from './app/router';

interface ErrorBoundaryState {
  hasError: boolean;
}

class AppErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('BEÜN Academy UI error boundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="page-container flex min-h-screen flex-col items-center justify-center py-16 text-center">
          <div className="glass-surface max-w-lg rounded-[var(--radius-xl)] p-8">
            <h1 className="text-2xl font-bold text-[var(--color-navy-900)]">
              Beklenmeyen bir hata oluştu
            </h1>
            <p className="mt-3 text-sm text-[var(--color-slate-600)]">
              Sayfayı yeniden yükleyerek tekrar deneyebilirsiniz.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[var(--color-brand-primary)] px-6 text-sm font-semibold text-white transition hover:bg-[var(--color-brand-hover)]"
            >
              Sayfayı Yenile
            </button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppErrorBoundary>
        <RouterProvider router={router} />
      </AppErrorBoundary>
    </MotionConfig>
  );
}
