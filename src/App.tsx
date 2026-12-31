import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ErrorBoundary } from 'react-error-boundary';
import { Layout } from './components/Layout';
import { GoogleAdsCallTracking } from './components/GoogleAdsCallTracking';
import { MobileQuoteBar } from './components/MobileQuoteBar';
import { HomePage } from './pages/HomePage';
import { ThankYouPage } from './pages/ThankYouPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { TownServicePage } from './pages/TownServicePage';
import { ServiceAreasPage } from './pages/ServiceAreasPage';
import { TOWN_PAGES } from './data/towns';
import { ToastProvider } from './components/Toast';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    const id = hash.slice(1);
    let attempts = 0;
    let timer = 0;
    const tryScroll = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ block: 'start' });
        return;
      }
      attempts += 1;
      if (attempts < 40) timer = window.setTimeout(tryScroll, 50);
    };
    tryScroll();
    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  return null;
}

const BookingPage = lazy(() => import('./pages/BookingPage').then(m => ({ default: m.BookingPage })));
const AdminPage = lazy(() => import('./pages/AdminPage').then(m => ({ default: m.AdminPage })));
const CustomerPortalPage = lazy(() => import('./pages/CustomerPortalPage').then(m => ({ default: m.CustomerPortalPage })));
const PaymentSuccessPage = lazy(() => import('./pages/PaymentSuccessPage').then(m => ({ default: m.PaymentSuccessPage })));
const AdLandingPage = lazy(() => import('./pages/AdLandingPage').then(m => ({ default: m.AdLandingPage })));
const CarpetRemovalLandingPage = lazy(() => import('./pages/CarpetRemovalLandingPage').then(m => ({ default: m.CarpetRemovalLandingPage })));
const HotTubShedRemovalLandingPage = lazy(() => import('./pages/HotTubShedRemovalLandingPage').then(m => ({ default: m.HotTubShedRemovalLandingPage })));
const YardDebrisPage = lazy(() => import('./pages/YardDebrisPage').then(m => ({ default: m.YardDebrisPage })));
const DemolitionPage = lazy(() => import('./pages/DemolitionPage').then(m => ({ default: m.DemolitionPage })));
const HotTubPage = lazy(() => import('./pages/HotTubPage').then(m => ({ default: m.HotTubPage })));
const CleanoutPage = lazy(() => import('./pages/CleanoutPage').then(m => ({ default: m.CleanoutPage })));
const CarpetRemovalPage = lazy(() => import('./pages/CarpetRemovalPage').then(m => ({ default: m.CarpetRemovalPage })));
const FurnitureRemovalPage = lazy(() => import('./pages/FurnitureRemovalPage').then(m => ({ default: m.FurnitureRemovalPage })));
const ApplianceRemovalPage = lazy(() => import('./pages/ApplianceRemovalPage').then(m => ({ default: m.ApplianceRemovalPage })));
const MattressRemovalPage = lazy(() => import('./pages/MattressRemovalPage').then(m => ({ default: m.MattressRemovalPage })));
const PricingPage = lazy(() => import('./pages/PricingPage').then(m => ({ default: m.PricingPage })));
const FaqPage = lazy(() => import('./pages/FaqPage').then(m => ({ default: m.FaqPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then(m => ({ default: m.AboutPage })));
const ReviewsPage = lazy(() => import('./pages/ReviewsPage').then(m => ({ default: m.ReviewsPage })));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage').then(m => ({ default: m.PrivacyPolicyPage })));
const TermsAndConditionsPage = lazy(() => import('./pages/TermsAndConditionsPage').then(m => ({ default: m.TermsAndConditionsPage })));

function LoadingFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
        <p className="mt-4 text-gray-600">Loading...</p>
      </div>
    </div>
  );
}

function ErrorFallback({ error, resetErrorBoundary }: { error: Error; resetErrorBoundary: () => void }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded-lg shadow-xl max-w-md w-full mx-4">
        <h2 className="text-2xl font-bold text-red-600 mb-4">Something went wrong</h2>
        <div className="bg-gray-100 p-4 rounded mb-4 overflow-auto max-h-40">
          <pre className="text-sm text-gray-800 whitespace-pre-wrap">{error.message}</pre>
        </div>
        <button
          onClick={resetErrorBoundary}
          className="w-full min-h-11 rounded-lg bg-green-800 px-6 py-3 font-semibold text-white transition-colors hover:bg-green-900"
        >
          Try again
        </button>
      </div>
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <ToastProvider>
        <BrowserRouter>
          <ScrollToTop />
          <GoogleAdsCallTracking />
          <Suspense fallback={<LoadingFallback />}>
            <Routes>
              <Route path="/ad" element={<Navigate to="/ad-landing/" replace />} />
              <Route path="/ad/" element={<Navigate to="/ad-landing/" replace />} />
              <Route path="/ad-landing" element={<AdLandingPage />} />
              <Route path="/carpet-removal-landing" element={<CarpetRemovalLandingPage />} />
              <Route path="/hot-tub-shed-removal" element={<HotTubShedRemovalLandingPage />} />
              <Route path="/hot-tub-shed-removal/" element={<HotTubShedRemovalLandingPage />} />
              <Route path="/yard-debris" element={<YardDebrisPage />} />
              <Route path="/demolition" element={<Layout><DemolitionPage /></Layout>} />
              <Route path="/hot-tub-removal" element={<Layout><HotTubPage /></Layout>} />
              <Route path="/cleanouts" element={<Layout><CleanoutPage /></Layout>} />
              <Route path="/carpet-removal" element={<Layout><CarpetRemovalPage /></Layout>} />
              <Route path="/furniture-removal" element={<Layout><FurnitureRemovalPage /></Layout>} />
              <Route path="/appliance-removal" element={<Layout><ApplianceRemovalPage /></Layout>} />
              <Route path="/mattress-removal" element={<Layout><MattressRemovalPage /></Layout>} />
              <Route path="/success" element={<Layout><PaymentSuccessPage /></Layout>} />
              <Route path="/" element={<Layout><HomePage /></Layout>} />
              <Route path="/booking" element={<Layout><BookingPage /></Layout>} />
              <Route path="/pricing" element={<Layout><PricingPage /></Layout>} />
              <Route path="/faq" element={<Layout><FaqPage /></Layout>} />
              <Route path="/about" element={<Layout><AboutPage /></Layout>} />
              <Route path="/reviews" element={<Layout><ReviewsPage /></Layout>} />
              <Route path="/service-areas" element={<Layout><ServiceAreasPage /></Layout>} />
              {TOWN_PAGES.map((town) => (
                <Route
                  key={town.slug}
                  path={`/${town.slug}`}
                  element={<Layout><TownServicePage town={town} /></Layout>}
                />
              ))}
              <Route path="/junk-removal-pricing" element={<Navigate to="/pricing/" replace />} />
              <Route path="/mybookings" element={<Layout><CustomerPortalPage /></Layout>} />
              <Route path="/admin" element={<Layout><AdminPage /></Layout>} />
              <Route path="/privacypolicy" element={<Layout><PrivacyPolicyPage /></Layout>} />
              <Route path="/termsandconditions" element={<Layout><TermsAndConditionsPage /></Layout>} />
              <Route path="/thank-you" element={<Layout><ThankYouPage /></Layout>} />
              <Route path="/thank-you/" element={<Layout><ThankYouPage /></Layout>} />
              <Route path="/availability" element={<Navigate to="/" replace />} />
              <Route path="/specifications" element={<Navigate to="/" replace />} />
              <Route path="*" element={<Layout><NotFoundPage /></Layout>} />
            </Routes>
          </Suspense>
          <MobileQuoteBar />
        </BrowserRouter>
      </ToastProvider>
    </ErrorBoundary>
  );
}

export default App;
