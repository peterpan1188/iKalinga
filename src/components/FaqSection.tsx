import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { faqs } from '../data';

export default function FaqSection() {
  const [openId, setOpenId] = useState<string | null>("q1");

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 bg-white relative overflow-hidden">
      
      {/* Visual background accents */}
      <div className="absolute bottom-[10%] left-[-100px] w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1 bg-[#EEF2F6] text-zinc-650 text-xs font-bold uppercase tracking-wider py-1.5 px-3.5 rounded-full mb-4">
            <HelpCircle className="w-3.5 h-3.5 text-zinc-500" />
            <span>LEARN MORE ABOUT US</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-zinc-900 tracking-tight leading-none mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-zinc-500">
            Got questions about iKalinga's vision or development roadmap? Find clear, human answers directly below.
          </p>
        </div>

        {/* Interactive accordion lists */}
        <div className="space-y-4 max-w-3xl mx-auto text-left">
          {faqs.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div 
                key={item.id}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen 
                    ? 'bg-amber-50/15 border-primary shadow-sm' 
                    : 'bg-zinc-50/50 hover:bg-zinc-50 border-zinc-200'
                }`}
              >
                {/* Expand Toggle Trigger button */}
                <button
                  type="button"
                  onClick={() => toggleAccordion(item.id)}
                  className="w-full flex items-center justify-between p-5 text-left font-display font-semibold text-sm sm:text-base text-zinc-900 cursor-pointer select-none"
                >
                  <span className="pr-4 leading-snug">{item.question}</span>
                  <div className={`p-1.5 rounded-lg border transition-colors ${
                    isOpen 
                      ? 'bg-primary/10 border-primary/20 text-primary' 
                      : 'bg-white border-zinc-200 text-zinc-400'
                  }`}>
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                {/* Sliding collapsible panel description */}
                {isOpen && (
                  <div className="p-5 pt-0 border-t border-zinc-200/45 text-xs sm:text-sm text-zinc-650 leading-relaxed font-sans text-zinc-600 animate-fadeIn bg-white/40">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
