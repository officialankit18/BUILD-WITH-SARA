import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PortfolioTemplates from './components/PortfolioTemplates';
import WhatWeProvide from './components/WhatWeProvide';
import PortfolioImportance from './components/PortfolioImportance';
import Footer from './components/Footer';
import BackgroundMusic from './components/BackgroundMusic';
import TemplateExplorer from './components/TemplateExplorer';
import LaunchOfferPopup from './components/LaunchOfferPopup';
import AdminDashboard from './components/AdminDashboard';
import LegalPage from './components/LegalPage';

function App() {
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
      <PortfolioTemplates />
      <WhatWeProvide />
      <PortfolioImportance />
      <Footer />
      <BackgroundMusic />
      <LaunchOfferPopup />
      <TemplateExplorer isOpen={explorerOpen} onClose={() => setExplorerOpen(false)} />
    </div>
  );
}

export default App;
