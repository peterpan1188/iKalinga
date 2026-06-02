import React, { useState } from 'react';
import { Shield, Users, SearchCheck, Clock, TrendingDown, EyeOff, Radio, Users2, Sparkles, CheckCircle2, BarChart3, ArrowRight, ChevronLeft, ChevronRight, TrendingUp } from 'lucide-react';

export default function Reality() {
  const [activeSlide, setActiveSlide] = useState<'metrics' | 'timeline'>('metrics');
  const [activeTab, setActiveTab] = useState<'traditional' | 'ikalinga'>('traditional');

  return (
    <section id="reality" className="py-24 bg-cream text-zinc-900 relative overflow-hidden">
      
      {/* Light background radial styling */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[35%] right-[10%] w-[350px] h-[350px] bg-primary/10 rounded-full blur-[110px] pointer-events-none"></div>
        <div className="absolute bottom-[20%] left-[-50px] w-[300px] h-[300px] bg-sky-500/10 rounded-full blur-[100px] pointer-events-none"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-20 text-left">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 text-zinc-950 text-xs font-bold font-mono tracking-widest uppercase py-1.5 px-3.5 rounded-full mb-4">
            <Radio className="w-3.5 h-3.5 animate-pulse text-zinc-950" />
            <span>REALITY CHECK: THE MANILA SCENE</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl tracking-tight leading-tight mb-6 animate-fadeIn text-zinc-900">
            The Growing Need for <br />
            <span className="text-mint">
              Animal Welfare Solutions
            </span>
          </h2>
          <p className="text-zinc-600 text-sm sm:text-base md:text-lg leading-relaxed">
            Stray animals deserve more than a coin toss. Current response metrics depict heavy backlogs where localized volunteers are eager to assist, but lack direct channels. Let's look at the hard truths.
          </p>
        </div>

        {/* Statistic Cards Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          
          {/* Card 1 */}
          <div className="bg-white border border-zinc-200 rounded-3xl p-6.5 hover:border-primary/50 hover:shadow-lg transition-all group">
            <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center text-zinc-950 mb-5 group-hover:scale-105 transition-transform">
              <EyeOff className="w-6 h-6" />
            </div>
            <p className="text-[10px] font-mono tracking-widest text-zinc-400 font-bold uppercase mb-2">SHELTER OVERCROWDING</p>
            <h3 className="font-display font-bold text-lg text-zinc-900 mb-3">
              Millions of animals remain homeless
            </h3>
            <p className="text-xs text-zinc-600 leading-relaxed">
              Shelters and rescuers fight uphill battles against overcrowding, strained funds, and a severe absence of digital adoption pipelines.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white border border-zinc-200 rounded-3xl p-6.5 hover:border-sky-500/50 hover:shadow-lg transition-all group">
            <div className="w-12 h-12 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-600 mb-5 group-hover:scale-105 transition-transform">
              <SearchCheck className="w-6 h-6" />
            </div>
            <p className="text-[10px] font-mono tracking-widest text-zinc-400 font-bold uppercase mb-2">FRAGMENTED SECTIONS</p>
            <h3 className="font-display font-bold text-lg text-zinc-900 mb-3">
              Lost pets rely on social feeds alone
            </h3>
            <p className="text-xs text-zinc-600 leading-relaxed">
              Without unified tracking and regional filters, desperate fur owners see their recovery chances decline exponentially over critical days.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white border border-zinc-200 rounded-3xl p-6.5 hover:border-red-500/50 hover:shadow-lg transition-all group">
            <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-500 mb-5 group-hover:scale-105 transition-transform">
              <Clock className="w-6 h-6" />
            </div>
            <p className="text-[10px] font-mono tracking-widest text-zinc-400 font-bold uppercase mb-2">TACTICAL DELAYS</p>
            <h3 className="font-display font-bold text-lg text-zinc-900 mb-3">
              Limited rescue coordination tools
            </h3>
            <p className="text-xs text-zinc-600 leading-relaxed">
              Rescuers struggle without regional alerts. Gaps in team communication delay urgent clinical treatments and safety transport routing.
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-white border border-zinc-200 rounded-3xl p-6.5 hover:border-emerald-500/50 hover:shadow-lg transition-all group">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-600 mb-5 group-hover:scale-105 transition-transform">
              <Users2 className="w-6 h-6" />
            </div>
            <p className="text-[10px] font-mono tracking-widest text-zinc-400 font-bold uppercase mb-2">ACTIVE CITIZENRY</p>
            <h3 className="font-display font-bold text-lg text-zinc-900 mb-3">
              People are eager to participate
            </h3>
            <p className="text-xs text-zinc-600 leading-relaxed">
              Thousands of local furbaby enthusiasts want to adopt, foster, and support stray welfare if provided clean, verified tools.
            </p>
          </div>

        </div>

        {/* Interactive Comparison Infographic Block - Styled as a Premium PowerPoint / Deck Slide */}
        <div className="bg-white border border-zinc-200/80 shadow-xl rounded-3xl p-6 md:p-10 w-full overflow-hidden">
          
          {/* Deck Header & Slide Switcher */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8 pb-8 border-b border-zinc-150">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="bg-amber-100 text-amber-800 text-[10px] font-mono font-bold tracking-widest uppercase py-0.5 px-2.5 rounded-md">
                  EXECUTIVE PERFORMANCE DECK
                </span>
                <span className="text-zinc-400 text-xs font-mono font-medium">| {activeSlide === 'metrics' ? 'Slide 1 of 2' : 'Slide 2 of 2'}</span>
              </div>
              <h3 className="font-display font-black text-xl sm:text-2xl text-zinc-900">
                Comparative Performance Metrics
              </h3>
            </div>
            
            {/* Slide Navigation Toggles */}
            <div className="flex bg-zinc-150/60 p-1 rounded-xl border border-zinc-200 select-none">
              <button 
                onClick={() => setActiveSlide('metrics')}
                className={`flex items-center gap-1.5 py-2 px-4 rounded-lg font-bold text-xs transition-colors cursor-pointer ${
                  activeSlide === 'metrics' ? 'bg-zinc-950 text-white shadow' : 'text-zinc-500 hover:text-zinc-800'
                }`}
              >
                <BarChart3 className="w-3.5 h-3.5" />
                <span>1. Speed & Reach Charts</span>
              </button>
              <button 
                onClick={() => setActiveSlide('timeline')}
                className={`flex items-center gap-1.5 py-2 px-4 rounded-lg font-bold text-xs transition-all cursor-pointer ${
                  activeSlide === 'timeline' ? 'bg-zinc-950 text-white shadow' : 'text-zinc-500 hover:text-zinc-800'
                }`}
              >
                <TrendingUp className="w-3.5 h-3.5" />
                <span>2. Rescue Deliveries Timeline</span>
              </button>
            </div>
          </div>

          {/* SLIDE 1: DATA GRAPH BENCHMARKS */}
          {activeSlide === 'metrics' ? (
            <div className="space-y-8 animate-fadeIn">
              <div className="p-4 bg-zinc-50 rounded-2xl border border-zinc-150 mb-2 flex items-center gap-3">
                <div className="p-2 bg-primary/20 rounded-lg text-zinc-900">
                  <BarChart3 className="w-5 h-5 animate-pulse" />
                </div>
                <p className="text-xs sm:text-sm text-zinc-650 leading-relaxed font-semibold">
                  <strong>Slide Insights:</strong> Solid factual indicators showcasing how iKalinga’s focused digital pipeline bypasses social algorithm blocks to locate, notify, and rescue pets.
                </p>
              </div>

              {/* Grid of Data Graphs */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
                
                {/* Chart 1: Alert Speed */}
                <div className="bg-zinc-50/50 rounded-2xl border border-zinc-200/60 p-6 flex flex-col justify-between transition-all hover:shadow-md">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono text-zinc-450 font-bold uppercase tracking-wider block">METRIC 01</span>
                      <span className="text-[10px] font-mono bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-extrabold">99.8% FASTER</span>
                    </div>
                    <h4 className="font-display font-black text-sm text-zinc-800 mb-6 uppercase tracking-tight">ALERT LAUNCH VELOCITY</h4>
                    
                    {/* Visual Graph Bars */}
                    <div className="space-y-4">
                      {/* Traditional bar */}
                      <div>
                        <div className="flex justify-between items-center text-xs mb-1">
                          <span className="font-semibold text-zinc-500">Facebook / Feeds</span>
                          <span className="font-mono font-bold text-rose-600">48 hrs avg.</span>
                        </div>
                        <div className="w-full bg-zinc-200 rounded-full h-3">
                          <div className="bg-rose-400 h-3 rounded-full w-[95%]"></div>
                        </div>
                      </div>

                      {/* iKalinga Bar */}
                      <div>
                        <div className="flex justify-between items-center text-xs mb-1">
                          <span className="font-bold text-zinc-900 flex items-center gap-1">
                            🚀 iKalinga Cloud
                          </span>
                          <span className="font-mono font-extrabold text-emerald-600">&lt; 3 mins</span>
                        </div>
                        <div className="w-full bg-zinc-250 rounded-full h-3.5">
                          <div className="bg-emerald-500 h-3.5 rounded-full w-[8%] relative">
                            {/* Accent indicator point */}
                            <div className="absolute right-0 top-0 w-2.5 h-3.5 bg-emerald-300 rounded-r-full"></div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Stat Highlight Block */}
                    <div className="mt-6 bg-emerald-50/50 border border-emerald-100/80 rounded-xl p-3 flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase text-emerald-800 tracking-wider">RESPONSE BOOSTER</span>
                      <span className="text-lg font-black text-emerald-600">960x</span>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-zinc-200 text-[11px] text-zinc-500 leading-relaxed">
                    Social postings require artificial algorithm boosts, while iKalinga bypasses feeds to hit local targets instantly.
                  </div>
                </div>

                {/* Chart 2: Community Reach Radius */}
                <div className="bg-zinc-50/50 rounded-2xl border border-zinc-200/60 p-6 flex flex-col justify-between transition-all hover:shadow-md">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono text-zinc-450 font-bold uppercase tracking-wider block">METRIC 02</span>
                      <span className="text-[10px] font-mono bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-extrabold">25x EXPANSION</span>
                    </div>
                    <h4 className="font-display font-black text-sm text-zinc-800 mb-6 uppercase tracking-tight">ACTIVE ALERT LOCAL RADIUS</h4>
                    
                    {/* Visual Graph Bars */}
                    <div className="space-y-4">
                      {/* Traditional bar */}
                      <div>
                        <div className="flex justify-between items-center text-xs mb-1">
                          <span className="font-semibold text-zinc-500">Traditional Feeds</span>
                          <span className="font-mono font-bold text-zinc-650">200 meters</span>
                        </div>
                        <div className="w-full bg-zinc-150 rounded-full h-3">
                          <div className="bg-zinc-400 h-3 rounded-full w-[10%]"></div>
                        </div>
                      </div>

                      {/* iKalinga Bar */}
                      <div>
                        <div className="flex justify-between items-center text-xs mb-1">
                          <span className="font-bold text-zinc-900">iKalinga Geo-Mesh</span>
                          <span className="font-mono font-extrabold text-emerald-600">5,000 meters</span>
                        </div>
                        <div className="w-full bg-zinc-200 rounded-full h-3.5">
                          <div className="bg-emerald-500 h-3.5 rounded-full w-[95%]"></div>
                        </div>
                      </div>
                    </div>

                    {/* Stat Highlight Block */}
                    <div className="mt-6 bg-emerald-50/50 border border-emerald-100/80 rounded-xl p-3 flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase text-emerald-800 tracking-wider">COVERAGE REACH</span>
                      <span className="text-lg font-black text-emerald-600">5.0 km</span>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-zinc-200 text-[11px] text-zinc-500 leading-relaxed">
                    iKalinga blankets a massive geographic coordinate grid to coordinate with active shelters and animal guardians immediately.
                  </div>
                </div>

                {/* Chart 3: Successful Rescue Probability */}
                <div className="bg-zinc-50/50 rounded-2xl border border-zinc-200/60 p-6 flex flex-col justify-between transition-all hover:shadow-md">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono text-zinc-450 font-bold uppercase tracking-wider block">METRIC 03</span>
                      <span className="text-[10px] font-mono bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-extrabold">5.8x IMPROVEMENT</span>
                    </div>
                    <h4 className="font-display font-black text-sm text-zinc-800 mb-6 uppercase tracking-tight">SAFE RECOVERY RATE %</h4>
                    
                    {/* Visual Graph Bars */}
                    <div className="space-y-4">
                      {/* Traditional bar */}
                      <div>
                        <div className="flex justify-between items-center text-xs mb-1">
                          <span className="font-semibold text-zinc-500">Uncoordinated Posts</span>
                          <span className="font-mono font-bold text-rose-500">~15% success</span>
                        </div>
                        <div className="w-full bg-zinc-200 rounded-full h-3">
                          <div className="bg-rose-400 h-3 rounded-full w-[15%]"></div>
                        </div>
                      </div>

                      {/* iKalinga Bar */}
                      <div>
                        <div className="flex justify-between items-center text-xs mb-1">
                          <span className="font-bold text-zinc-900">Ecosystem Outcome</span>
                          <span className="font-mono font-extrabold text-emerald-600">~88% success</span>
                        </div>
                        <div className="w-full bg-zinc-200 rounded-full h-3.5">
                          <div className="bg-emerald-500 h-3.5 rounded-full w-[88%]"></div>
                        </div>
                      </div>
                    </div>

                    {/* Stat Highlight Block */}
                    <div className="mt-6 bg-emerald-50/50 border border-emerald-100/80 rounded-xl p-3 flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase text-emerald-800 tracking-wider">SAVED LIVES RATIO</span>
                      <span className="text-lg font-black text-emerald-600">8.8 in 10</span>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-zinc-200 text-[11px] text-zinc-500 leading-relaxed">
                    By coordinating vet availability, breed detection classifiers, and real-time response maps, rehoming probability shoots up.
                  </div>
                </div>

              </div>

              {/* PPT Slide Footer Decor */}
              <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 pt-4 border-t border-zinc-100">
                <span>PROJECT IKALINGA DECK RESEARCH v0.1</span>
                <span>CONFIDENTIAL & PUBLIC INTEGRATION</span>
              </div>
            </div>
          ) : (
            /* SLIDE 2: WORKFLOWS COMPARATIVE IN LAYOUT */
            <div className="space-y-8 animate-fadeIn">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Left Column Slide Block: Traditional Postings */}
                <div className="p-6 rounded-3xl bg-rose-50/30 border border-rose-200/40">
                  <div className="flex items-center gap-2.5 mb-6 text-rose-600 border-b border-rose-100 pb-4">
                    <TrendingDown className="w-5 h-5" />
                    <h4 className="font-display font-black text-sm uppercase tracking-wider text-rose-700">
                      Traditional Fragmented Loop
                    </h4>
                  </div>

                  <div className="space-y-6 relative border-l border-rose-100 pl-4 ml-2">
                    
                    {/* Step 1 */}
                    <div className="relative">
                      <div className="absolute -left-[23px] top-1 w-2.5 h-2.5 rounded-full bg-rose-400 border border-white"></div>
                      <h5 className="font-bold text-xs text-zinc-800 uppercase font-mono tracking-tight mb-1">01. Casual Posting</h5>
                      <p className="text-xs text-zinc-500 leading-relaxed">
                        User uploads photos on private feeds. It remains localized, buried quickly under algorithm trends.
                      </p>
                    </div>

                    {/* Step 2 */}
                    <div className="relative">
                      <div className="absolute -left-[23px] top-1 w-2.5 h-2.5 rounded-full bg-rose-400 border border-white"></div>
                      <h5 className="font-bold text-xs text-zinc-800 uppercase font-mono tracking-tight mb-1">02. Fragmented Feeds</h5>
                      <p className="text-xs text-zinc-500 leading-relaxed">
                        Well-intentioned volunteers tag friends. No coordination maps are available; data is unindexed and easily forgotten.
                      </p>
                    </div>

                    {/* Step 3 */}
                    <div className="relative">
                      <div className="absolute -left-[23px] top-1.5 w-3.5 h-3.5 rounded-full bg-rose-500 border-2 border-white flex items-center justify-center"></div>
                      <h5 className="font-bold text-xs text-rose-700 uppercase font-mono tracking-tight mb-1">METRIC OUTCOME</h5>
                      <div className="text-lg font-display font-bold text-rose-600">
                        12 to 72 Hours Delay
                      </div>
                      <p className="text-[11px] text-zinc-500 leading-relaxed mt-0.5">
                        High expiration rate. The physical window for recovery closes before rescuers are even notified.
                      </p>
                    </div>

                  </div>
                </div>

                {/* Right Column Slide Block: iKalinga Ecosystem */}
                <div className="p-6 rounded-3xl bg-emerald-50/20 border border-emerald-100">
                  <div className="flex items-center gap-2.5 mb-6 text-emerald-600 border-b border-emerald-100/60 pb-4">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <h4 className="font-display font-black text-sm uppercase tracking-wider text-emerald-800">
                      iKalinga Centralized Pipeline
                    </h4>
                  </div>

                  <div className="space-y-6 relative border-l border-emerald-100 pl-4 ml-2">
                    
                    {/* Step 1 */}
                    <div className="relative">
                      <div className="absolute -left-[23px] top-1 w-2.5 h-2.5 rounded-full bg-emerald-500 border border-white"></div>
                      <h5 className="font-bold text-xs text-zinc-800 uppercase font-mono tracking-tight mb-1">01. Geofenced Instant Alert</h5>
                      <p className="text-xs text-zinc-650 leading-relaxed">
                        Reports are instantly validated. Surrounding vet clinics and local guardians get instant geolocation signals.
                      </p>
                    </div>

                    {/* Step 2 */}
                    <div className="relative">
                      <div className="absolute -left-[23px] top-1 w-2.5 h-2.5 rounded-full bg-emerald-500 border border-white"></div>
                      <h5 className="font-bold text-xs text-zinc-800 uppercase font-mono tracking-tight mb-1">02. AI-Breed Matching</h5>
                      <p className="text-xs text-zinc-650 leading-relaxed">
                        Breed scanning algorithm flags pet listings instantly, comparing facial markings and local coordinates instantly.
                      </p>
                    </div>

                    {/* Step 3 */}
                    <div className="relative">
                      <div className="absolute -left-[23px] top-1.5 w-3.5 h-3.5 rounded-full bg-emerald-600 border-2 border-white flex items-center justify-center"></div>
                      <h5 className="font-bold text-xs text-emerald-800 uppercase font-mono tracking-tight mb-1">METRIC OUTCOME</h5>
                      <div className="text-lg font-display font-bold text-emerald-650">
                        &lt; 30 Minutes Response Time
                      </div>
                      <p className="text-[11px] text-zinc-600 leading-relaxed mt-0.5">
                        Consolidated channels mean immediate action. Strays are retrieved, fed, and brought to rescue shelters.
                      </p>
                    </div>

                  </div>
                </div>

              </div>

              {/* PPT Slide Footer Decor */}
              <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 pt-4 border-t border-zinc-100">
                <span>PROJECT IKALINGA TEAM PRESENTATION v0.1</span>
                <span>SLIDE 2 OF 2 — PROCESS MAPS</span>
              </div>
            </div>
          )}
        </div>

        {/* Emotional Closing Line Container */}
        <div className="text-center mt-16 max-w-2xl mx-auto border-t border-zinc-200 pt-8">
          <p className="text-lg sm:text-xl font-medium tracking-tight text-zinc-800 italic">
            "Technology alone cannot solve animal welfare — <strong className="text-zinc-950 not-italic font-extrabold uppercase bg-primary/20 px-3 py-1 rounded-lg">but it can empower the people who care.</strong>"
          </p>
        </div>

      </div>
    </section>
  );
}
