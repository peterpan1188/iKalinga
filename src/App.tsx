import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Inspiration from './components/Inspiration';
import Reality from './components/Reality';
import InteractiveMap from './components/InteractiveMap';
import Benefits from './components/Benefits';
import FaqSection from './components/FaqSection';
import PartnershipForm from './components/PartnershipForm';
import Footer from './components/Footer';

export default function App() {
  
  // Custom scroll triggers for cross-navigation buttons
  const scrollToSubSector = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 90;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative min-h-screen bg-cream selection:bg-primary/25 selection:text-zinc-950 antialiased overflow-x-hidden">
      
      {/* Top sticky responsive Navbar */}
      <Navigation onOpenConsultation={() => scrollToSubSector('partnership')} />

      {/* Underline body segments */}
      <main className="z-10 relative">
        {/* Core Hero Block */}
        <Hero 
          onJoinClick={() => scrollToSubSector('partnership')} 
          onExploreClick={() => scrollToSubSector('reality')} 
        />

        {/* Section 2: Why We Started Building iKalinga (Pinterest Floating cards) */}
        <Inspiration />

        {/* Section 3: The Reality Today (Stats & Comparison Switcher) */}
        <Reality />

        {/* Scrolling tape furbaby marquee & Interactive Alert dispatcher tracker */}
        <InteractiveMap />

        {/* Section 5: Stakeholders & Communities that care chip cloud */}
        <Benefits />

        {/* Section 6: Standard Accordion FAQ cards */}
        <FaqSection />

        {/* Section 7: Lead Signups with responsive REST endpoints */}
        <PartnershipForm id="partnership" />
      </main>

      {/* Classic modern footer with promotion sticker strip */}
      <Footer />
      
    </div>
  );
}
