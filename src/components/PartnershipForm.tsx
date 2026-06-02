import React, { useState } from 'react';
import { Heart, Sparkles, Send, CheckCircle, Mail, Briefcase, User, MessageSquare, ShieldCheck, HelpCircle } from 'lucide-react';
import { PartnershipInput } from '../types';

interface PartnershipFormProps {
  id?: string;
}

export default function PartnershipForm({ id = "partnership-form" }: PartnershipFormProps) {
  const [formData, setFormData] = useState<PartnershipInput>({
    name: "",
    email: "",
    role: "Fur Parent",
    organization: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successResponse, setSuccessResponse] = useState<string | null>(null);
  const [errorResponse, setErrorResponse] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorResponse(null);
    setSuccessResponse(null);

    try {
      const response = await fetch("/api/partnership", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      if (data.success) {
        setSuccessResponse(data.message);
        // Clear form
        setFormData({
          name: "",
          email: "",
          role: "Fur Parent",
          organization: "",
          message: ""
        });
      } else {
        setErrorResponse(data.error || "Something went wrong. Please check your fields.");
      }
    } catch (err: any) {
      setErrorResponse("Could not submit. Please guarantee the network server is up and runing.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id={id} className="py-24 bg-zinc-950 text-white relative overflow-hidden">
      
      {/* Background neon fluid circles */}
      <div className="absolute inset-0 z-0">
        <div className="absolute bottom-[-10%] right-[10%] w-[450px] h-[450px] bg-primary/20 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute top-[10%] left-[-10%] w-[350px] h-[350px] bg-mint/10 rounded-full blur-[100px] pointer-events-none"></div>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* L: CTA Messaging */}
          <div className="lg:col-span-6 text-left space-y-6">
            
            {/* Heart symbol chip */}
            <div className="inline-flex items-center gap-1.5 bg-primary/10 border border-primary/30 text-zinc-950 font-semibold text-xs py-1.5 px-3.5 rounded-full">
              <Heart className="w-3.5 h-3.5 fill-primary text-primary" />
              <span>THE iKALINGA PLEDGE</span>
            </div>

            <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl tracking-tight leading-tight">
              Be Part of a More <br />
              <span className="text-mint">
                Compassionate Future
              </span> <br />
              for Animals
            </h2>

            <p className="text-zinc-450 text-sm sm:text-base leading-relaxed text-zinc-400">
              Whether you’re a fur parent looking to adopt, a frontline rescuer coordinating transports, a shelter manager, a licensed veterinarian, or an NGO organization advocate — iKalinga is being designed directly for people who genuinely care.
            </p>

            <p className="text-zinc-400 text-xs italic font-serif">
              “Let’s build a stronger, safer, and highly interconnected animal welfare community together.”
            </p>

            {/* Direct contact chips */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-850">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-primary">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-zinc-500 uppercase font-mono block">Ecosystem</span>
                  <span className="text-xs font-bold text-white">Vetted Partnerships</span>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-[#7ED6A7]">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-zinc-500 uppercase font-mono block">Support Email</span>
                  <span className="text-xs font-bold text-white">hello@ikalinga.org</span>
                </div>
              </div>
            </div>

          </div>

          {/* R: Functional Lead capture form */}
          <div className="lg:col-span-6">
            
            <div className="bg-zinc-900/80 border border-zinc-800/80 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
              <div className="mb-6.5 text-left border-b border-zinc-800 pb-4">
                <h3 className="font-display font-extrabold text-lg text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#FFA726]" />
                  Join the Initiative
                </h3>
                <p className="text-xs text-zinc-400 leading-snug mt-1">
                  Tell us who you are and let's coordinate. We'll add you to our pilot tester directory!
                </p>
              </div>

              {successResponse ? (
                <div className="py-10 text-center space-y-4 animate-fadeIn">
                  <div className="w-16 h-16 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/30">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h4 className="font-display font-black text-lg text-white">Application Recorded!</h4>
                  <p className="text-xs text-zinc-300 max-w-sm mx-auto leading-relaxed bg-zinc-950 p-4 rounded-xl border border-zinc-800 font-mono">
                    "{successResponse}"
                  </p>
                  <p className="text-[11px] text-zinc-400">Our pioneer coordinating hub will email you soon.</p>
                  <button
                    onClick={() => setSuccessResponse(null)}
                    type="button"
                    className="mt-6 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-bold py-2 px-5 rounded-xl cursor-pointer"
                  >
                    Send Another Response
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4.5 text-left">
                  
                  {errorResponse && (
                    <div className="bg-red-500/10 text-red-400 text-xs p-3 rounded-xl border border-red-550 border-red-500/20">
                      ⚠️ {errorResponse}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label className="text-[10px] text-zinc-500 font-bold uppercase block mb-1.5 font-mono">Full Name</label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-3 flex items-center text-zinc-500">
                          <User className="w-4 h-4" />
                        </span>
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Juan dela Cruz"
                          className="w-full bg-zinc-950 border border-zinc-800 text-xs rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:border-primary transition-colors font-medium"
                          required
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="text-[10px] text-zinc-500 font-bold uppercase block mb-1.5 font-mono">Email Address</label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-3 flex items-center text-zinc-500">
                          <Mail className="w-4 h-4" />
                        </span>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="juan@gmail.com"
                          className="w-full bg-zinc-950 border border-zinc-800 text-xs rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:border-primary transition-colors font-medium"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Role selector dropdown */}
                    <div>
                      <label className="text-[10px] text-zinc-500 font-bold uppercase block mb-1.5 font-mono">Your Advocate Role</label>
                      <select
                        value={formData.role}
                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        className="w-full bg-zinc-950 border border-zinc-800 text-xs rounded-xl py-3 px-4 text-white focus:outline-none focus:border-primary transition-colors font-medium"
                        required
                      >
                        <option value="Fur Parent">🐶 Fur Parent</option>
                        <option value="Animal Rescuer">🐾 Animal Rescuer</option>
                        <option value="Veterinarian">🩺 Veterinarian</option>
                        <option value="Shelter Manager">🏠 Shelter Manager</option>
                        <option value="Counsel Advocate">⚖️ Welfare Advocate / NGO</option>
                        <option value="Concerned Citizen">🙋 Concerned Citizen</option>
                      </select>
                    </div>

                    {/* Organization optional */}
                    <div>
                      <label className="text-[10px] text-zinc-500 font-bold uppercase block mb-1.5 font-mono">Organization / Firm <span className="opacity-40 italic">(Optional)</span></label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-3 flex items-center text-zinc-500">
                          <Briefcase className="w-4 h-4" />
                        </span>
                        <input
                          type="text"
                          value={formData.organization}
                          onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                          placeholder="e.g. Quezon City Vets Club"
                          className="w-full bg-zinc-950 border border-zinc-800 text-xs rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:border-primary transition-colors font-medium"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Message optional */}
                  <div>
                    <label className="text-[10px] text-zinc-500 font-bold uppercase block mb-1.5 font-mono">Short Message / Collaboration Intent</label>
                    <div className="relative">
                      <span className="absolute top-3 left-3 flex text-zinc-500">
                        <MessageSquare className="w-4 h-4" />
                      </span>
                      <textarea
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell us how you would like to help iKalinga or what modules interest your shelter..."
                        className="w-full bg-zinc-950 border border-zinc-800 text-xs rounded-xl py-3 pl-10 pr-4 h-20 text-white focus:outline-none focus:border-primary transition-colors font-medium resize-none leading-relaxed"
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-primary hover:bg-mint disabled:bg-zinc-700 text-zinc-950 hover:text-white font-bold py-3.5 px-6 rounded-xl transition-all shadow-md shadow-primary/10 hover:shadow-lg hover:shadow-primary/25 flex items-center justify-center gap-2 cursor-pointer mt-2"
                  >
                    <span>{isSubmitting ? "Submitting Request..." : "Register Collaborative Alliance"}</span>
                    <Send className="w-4 h-4" />
                  </button>

                  <p className="text-[10px] text-zinc-500 text-center mt-3 leading-normal">
                    🔒 We secure your advocacy details carefully. No advertisement sharing, purely ecosystem coordination.
                  </p>

                </form>
              )}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
