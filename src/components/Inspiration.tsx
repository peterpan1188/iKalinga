import React from 'react';
import { Quote, Sparkles } from 'lucide-react';
import { testimonials } from '../data';

export default function Inspiration() {
  return (
    <section id="inspiration" className="py-24 bg-cream relative overflow-hidden">
      
      {/* Visual background accents */}
      <div className="absolute top-[20%] right-[-100px] w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-[10%] left-[-100px] w-80 h-80 bg-mint/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 bg-mint/15 text-[#3E8E62] text-xs font-bold uppercase tracking-wider py-1.5 px-4 rounded-full mb-4">
            <Sparkles className="w-3.5 h-3.5 fill-mint text-mint" />
            <span>THE SPIRIT OF iKALINGA</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-zinc-900 tracking-tight leading-tight mb-6">
            “Why We Started Building iKalinga”
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-zinc-600 leading-relaxed">
            Animal welfare shouldn’t depend on scattered social media posts, missed inbox messages, or delayed rescue responses. iKalinga was inspired by real, everyday stories from fur parents, front-line rescuers, licensed veterinarians, and neighborhood advocates who simply wanted a better, more unified system.
          </p>
        </div>

        {/* Premium Bento Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-6 max-w-6xl mx-auto">
          {testimonials.map((item, idx) => {
            // Give specific tag-based badge colors
            let badgeBgClass = 'bg-rose-50 text-rose-600 border-rose-200';
            if (item.tag === 'Animal Rescuer') badgeBgClass = 'bg-primary/20 text-zinc-950 border-primary/30 font-semibold';
            if (item.tag === 'Veterinarian') badgeBgClass = 'bg-emerald-50 text-emerald-600 border-emerald-200';
            if (item.tag === 'Welfare Advocate') badgeBgClass = 'bg-purple-50 text-purple-600 border-purple-200';
            if (item.tag === 'Pet Enthusiast') badgeBgClass = 'bg-sky-50 text-sky-600 border-sky-200';

            // Bento Grid Span Calculations
            // Row 1: Card 0 (Span 8), Card 1 (Span 4) -- Total: 12
            // Row 2: Card 2 (Span 4), Card 3 (Span 4), Card 4 (Span 4) -- Total: 12
            // Row 3: Card 5 (Span 6), Card 6 (Span 6) -- Total: 12
            let spanClass = 'lg:col-span-4 md:col-span-3';
            let cardBgTheme = 'bg-white border-zinc-150 shadow-sm';
            let quoteSizeClass = 'text-sm sm:text-base';

            if (idx === 0) {
              spanClass = 'lg:col-span-8 md:col-span-6';
              cardBgTheme = 'bg-white border-zinc-200 shadow-md md:p-8';
              quoteSizeClass = 'text-base sm:text-lg md:text-xl font-extrabold text-zinc-900 leading-relaxed';
            } else if (idx === 1) {
              spanClass = 'lg:col-span-4 md:col-span-3';
              cardBgTheme = 'bg-white border-zinc-200/80 shadow-sm';
            } else if (idx === 4) {
              spanClass = 'lg:col-span-4 md:col-span-6';
              cardBgTheme = 'bg-white border-zinc-200/80 shadow-sm';
            } else if (idx === 5) {
              spanClass = 'lg:col-span-6 md:col-span-3';
              cardBgTheme = 'bg-white border-zinc-150 shadow-sm';
            } else if (idx === 6) {
              spanClass = 'lg:col-span-6 md:col-span-3';
              cardBgTheme = 'bg-white border-zinc-200/80 shadow-sm';
            }

            return (
              <div 
                key={item.id}
                className={`rounded-3xl p-6 border transition-all duration-300 hover:shadow-xl hover:border-primary/20 transform hover:-translate-y-1 relative flex flex-col justify-between ${spanClass} ${cardBgTheme}`}
              >
                <div>
                  {/* Quote marks watermarks */}
                  <span className="absolute right-6 top-6 text-zinc-100 opacity-60">
                    <Quote className="w-8 h-8 rotate-180 fill-zinc-50 text-zinc-200/40" />
                  </span>

                  {/* Tag Pill */}
                  <div className={`text-[10px] font-bold px-2.5 py-1 rounded-full border w-fit mb-4.5 ${badgeBgClass}`}>
                    {item.tag}
                  </div>

                  {/* Primary Message */}
                  <p className={`text-zinc-800 font-medium italic leading-relaxed mb-6 relative z-10 ${quoteSizeClass}`}>
                    “{item.quote}”
                  </p>
                </div>

                {/* Bio Divider */}
                <div className="border-t border-zinc-100 pt-4 flex items-center gap-3">
                  {item.avatarUrl ? (
                    <img 
                      src={item.avatarUrl} 
                      alt={item.author} 
                      className="w-10 h-10 rounded-full object-cover border-2 border-primary/20 bg-zinc-100"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center">
                      {item.author.charAt(0)}
                    </div>
                  )}
                  <div>
                    <h4 className="font-display font-semibold text-xs text-zinc-950">{item.author}</h4>
                    <p className="text-[10px] text-zinc-500 font-mono">{item.role}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Section Closing */}
        <div className="text-center mt-16 max-w-xl mx-auto">
          <p className="font-display font-bold text-zinc-800 text-lg sm:text-xl border-l-4 border-primary pl-4 inline-block text-left italic">
            iKalinga was created not just as an app — but as a movement for better animal welfare through community warmth and technology.
          </p>
        </div>

      </div>
    </section>
  );
}
