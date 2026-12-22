import { Outlet } from 'react-router-dom';
import { Navbar } from '../navigation/Navbar';
import { Footer } from '../navigation/Footer';
import { ScrollToTop } from '../navigation/ScrollToTop';

export function RootLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg-base)] text-[var(--color-navy-900)]">
      <a href="#main-content" className="skip-link">
        İçeriğe atla
      </a>
      <ScrollToTop />
      <Navbar />
      <main id="main-content" className="flex-1 min-w-0">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
