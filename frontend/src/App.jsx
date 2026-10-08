import React from 'react';
import { AppProvider } from './context/AppContext';
import Navbar from './components/layout/Navbar';
import HeroSection from './components/sections/HeroSection';
import InteractiveStudio from './components/sections/InteractiveStudio';
import FeaturesSection from './components/sections/FeaturesSection';
import HowItWorksSection from './components/sections/HowItWorksSection';
import ArchitecturePipelineSection from './components/sections/ArchitecturePipelineSection';
import ModesSection from './components/sections/ModesSection';
import ComparisonSection from './components/sections/ComparisonSection';
import PricingSection from './components/sections/PricingSection';
import TrustSecuritySection from './components/sections/TrustSecuritySection';
import Footer from './components/layout/Footer';

function MainLayout() {
  const handleNavigate = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans selection:bg-zinc-800 selection:text-white">
      {/* Sticky Navigation Header */}
      <Navbar onNavigate={handleNavigate} />

      {/* Main Page Sections */}
      <main className="flex-1">
        <HeroSection 
          onExploreStudio={() => handleNavigate('studio')} 
          onLearnMore={() => handleNavigate('how-it-works')} 
        />

        <InteractiveStudio />

        <FeaturesSection 
          onTryFeature={() => handleNavigate('studio')} 
        />

        <HowItWorksSection />

        <ArchitecturePipelineSection />

        <ModesSection 
          onSelectMode={() => handleNavigate('studio')} 
        />

        <ComparisonSection 
          onTryNow={() => handleNavigate('studio')} 
        />

        <PricingSection 
          onSelectPlan={() => handleNavigate('studio')} 
        />

        <TrustSecuritySection />
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}
