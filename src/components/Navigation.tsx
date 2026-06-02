import React, { useState, useEffect } from 'react';
import { PawPrint, Heart, Sparkles, Menu, X, ArrowUpRight } from 'lucide-react';

interface NavigationProps {
  onOpenConsultation: () => void;
}

export default function Navigation({ onOpenConsultation }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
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
    <>
      {/* Top MVP Notice Ribbon */}
      <div className="bg-charcoal border-b border-zinc-800/80 text-zinc-300 text-xs py-2 px-4 text-center font-medium flex items-center justify-center gap-2 select-none relative z-55">
        <Sparkles className="w-3.5 h-3.5 text-primary animate-spin" style={{ animationDuration: '6s' }} />
        <span>🐾 <b className="text-white">iKalinga Status:</b> Active MVP development phase. Try our live AI Pet Identifier tool below!</span>
        <span className="hidden md:inline bg-zinc-800 text-primary px-2.5 py-0.5 rounded-full text-[9px] uppercase font-mono font-bold tracking-wider">
          Alpha v0.1
        </span>
      </div>

      {/* Main Sticky Navbar */}
      <nav id="app-nav" className={`fixed left-[5%] right-[5%] w-[90%] rounded-2xl z-40 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white shadow-xl border border-zinc-200/80 top-4' 
          : 'bg-white/95 backdrop-blur-md shadow-md border border-zinc-200/70 top-14 md:top-16'
      }`}>
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          
          {/* Logo Brand Brand */}
          <div 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="p-2 bg-charcoal border border-zinc-800 rounded-xl text-primary shadow-md group-hover:scale-105 transition-transform">
              <PawPrint className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-black text-xl tracking-wide leading-none flex items-center gap-1 text-zinc-900">
                iKalinga 
                <Heart className="w-4 h-4 fill-primary text-primary animate-pulse" />
              </span>
              <span className="text-[10px] text-zinc-500 font-mono tracking-wider font-bold">PILIPINAS</span>
            </div>
          </div>

          {/* Desktop Nav menu items */}
          <div className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => scrollToSection('inspiration')} 
              className="text-sm font-semibold text-zinc-700 hover:text-primary transition-colors cursor-pointer"
            >
              The Inspiration
            </button>
            <button 
              onClick={() => scrollToSection('reality')} 
              className="text-sm font-semibold text-zinc-700 hover:text-primary transition-colors cursor-pointer"
            >
              The Need
            </button>
            <button 
              onClick={() => scrollToSection('benefits')} 
              className="text-sm font-semibold text-zinc-700 hover:text-primary transition-colors cursor-pointer"
            >
              Who Benefits
            </button>
            <button 
              onClick={() => scrollToSection('faq')} 
              className="text-sm font-semibold text-zinc-700 hover:text-primary transition-colors cursor-pointer"
            >
              FAQ
            </button>
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <button 
              onClick={onOpenConsultation}
              className="bg-zinc-900 hover:bg-zinc-800 text-white font-medium text-xs py-2.5 px-5 rounded-xl transition-all hover:shadow-md hover:shadow-zinc-950/20 duration-200 cursor-pointer flex items-center gap-1.5"
            >
              <span>Join Initiative</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Actions */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-zinc-700 bg-white/60 hover:bg-white transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* Mobile Expandable Panel */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-zinc-200/50 bg-white/95 rounded-b-2xl p-6 mt-1 flex flex-col gap-4 animate-fadeIn">
            <button 
              onClick={() => scrollToSection('inspiration')} 
              className="text-left py-2 font-medium text-zinc-700 hover:text-primary text-sm"
            >
              The Inspiration
            </button>
            <button 
              onClick={() => scrollToSection('reality')} 
              className="text-left py-2 font-medium text-zinc-700 hover:text-primary text-sm"
            >
              The Need
            </button>
            <button 
              onClick={() => scrollToSection('benefits')} 
              className="text-left py-2 font-medium text-zinc-700 hover:text-primary text-sm"
            >
              Who Benefits
            </button>
            <button 
              onClick={() => scrollToSection('faq')} 
              className="text-left py-2 font-medium text-zinc-700 hover:text-primary text-sm"
            >
              FAQ
            </button>

            <button 
              onClick={onOpenConsultation}
              className="bg-primary hover:bg-mint text-zinc-950 hover:text-white py-3 px-4 rounded-xl font-semibold text-center text-sm shadow-md shadow-primary/10 transition-all cursor-pointer flex items-center justify-center gap-2 mt-2"
            >
              <span>Join Initiative</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </nav>
    </>
  );
}
