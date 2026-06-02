import React from 'react';
import { ShieldCheck, Heart, Sparkles, ArrowRight, Star, Plus, PawPrint } from 'lucide-react';
// @ts-ignore
import heroPetsIsolated from '../assets/images/hero_pets_isolated_1780072491173.png';
// @ts-ignore
import diverseGroupPets from '../assets/images/pngtree-diverse-group-of-adorable-pets-including-cats-and-dogs-sitting-together-png-image_20011460.png';

interface HeroProps {
  onJoinClick: () => void;
  onExploreClick: () => void;
}

export default function Hero({ onJoinClick, onExploreClick }: HeroProps) {
  return (
    <section className="relative pt-40 pb-20 px-6 overflow-hidden min-h-screen flex flex-col justify-center">
      {/* Background radial gradient and floating fluid blobs */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[10%] left-[5%] w-[350px] h-[350px] bg-mint/15 rounded-full blur-[100px] animate-pulse" style={{ animationDuration: '8s' }}></div>
        <div className="absolute bottom-[10%] right-[5%] w-[400px] h-[400px] bg-primary/10 rounded-full blur-[110px] animate-pulse" style={{ animationDuration: '10s' }}></div>
        <div className="absolute top-[35%] left-[45%] w-[250px] h-[250px] bg-primary/15 rounded-full blur-[90px] animate-pulse" style={{ animationDuration: '6s' }}></div>
        <div className="absolute inset-0 bg-radial-gradient from-transparent to-cream opacity-80"></div>
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Two-Column Grid for Hero Content and Image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Text Content & CTAs */}
          <div className="text-left flex flex-col items-start animate-fadeIn">
            
            {/* Brand Little Chip */}
            <div className="inline-flex items-center gap-1.5 bg-zinc-950 border border-zinc-800 rounded-full py-1.5 px-3.5 mb-6 text-primary text-xs font-semibold shadow-md">
              <Sparkles className="w-3.5 h-3.5 fill-primary text-primary" />
              <span>Empowering Philippine Rescuers & Furbabies</span>
            </div>

            {/* Master Heading */}
            <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-zinc-900 leading-[1.1] tracking-tight mb-6">
              Every Animal Deserves <br className="hidden sm:inline" />
              <span className="text-mint italic">
                a Home, Care,
              </span>{" "}
              and a Community
            </h1>

            {/* Pitch Statement */}
            <p className="text-base sm:text-lg text-zinc-650 leading-relaxed mb-8 max-w-2xl">
              A modern Philippine animal welfare platform built to connect rescuers, adopters, shelters, veterinarians, and compassionate community members — all in one safe, fast, and transparent digital space.
            </p>

            {/* Dual Actions CTA */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              <button 
                type="button"
                onClick={onExploreClick}
                className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-zinc-950 font-black text-base py-4 px-8 rounded-2xl shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/35 transition-all duration-200 transform hover:-translate-y-0.5 cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Start Saving Lives</span>
                <ArrowRight className="w-5 h-5 text-zinc-950" />
              </button>
              
              <button 
                type="button"
                onClick={onJoinClick}
                className="w-full sm:w-auto bg-zinc-950 hover:bg-zinc-900 text-white font-extrabold text-base py-4 px-8 rounded-2xl shadow-md border border-zinc-800 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                Partner with iKalinga
              </button>
            </div>

          </div>

          {/* Right Column: Hero Image Asset */}
          <div className="relative group flex justify-center lg:justify-end animate-fadeIn" style={{ animationDelay: '150ms' }}>
            {/* Glowing back-drop behind the group */}
            <div className="absolute top-12 left-12 right-12 bottom-12 bg-primary/25 blur-3xl opacity-50 group-hover:opacity-70 transition duration-500 rounded-full"></div>
            
            <div className="relative transition-transform duration-300 transform group-hover:scale-[1.03] z-10 w-full max-w-[480px] lg:max-w-none">
              <img 
                src={diverseGroupPets} 
                alt="iKalinga Happy Rescued Family" 
                className="w-full h-auto max-h-[380px] sm:max-h-[460px] md:max-h-[520px] lg:max-h-[580px] object-contain mx-auto lg:mr-0" 
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

        </div>        {/* Social Proof Row - Organization Logos Infinite Slideshow Carousel */}
        <div className="mt-20 border-t border-zinc-200/60 pt-10 max-w-5xl mx-auto overflow-hidden">
          <p className="text-[10px] uppercase tracking-widest text-zinc-400 font-extrabold mb-8 font-mono text-center">
            OFFICIALLY ALLIED WELFARE ORGANIZATIONS
          </p>
          
          {/* Logo Slideshow Container with Fade Masks */}
          <div className="relative w-full overflow-hidden py-1.5 before:absolute before:left-0 before:top-0 before:z-10 before:h-full before:w-20 before:bg-gradient-to-r before:from-[#F8FAFC] before:to-transparent after:absolute after:right-0 after:top-0 after:z-10 after:h-full after:w-20 after:bg-gradient-to-l after:from-[#F8FAFC] after:to-transparent">
            <div className="animate-marquee-slow flex items-center gap-12 whitespace-nowrap">
              
              {/* Loop 1 */}
              {[
                {
                  name: 'PAWS',
                  subText: 'PHILIPPINES',
                  icon: <Heart className="w-4.5 h-4.5 fill-rose-500 text-rose-500" />,
                  bgClass: 'bg-rose-50',
                  textMainClass: 'text-zinc-900',
                  textSubClass: 'text-zinc-450',
                },
                {
                  name: 'CARA',
                  subText: 'WELFARE_PH',
                  icon: <ShieldCheck className="w-4.5 h-4.5" />,
                  bgClass: 'bg-mint/10 text-mint',
                  textMainClass: 'text-zinc-900',
                  textSubClass: 'text-mint font-bold',
                },
                {
                  name: 'iKALINGA',
                  subText: 'ALLIANCE',
                  icon: <PawPrint className="w-4.5 h-4.5" />,
                  bgClass: 'bg-zinc-950 text-primary',
                  textMainClass: 'text-zinc-900',
                  textSubClass: 'text-primary font-black uppercase',
                },
                {
                  name: 'PH-VETS',
                  subText: 'ASSOCIATION',
                  icon: <Sparkles className="w-4.5 h-4.5" />,
                  bgClass: 'bg-cyan-100 text-cyan-600',
                  textMainClass: 'text-zinc-900',
                  textSubClass: 'text-zinc-450 font-bold',
                },
                {
                  name: 'AKF_FOUND',
                  subText: 'FOUNDATION',
                  icon: <Star className="w-4.5 h-4.5 fill-purple-500 text-purple-500" />,
                  bgClass: 'bg-purple-50 text-purple-600',
                  textMainClass: 'text-zinc-900',
                  textSubClass: 'text-zinc-450 font-medium',
                }
              ].map((logo, index) => (
                <div key={`logo-1-${index}`} className="flex items-center gap-2.5 group cursor-default transition-transform duration-300 hover:scale-105 inline-flex">
                  <div className={`w-8 h-8 rounded-lg ${logo.bgClass} flex items-center justify-center transition-transform duration-350 group-hover:scale-110`}>
                    {logo.icon}
                  </div>
                  <div className="text-left leading-none font-sans">
                    <span className={`text-sm font-black tracking-tight ${logo.textMainClass}`}>{logo.name}</span>
                    <span className={`text-[8px] block font-mono ${logo.textSubClass} tracking-wider mt-0.5`}>{logo.subText}</span>
                  </div>
                </div>
              ))}

              {/* Loop 2 (Duplicate for Seamless Infinite Loop) */}
              {[
                {
                  name: 'PAWS',
                  subText: 'PHILIPPINES',
                  icon: <Heart className="w-4.5 h-4.5 fill-rose-500 text-rose-500" />,
                  bgClass: 'bg-rose-50',
                  textMainClass: 'text-zinc-900',
                  textSubClass: 'text-zinc-450',
                },
                {
                  name: 'CARA',
                  subText: 'WELFARE_PH',
                  icon: <ShieldCheck className="w-4.5 h-4.5" />,
                  bgClass: 'bg-mint/10 text-mint',
                  textMainClass: 'text-zinc-900',
                  textSubClass: 'text-mint font-bold',
                },
                {
                  name: 'iKALINGA',
                  subText: 'ALLIANCE',
                  icon: <PawPrint className="w-4.5 h-4.5" />,
                  bgClass: 'bg-zinc-950 text-primary',
                  textMainClass: 'text-zinc-900',
                  textSubClass: 'text-primary font-black uppercase',
                },
                {
                  name: 'PH-VETS',
                  subText: 'ASSOCIATION',
                  icon: <Sparkles className="w-4.5 h-4.5" />,
                  bgClass: 'bg-cyan-100 text-cyan-600',
                  textMainClass: 'text-zinc-900',
                  textSubClass: 'text-zinc-450 font-bold',
                },
                {
                  name: 'AKF_FOUND',
                  subText: 'FOUNDATION',
                  icon: <Star className="w-4.5 h-4.5 fill-purple-500 text-purple-500" />,
                  bgClass: 'bg-purple-50 text-purple-600',
                  textMainClass: 'text-zinc-900',
                  textSubClass: 'text-zinc-450 font-medium',
                }
              ].map((logo, index) => (
                <div key={`logo-2-${index}`} className="flex items-center gap-2.5 group cursor-default transition-transform duration-300 hover:scale-105 inline-flex">
                  <div className={`w-8 h-8 rounded-lg ${logo.bgClass} flex items-center justify-center transition-transform duration-350 group-hover:scale-110`}>
                    {logo.icon}
                  </div>
                  <div className="text-left leading-none font-sans">
                    <span className={`text-sm font-black tracking-tight ${logo.textMainClass}`}>{logo.name}</span>
                    <span className={`text-[8px] block font-mono ${logo.textSubClass} tracking-wider mt-0.5`}>{logo.subText}</span>
                  </div>
                </div>
              ))}

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
