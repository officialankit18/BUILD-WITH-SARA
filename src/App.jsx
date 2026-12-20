import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PortfolioTemplates from './components/PortfolioTemplates';
import WhatWeProvide from './components/WhatWeProvide';
import PortfolioImportance from './components/PortfolioImportance';
import Footer from './components/Footer';
import BackgroundMusic from './components/BackgroundMusic';
const TemplateExplorer = React.lazy(() => import('./components/TemplateExplorer'));
import LaunchOfferPopup from './components/LaunchOfferPopup';
const AdminDashboard = React.lazy(() => import('./components/AdminDashboard'));
const LegalPage = React.lazy(() => import('./components/LegalPage'));

function Site() {
  const [explorerOpen, setExplorerOpen] = useState(false);
  const isAdminPage = window.location.pathname === '/admin';
  const isPrivacyPage = window.location.pathname === '/privacy';
  const isTermsPage = window.location.pathname === '/terms';

  if (isAdminPage) {
    return <AdminDashboard />;
  }

  if (isPrivacyPage) {
    return <LegalPage type="privacy" />;
  }

  if (isTermsPage) {
    return <LegalPage type="terms" />;
  }

  return (
    <div className="w-full min-h-screen bg-white overflow-x-hidden">
      <Navbar onExplore={() => setExplorerOpen(true)} />
      <Hero onExplore={() => setExplorerOpen(true)} />
      <LaunchOfferPopup />
      <PortfolioTemplates />
      <WhatWeProvide />
      <PortfolioImportance />
      <Footer />
      <BackgroundMusic />

      {explorerOpen && <React.Suspense fallback={null}><TemplateExplorer isOpen onClose={() => setExplorerOpen(false)} /></React.Suspense>}
    </div>
  );
}

export default function App() {
  return <React.Suspense fallback={<p className="p-6">Loading…</p>}><Site /></React.Suspense>;
}
