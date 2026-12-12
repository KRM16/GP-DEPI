import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './AuthContext';
import ScrollToHash from './components/ScrollToHash';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WorkflowSteps from './components/WorkflowSteps';
import Features from './components/Features';
import BottomSections from './components/BottomSections';

// Route-level code splitting: each page is downloaded only when visited.
const LoginPage = lazy(() => import('./components/LoginPage'));
const DeveloperSignup = lazy(() => import('./components/DeveloperSignup'));
const ProfilePage = lazy(() => import('./components/ProfilePage'));
const TemplatesPage = lazy(() => import('./components/TemplatesPage'));
const PricingPage = lazy(() => import('./components/PricingPage'));
const BuilderPage = lazy(() => import('./components/BuilderPage'));
const PortfolioView = lazy(() => import('./components/PortfolioView'));
const InfoPage = lazy(() => import('./components/InfoPage'));

function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <WorkflowSteps />
        <BottomSections />
      </main>
    </>
  );
}

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center" role="status" aria-live="polite">
      <div className="w-8 h-8 rounded-full border-4 border-slate-200 border-t-amber-400 animate-spin" />
      <span className="sr-only">Loading…</span>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToHash />
        <div className="min-h-screen bg-white text-slate-900 font-sans antialiased selection:bg-amber-100 selection:text-amber-900">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<DeveloperSignup />} />
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <ProfilePage />
                  </ProtectedRoute>
                }
              />
              <Route path="/templates" element={<TemplatesPage />} />
              <Route path="/pricing" element={<PricingPage />} />
              <Route path="/builder" element={<BuilderPage />} />
              <Route path="/portfolio/:username" element={<PortfolioView />} />
              <Route path="/portfolio" element={<PortfolioView />} />
              <Route path="/privacy" element={<InfoPage page="privacy" />} />
              <Route path="/terms" element={<InfoPage page="terms" />} />
              <Route path="/help" element={<InfoPage page="help" />} />
              {/* Fallback to Home */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
