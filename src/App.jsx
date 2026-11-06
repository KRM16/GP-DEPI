import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './AuthContext';
import ScrollToHash from './components/ScrollToHash';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WorkflowSteps from "./components/WorkflowSteps";
import Features from "./components/Features";
import BottomSections from "./components/BottomSections";
import LoginPage from './components/LoginPage';
import DeveloperSignup from './components/DeveloperSignup';
import ProfilePage from './components/ProfilePage';
import TemplatesPage from './components/TemplatesPage';
import PricingPage from './components/PricingPage';
import BuilderPage from './components/BuilderPage';
import PortfolioView from './components/PortfolioView';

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

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToHash />
        <div className="min-h-screen bg-white text-slate-900 font-sans antialiased selection:bg-amber-100 selection:text-amber-900">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<DeveloperSignup />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/templates" element={<TemplatesPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/builder" element={<BuilderPage />} />
            <Route path="/portfolio/:username" element={<PortfolioView />} />
            <Route path="/portfolio" element={<PortfolioView />} />
            {/* Fallback to Home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
