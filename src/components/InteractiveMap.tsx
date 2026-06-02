import React, { useState } from 'react';
import { MapPin, Bell, Radio, Users, Check, Sparkles, AlertCircle, Heart } from 'lucide-react';
import { mockRescueAlerts } from '../data';
import { RescueAlert } from '../types';

export default function InteractiveMap() {
  const [selectedAlert, setSelectedAlert] = useState<RescueAlert | null>(mockRescueAlerts[0]);
  const [alerts, setAlerts] = useState<RescueAlert[]>(mockRescueAlerts);
  const [userReportText, setUserReportText] = useState("");
  const [userPetType, setUserPetType] = useState<'Dog' | 'Cat' | 'Puppis' | 'Other'>('Dog');
  const [userLocation, setUserLocation] = useState("San Juan, Manila");
  const [userSubmissionSuccess, setUserSubmissionSuccess] = useState(false);

  // Handle direct custom user click to submit simulation alert
  const handleSimulateAlert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userReportText.trim() || !userLocation.trim()) return;

    const newAlert: RescueAlert = {
      id: `ra_${Date.now()}`,
      status: 'Urgent',
      petType: userPetType,
      location: userLocation,
      timeAgo: "Just now",
      description: userReportText,
      coordinates: {
        x: Math.floor(Math.random() * 40) + 30, // Random center locations
        y: Math.floor(Math.random() * 40) + 30
      }
    };

    setAlerts([newAlert, ...alerts]);
    setSelectedAlert(newAlert);
    setUserReportText("");
    setUserSubmissionSuccess(true);
    setTimeout(() => {
      setUserSubmissionSuccess(false);
    }, 4500);
  };

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      
      {/* 1. SCROLLING PET TAPE (Cute Pet Marquee) */}
      <div className="border-y border-zinc-200/60 bg-primary/5 py-4 overflow-hidden relative z-15 select-none">
        <div className="flex w-max animate-marquee gap-8 whitespace-nowrap">
          {/* Preset Marquee item blocks */}
          {[
            { name: 'Oreo', type: 'Puspin Cat', tag: 'ADOPT ME', img: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=120&q=80' },
            { name: 'Brownie', type: 'Aspin Pup', tag: 'URGENT FOSTER', img: 'https://images.unsplash.com/photo-1507146426996-ef05306b995a?auto=format&fit=crop&w=120&q=80' },
            { name: 'Puti', type: 'White Aspin', tag: 'MEDICAL SAFE', img: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80' },
            { name: 'Kring', type: 'Calico Cat', tag: 'ADOPT ME', img: 'https://images.unsplash.com/photo-1548247416-ec66f4900b2e?auto=format&fit=crop&w=120&q=80' },
            { name: 'Milo', type: 'Aspin Cross', tag: 'FOSTER MATCHED', img: 'https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&w=120&q=80' },
            { name: 'Gringo', type: 'Puspin Kitt', tag: 'MEDICAL HELP', img: 'https://images.unsplash.com/photo-1519052537078-e6302a4968d4?auto=format&fit=crop&w=120&q=80' },
            { name: 'Sushi', type: 'Tuxedo Cat', tag: 'ADOPTED 🎉', img: 'https://images.unsplash.com/photo-1513360309081-36f5e880004f?auto=format&fit=crop&w=120&q=80' }
          ].map((pet, idx) => (
            <div key={idx} className="inline-flex items-center gap-2.5 bg-white border border-zinc-200/80 rounded-full py-1.5 px-3.5 hover:border-primary transition-colors">
              <img src={pet.img} alt={pet.name} className="w-8 h-8 rounded-full object-cover border border-zinc-150" />
              <div className="text-left font-sans">
                <span className="text-xs font-bold text-zinc-800 mr-1.5">{pet.name} ({pet.type})</span>
                <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded-full ${
                  pet.tag.includes('ADOPTED') 
                    ? 'bg-emerald-50 text-emerald-600' 
                    : pet.tag.includes('URGENT') || pet.tag.includes('HELP')
                      ? 'bg-red-50 text-red-500 animate-pulse'
                      : 'bg-amber-50 text-amber-600'
                }`}>
                  {pet.tag}
                </span>
              </div>
            </div>
          ))}
          {/* Duplicate to ensure seamless continuous carousel scroll */}
          {[
            { name: 'Oreo', type: 'Puspin Cat', tag: 'ADOPT ME', img: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=120&q=80' },
            { name: 'Brownie', type: 'Aspin Pup', tag: 'URGENT FOSTER', img: 'https://images.unsplash.com/photo-1507146426996-ef05306b995a?auto=format&fit=crop&w=120&q=80' },
            { name: 'Puti', type: 'White Aspin', tag: 'MEDICAL SAFE', img: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80' },
            { name: 'Kring', type: 'Calico Cat', tag: 'ADOPT ME', img: 'https://images.unsplash.com/photo-1548247416-ec66f4900b2e?auto=format&fit=crop&w=120&q=80' },
            { name: 'Milo', type: 'Aspin Cross', tag: 'FOSTER MATCHED', img: 'https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&w=120&q=80' },
            { name: 'Gringo', type: 'Puspin Kitt', tag: 'MEDICAL HELP', img: 'https://images.unsplash.com/photo-1519052537078-e6302a4968d4?auto=format&fit=crop&w=120&q=80' },
            { name: 'Sushi', type: 'Tuxedo Cat', tag: 'ADOPTED 🎉', img: 'https://images.unsplash.com/photo-1513360309081-36f5e880004f?auto=format&fit=crop&w=120&q=80' }
          ].map((pet, idx) => (
            <div key={`dup-${idx}`} className="inline-flex items-center gap-2.5 bg-white border border-zinc-200/80 rounded-full py-1.5 px-3.5 hover:border-primary transition-colors">
              <img src={pet.img} alt={pet.name} className="w-8 h-8 rounded-full object-cover border border-zinc-150" />
              <div className="text-left font-sans">
                <span className="text-xs font-bold text-zinc-800 mr-1.5">{pet.name} ({pet.type})</span>
                <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded-full ${
                  pet.tag.includes('ADOPTED') 
                    ? 'bg-emerald-50 text-emerald-600' 
                    : pet.tag.includes('URGENT') || pet.tag.includes('HELP')
                      ? 'bg-red-50 text-red-500 animate-pulse'
                      : 'bg-amber-50 text-amber-600'
                }`}>
                  {pet.tag}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. THE INTERACTIVE DISPATCH MAP SECTION */}
      <div className="max-w-7xl mx-auto px-6 mt-20 relative z-10">
        
        {/* Header content */}
        <div className="flex flex-col md:flex-row items-start justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-red-500 bg-red-500/10 border border-red-500/20 text-xs px-2.5 py-1 rounded-full font-bold uppercase tracking-wider mb-3">
              <Radio className="w-3.5 h-3.5 animate-pulse" />
              <span>LIVE DISPATCH SIMULATOR</span>
            </div>
            <h3 className="font-display font-black text-2xl sm:text-3xl text-zinc-900 tracking-tight leading-none mb-3">
              Localized Rescue Map Preview
            </h3>
            <p className="text-sm text-zinc-600 leading-relaxed">
              When a resident posts a crisis alert, it gets pinned to the local iKalinga dashboard. Volunteers in the immediate vicinity receive map-routing data to expedite first-response clinical care.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-zinc-50 border border-zinc-200/60 p-4.5 rounded-2xl">
            <div className="text-left">
              <span className="text-2xl font-display font-black text-primary block leading-none">2,850+</span>
              <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Stray animals assisted</span>
            </div>
            <div className="w-px h-10 bg-zinc-200"></div>
            <div className="text-left">
              <span className="text-2xl font-display font-black text-[#7ED6A7] block leading-none">12 Mins</span>
              <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">First Dispatch Speed</span>
            </div>
          </div>
        </div>

        {/* The Dashboard Map Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-6xl mx-auto">
          
          {/* LEFT: The Styled Custom Map Panel */}
          <div className="lg:col-span-7 bg-zinc-950 rounded-3xl p-6 shadow-xl border border-zinc-800 min-h-[420px] relative flex flex-col justify-between overflow-hidden">
            
            {/* Background design representing high tech radar coordinate grids */}
            <div className="absolute inset-0 opacity-15">
              <div className="absolute inset-0 bg-[radial-gradient(var(--color-primary)_1px,transparent_1px)] [background-size:16px_16px]"></div>
            </div>

            {/* Custom styled map graphic representing abstract Metro Manila waterlines & blocks */}
            <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full object-contain -z-10 p-4">
              {/* Abstract rivers styled with rich charcoal/zinc */}
              <path d="M 0 120 Q 150 180 220 200 T 400 240" fill="none" stroke="#1E293B" strokeWidth="24" strokeLinecap="round" />
              <path d="M 220 200 Q 180 320 240 400" fill="none" stroke="#1E293B" strokeWidth="12" strokeLinecap="round" />
              {/* Styled Manila mainland shapes */}
              <rect x="30" y="40" width="120" height="90" rx="30" fill="#0F172A" opacity="0.9" />
              <rect x="230" y="50" width="130" height="110" rx="40" fill="#0F172A" opacity="0.9" />
              <circle cx="200" cy="240" r="110" fill="#0F172A" opacity="0.8" />
              <rect x="80" y="270" width="150" height="100" rx="40" fill="#0F172A" opacity="0.9" />
            </svg>

            {/* Overlay Active Glowing Alerts pins */}
            {alerts.map((alert) => (
              <button
                key={alert.id}
                onClick={() => setSelectedAlert(alert)}
                style={{ left: `${alert.coordinates.x}%`, top: `${alert.coordinates.y}%` }}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 group z-20 cursor-pointer"
              >
                {/* Radar ripple rings */}
                <span className={`absolute inline-flex h-10 w-10 -left-3.5 -top-3.5 rounded-full opacity-65 animate-ping duration-1000 ${
                  alert.status === 'Urgent' ? 'bg-red-400' : alert.status === 'Rescued' ? 'bg-emerald-400' : 'bg-amber-400'
                }`}></span>
                
                {/* Pin marker structure */}
                <div className={`w-7.5 h-7.5 rounded-full flex items-center justify-center border-2 border-white shadow-lg text-white transition-transform duration-200 group-hover:scale-115 ${
                  alert.status === 'Urgent' 
                    ? 'bg-red-500' 
                    : alert.status === 'Rescued' 
                      ? 'bg-emerald-500' 
                      : 'bg-amber-500'
                }`}>
                  <MapPin className="w-4 h-4 fill-white text-transparent" />
                </div>

                {/* Micro tooltip hovering */}
                <div className="absolute top-8 left-1/2 transform -translate-x-1/2 bg-zinc-900 text-white text-[9px] py-1 px-2.5 rounded-md opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap shadow-lg">
                  📍 {alert.location}
                </div>
              </button>
            ))}

            {/* Map Legends Block */}
            <div className="bg-white/90 backdrop-blur-md rounded-2xl p-4 border border-white max-w-[190px] shadow-md z-30 self-start mt-auto ml-2">
              <span className="text-[10px] font-bold text-zinc-500 block mb-2 font-mono">MAP LEGENDS</span>
              <div className="flex flex-col gap-2 font-sans text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded-full bg-red-500 border border-white block"></span>
                  <span className="font-semibold text-zinc-700">Urgent Case</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded-full bg-amber-500 border border-white block"></span>
                  <span className="font-semibold text-zinc-700">Coordinating Transit</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded-full bg-emerald-500 border border-white block"></span>
                  <span className="font-semibold text-zinc-700">Safely Fostered</span>
                </div>
              </div>
            </div>

            <div className="absolute top-4 right-4 bg-zinc-900/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-zinc-700/50 text-white text-[10px] font-mono flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 bg-red-550 bg-red-500 rounded-full animate-ping"></span>
              <span>SIMULATED RADAR AREA</span>
            </div>

          </div>

          {/* RIGHT: Alert Details and Custom submission form simulation */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            
            {/* Upper details bubble of currently selected alert */}
            <div className="bg-zinc-50 rounded-3xl p-5 border border-zinc-200/60 shadow-sm text-left">
              <div className="flex justify-between items-center mb-3">
                <span className="text-[10px] font-mono text-zinc-500">ACTIVE LOG COORDINATES</span>
                <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full font-mono ${
                  selectedAlert?.status === 'Urgent' 
                    ? 'bg-red-50 text-red-600' 
                    : selectedAlert?.status === 'Rescued'
                      ? 'bg-emerald-50 text-emerald-600'
                      : 'bg-amber-50 text-amber-600'
                }`}>
                  ● {selectedAlert?.status || 'Coordinating'}
                </span>
              </div>

              {selectedAlert ? (
                <div className="animate-fadeIn">
                  <span className="text-[10px] uppercase font-bold text-primary tracking-wider">{selectedAlert.petType} Alert</span>
                  <h4 className="font-display font-extrabold text-base text-zinc-900 mb-1 leading-snug">
                    {selectedAlert.location}
                  </h4>
                  <p className="text-zinc-500 text-[10px] font-mono mb-3">{selectedAlert.timeAgo}</p>
                  <p className="text-xs text-zinc-700 leading-relaxed bg-white p-3 rounded-xl border border-zinc-150 mb-4">
                    "{selectedAlert.description}"
                  </p>

                  <div className="flex items-center gap-4 text-[10px] text-zinc-500 font-mono mt-1 pt-3 border-t border-zinc-150">
                    <span className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-zinc-400" />
                      4 connected pilots
                    </span>
                    <span>•</span>
                    <span className="font-bold text-emerald-600">Active status</span>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-zinc-500 italic py-6 text-center">Click a pulsing radar node on the map to inspect details.</p>
              )}
            </div>

            {/* Lower custom reporting interface */}
            <div className="bg-white rounded-3xl p-5 border border-zinc-200/80 shadow-md text-left flex-1 flex flex-col justify-between">
              <div>
                <h4 className="font-display font-extrabold text-sm text-zinc-900 mb-2.5 flex items-center gap-2">
                  <Bell className="w-4 h-4 text-primary" />
                  Test Post a Stray Alert Notification
                </h4>
                <p className="text-[11px] text-zinc-500 mb-4 leading-relaxed">
                  Log a stray sighting simulated pin. See it display instantaneously on the left dispatcher radar!
                </p>

                <form onSubmit={handleSimulateAlert} className="flex flex-col gap-3">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[9px] text-zinc-400 font-bold uppercase block mb-1">Companion Type</label>
                      <select 
                        value={userPetType}
                        onChange={(e) => setUserPetType(e.target.value as any)}
                        className="w-full bg-zinc-50 border border-zinc-200 text-xs rounded-xl p-2 font-medium"
                      >
                        <option value="Dog">🐶 Stray Dog</option>
                        <option value="Cat">🐱 Stray Cat</option>
                        <option value="Puppis">🐾 Puppy / Kitten</option>
                        <option value="Other">🐇 Other Animal</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[9px] text-zinc-400 font-bold uppercase block mb-1">Manila Location</label>
                      <input 
                        type="text" 
                        value={userLocation} 
                        onChange={(e) => setUserLocation(e.target.value)}
                        placeholder="e.g. Taft Avenue, Manila" 
                        className="w-full bg-zinc-50 border border-zinc-200 text-xs rounded-xl p-2 font-medium"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[9px] text-zinc-400 font-bold uppercase block mb-1">Incident Sighting details</label>
                    <textarea
                      value={userReportText}
                      onChange={(e) => setUserReportText(e.target.value)}
                      placeholder="e.g. Friendly hungry puppy sitting near the convenience store corner shelter."
                      className="w-full bg-zinc-50 border border-zinc-200 text-xs rounded-xl p-2 h-14 resize-none leading-snug"
                      required
                    />
                  </div>

                  {userSubmissionSuccess ? (
                    <div className="bg-emerald-50 text-emerald-700 text-[10px] font-bold p-2.5 rounded-xl border border-emerald-200 flex items-center gap-2 animate-fadeIn">
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span>Sighting pinned to coordinates! Check the map radar.</span>
                    </div>
                  ) : (
                    <button
                      type="submit"
                      className="w-full bg-primary hover:bg-mint text-zinc-950 hover:text-white text-xs font-black py-2.5 px-4 rounded-xl shadow cursor-pointer transition-colors"
                    >
                      Trigger Simulated Alert Broadcast
                    </button>
                  )}
                </form>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
