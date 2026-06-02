import React from 'react';
import { PawPrint, Heart, Mail, ExternalLink, Globe, HeartHandshake } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (id: string) => {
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
    <footer className="bg-zinc-950 text-zinc-400 border-t border-zinc-900 pt-16 pb-0 select-none relative z-20 text-left">
      <div className="max-w-6xl mx-auto px-6 mb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Col 1: Logo and Pitch */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <div className="p-2 bg-zinc-900 border border-zinc-800 rounded-xl text-primary shadow-md">
                <PawPrint className="w-4 h-4" />
              </div>
              <span className="font-display font-black text-lg text-white tracking-wider flex items-center gap-1">
                iKalinga 
                <Heart className="w-3.5 h-3.5 fill-primary text-primary animate-pulse" />
              </span>
            </div>
            
            <p className="text-xs text-zinc-500 leading-relaxed max-w-sm">
              Creating the digital backbone for companion animal safety, rescue coordination, and shelter transparency in the Philippines. Together, we can find a loving home for every stray.
            </p>

            <div className="flex items-center gap-2 text-[10px] text-zinc-500 font-mono">
              <Globe className="w-3.5 h-3.5" />
              <span>Initiative of animal advocates in Metro Manila</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-white font-mono">SECTIONS</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => handleNavClick('inspiration')} className="hover:text-primary transition-colors cursor-pointer text-left">
                  The Inspiration
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('reality')} className="hover:text-primary transition-colors cursor-pointer text-left">
                  Regional Challenges
                </button>
              </li>

              <li>
                <button onClick={() => handleNavClick('benefits')} className="hover:text-primary transition-colors cursor-pointer text-left">
                  Who Benefits
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('faq')} className="hover:text-primary transition-colors cursor-pointer text-left">
                  Frequently Asked Questions
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact details and alliances */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-white font-mono">CONNECT FOR ALLIANCES</h4>
            <p className="text-xs text-zinc-500 leading-normal">
              We look forward to speaking with NGO lawyers, local veterinarians, furbaby fosters, corporate sponsors, and shelter operators of all scales. Let's make an impact.
            </p>
            <div className="flex items-center gap-2 text-xs text-zinc-300">
              <Mail className="w-4 h-4 text-primary" />
              <a href="mailto:hello@ikalinga.org" className="hover:text-primary transition-colors font-mono">
                hello@ikalinga.org
              </a>
            </div>
          </div>

        </div>

        {/* Mid Copyright bar */}
        <div className="border-t border-zinc-900 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-zinc-600 font-mono">
          <p>© {currentYear} iKalinga Philippines. Realised with maximum community craft.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-zinc-400 transition-colors">Privacy Charter</a>
            <span>•</span>
            <a href="#" className="hover:text-zinc-400 transition-colors">Safety Standard Reports</a>
          </div>
        </div>

      </div>

      {/* 3. BOTTOM PROMOTION STRIP (User Requested) */}
      <div className="bg-amber-400 text-zinc-950 text-xs py-2.5 px-6 text-center font-bold tracking-wide flex items-center justify-center gap-2 shadow-inner">
        <HeartHandshake className="w-4 h-4 fill-zinc-950 shrink-0" />
        <span>🐾 <strong className="font-sans font-extrabold uppercase bg-zinc-950/10 px-1.5 py-0.5 rounded mr-1">Collaborate / Support:</strong> iKalinga is currently in MVP development stage — We are open for partnerships, rescue collaborations, NGO support, and community initiatives.</span>
      </div>
    </footer>
  );
}
