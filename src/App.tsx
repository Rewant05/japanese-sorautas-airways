import { lazy, Suspense, useEffect } from 'react';
import AirlineNavbar from './components/AirlineNavbar';
import HomePage from './pages/HomePage';
import { RouterProvider, usePathname } from './router/SimpleRouter';
import { useDeferredRender } from './utils/useDeferredRender';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const RoutesPage = lazy(() => import('./pages/RoutesPage'));
const CabinPage = lazy(() => import('./pages/CabinPage'));
const GuidePage = lazy(() => import('./pages/GuidePage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));
const Footer = lazy(() => import('./components/Footer'));

function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
}

function CurrentPage() {
  const pathname = usePathname();

  switch (pathname) {
    case '/':
      return <HomePage />;
    case '/about':
      return <AboutPage />;
    case '/routes':
      return <RoutesPage />;
    case '/cabin':
      return <CabinPage />;
    case '/guide':
      return <GuidePage />;
    case '/contact':
      return <ContactPage />;
    case '/privacy':
      return <PrivacyPage />;
    case '/terms':
      return <TermsPage />;
    default:
      return <HomePage />;
  }
}

function AppContent() {
  const showFooter = useDeferredRender({
    desktopDelay: 1200,
    mobileDelay: 2200,
    idleTimeout: 5000,
  });

  return (
    <>
      <ScrollToTop />
      <AirlineNavbar />
      <Suspense fallback={null}>
        <CurrentPage />
      </Suspense>
      {showFooter && (
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      )}
    </>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppContent />
    </RouterProvider>
  );
}
