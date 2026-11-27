import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { SmoothScrollProvider } from '@/components/SmoothScroll';
import { Preloader } from '@/sections/Preloader';
import { Navbar } from '@/components/Navbar';
import { FooterSection } from '@/sections/FooterSection';
import { CartDrawer } from '@/components/CartDrawer';
import { AuthModal } from '@/components/AuthModal';
import { SearchModal } from '@/components/SearchModal';
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { PageTransition } from '@/components/PageTransition';
import { CustomCursor } from '@/components/CustomCursor';
import { BrandLoader } from '@/components/transitions/BrandLoader';
import { ScrollToTopButton } from '@/components/ScrollToTopButton';

const HomePage = lazy(() => import('@/pages/HomePage'));
const ShopPage = lazy(() => import('@/pages/ShopPage'));
const ProductPage = lazy(() => import('@/pages/ProductPage'));
const AboutPage = lazy(() => import('@/pages/AboutPage'));
const ContactPage = lazy(() => import('@/pages/ContactPage'));
const BlogPage = lazy(() => import('@/pages/BlogPage'));
const TermsPage = lazy(() => import('@/pages/TermsPage'));
const PrivacyPage = lazy(() => import('@/pages/PrivacyPage'));
const TrackOrderPage = lazy(() => import('@/pages/TrackOrderPage'));

const RouteFallback: React.FC = () => (
  <div className="flex min-h-[100svh] items-center justify-center bg-[#F6F1E7] dark:bg-[#050B14]">
    <BrandLoader label="Distilling coastal experience" size="lg" />
  </div>
);

export function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <SmoothScrollProvider>
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>

          <Preloader />
          <CustomCursor />
          <PageTransition />
          <Navbar />
          <CartDrawer />
          <AuthModal />
          <SearchModal />
          <ConfirmDialog />

          <main id="main-content" className="relative min-h-screen w-full overflow-x-clip">
            <Suspense fallback={<RouteFallback />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/shop" element={<ShopPage />} />
                <Route path="/shop/" element={<ShopPage />} />
                <Route path="/product/:slug" element={<ProductPage />} />
                <Route path="/buy-now/:slug" element={<ProductPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/about/" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/contact/" element={<ContactPage />} />
                <Route path="/blog" element={<BlogPage />} />
                <Route path="/blog/" element={<BlogPage />} />
                <Route path="/terms" element={<TermsPage />} />
                <Route path="/terms/" element={<TermsPage />} />
                <Route path="/privacy" element={<PrivacyPage />} />
                <Route path="/privacy/" element={<PrivacyPage />} />
                <Route path="/track-order" element={<TrackOrderPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </main>

          <FooterSection />
          <ScrollToTopButton />
        </SmoothScrollProvider>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
