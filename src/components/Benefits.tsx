import React from 'react';
import { Check, ShieldAlert, Sparkles, Building2, Heart, GraduationCap, Scale, Stethoscope } from 'lucide-react';
import { benefitGroups, logos } from '../data';

export default function Benefits() {
  
  // Icon selector based on target group for maximum design precision
  const getStakeholderIcon = (target: string) => {
    switch (target) {
      case 'Pet Adopters': 
        return <Heart className="w-5 h-5 text-primary" />;
      case 'Animal Shelters': 
        return <Building2 className="w-5 h-5 text-amber-500" />;
      case 'Veterinarians': 
        return <Stethoscope className="w-5 h-5 text-[#7ED6A7]" />;
      case 'Volunteers & Rescuers': 
        return <Sparkles className="w-5 h-5 text-sky-500" />;
      case 'Concerned Citizens': 
        return <Scale className="w-5 h-5 text-violet-500" />;
      case 'NGOs & Organizations': 
        return <GraduationCap className="w-5 h-5 text-rose-500" />;
      default: 
        return <Check className="w-5 h-5 text-zinc-500" />;
    }
  };

  return (
    <section id="benefits" className="py-24 bg-cream relative overflow-hidden">
      
      {/* Background aesthetics */}
      <div className="absolute top-[30%] left-[10%] w-72 h-72 bg-sky-500/5 rounded-full blur-[90px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 bg-[#7ED6A7]/15 text-[#30704E] text-xs font-bold uppercase tracking-wider py-1.5 px-4 rounded-full mb-4">
            <Heart className="w-3.5 h-3.5 fill-current" />
            <span>COMMUNITY ECOSYSTEM</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-zinc-900 tracking-tight leading-tight mb-4 animate-onScroll">
            Built For Every Animal Advocate
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-zinc-650 leading-relaxed">
            Welfare isn't a solitary duty. We designed iKalinga to bring all essential actors—from frontline rescuers to veterinarians and local citizens—into a single efficient circle of care.
          </p>
        </div>

        {/* Stakeholders grid cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6.5 max-w-6xl mx-auto">
          {benefitGroups.map((group) => (
            <div 
              key={group.id}
              className="bg-white rounded-3xl p-6.5 shadow-md shadow-zinc-100/60 border border-zinc-150/60 hover:shadow-xl hover:border-primary/20 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Header detail */}
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="p-3 bg-zinc-50 rounded-2xl border border-zinc-150">
                    {getStakeholderIcon(group.target)}
                  </div>
                  <h4 className="font-display font-bold text-base text-zinc-900">{group.target}</h4>
                </div>

                <p className="text-xs text-zinc-500 leading-relaxed mb-6">
                  {group.description}
                </p>
              </div>

              {/* Verified Checklist points */}
              <div className="border-t border-zinc-100 pt-5 mt-auto">
                <span className="text-[9px] font-mono font-bold uppercase text-zinc-400 block mb-3">Expected Deliverables</span>
                <ul className="space-y-2 text-xs">
                  {group.bulletPoints.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-zinc-750">
                      <div className="p-0.5 rounded bg-emerald-50 text-emerald-600 mt-0.5 shadow-sm border border-emerald-200">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-medium text-zinc-700">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Supported by Communities That Care Logo Cloud Section */}
        <div className="mt-24 border-t border-zinc-200/60 pt-16 text-center max-w-5xl mx-auto">
          <h3 className="font-display font-black text-2xl text-zinc-900 tracking-tight mb-4">
            Supported By Communities That Care
          </h3>
          <p className="text-xs sm:text-sm text-zinc-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            We aim to collaborate with organizations, universities, animal shelters, local government entities, and institutions that share the same vision — a safer, more compassionate, and digitized future for furbabies.
          </p>

          {/* Grid Layout of mockup community logo chips */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {logos.map((logo, idx) => (
              <div 
                key={idx} 
                className="bg-zinc-50 border border-zinc-200/60 rounded-2xl p-4 flex flex-col items-center justify-center min-h-[75px] hover:bg-white hover:shadow hover:border-primary/20 transition-all cursor-default"
              >
                <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 font-extrabold block text-center mb-1">
                  COLLABORATOR
                </span>
                <span className="text-xs font-bold text-zinc-700 font-display">
                  {logo}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
