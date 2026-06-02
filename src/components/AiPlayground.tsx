import React, { useState, useRef } from 'react';
import { Sparkles, UploadCloud, PawPrint, Eye, Info, RefreshCw, BarChart2, Heart, CheckCircle } from 'lucide-react';
import { samplePetsForAi } from '../data';
import { AnalysisResponse } from '../types';

export default function AiPlayground() {
  const [selectedPreset, setSelectedPreset] = useState<string | null>("sp1");
  const [customImage, setCustomImage] = useState<string | null>(null);
  const [customMime, setCustomMime] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [result, setResult] = useState<AnalysisResponse | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const loadingPhrases = [
    "🐾 Scanning whiskers and muzzle alignments...",
    "🦴 Counting tail wag metrics...",
    "🐶 Analyzing friendly Pinoy breed markers (Aspin/Puspin metrics)...",
    "✨ Requesting Gemini AI specialized classification...",
    "💖 Building custom veterinary and care logs..."
  ];

  // Convert File to Base64
  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file (PNG, JPG, JPEG).');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setCustomImage(reader.result as string);
      setCustomMime(file.type);
      setSelectedPreset(null); // Deselect presets
      setResult(null);
      setErrorStatus(null);
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const selectPreset = (presetId: string) => {
    setSelectedPreset(presetId);
    setCustomImage(null);
    setCustomMime(null);
    setResult(null);
    setErrorStatus(null);
  };

  const runAnalysis = async () => {
    setIsAnalyzing(true);
    setResult(null);
    setErrorStatus(null);
    setLoadingStep(0);

    // Staggered loading phrase ticker
    const phraseInterval = setInterval(() => {
      setLoadingStep(prev => {
        if (prev < loadingPhrases.length - 1) return prev + 1;
        return prev;
      });
    }, 1000);

    try {
      let imageBase64 = "";
      let mimeType = "image/jpeg";

      if (customImage) {
        imageBase64 = customImage;
        mimeType = customMime || "image/jpeg";
      } else if (selectedPreset) {
        const found = samplePetsForAi.find(p => p.id === selectedPreset);
        if (found) {
          // Preset image. Let's fetch the imageUrl, convert to base64, and send to the server!
          // To keep it robust and offline-simulation resilient, we can convert to base64 or pass a mock.
          // Let's call the server! We can send the unsplash URL if required, but wait, the server expects base64.
          // Let's download and base64 represent the URL on the fly, or if it fails, send the image URL.
          // To guarantee it works perfectly in sandboxed iframes without CORS blocks, let's download via a canvas or send the URL as identification!
          const img = new Image();
          img.crossOrigin = "anonymous";
          
          await new Promise<void>((resolve, reject) => {
            img.onload = () => {
              const canvas = document.createElement("canvas");
              canvas.width = img.width;
              canvas.height = img.height;
              const ctx = canvas.getContext("2d");
              if (ctx) {
                ctx.drawImage(img, 0, 0);
                imageBase64 = canvas.toDataURL("image/jpeg");
                resolve();
              } else {
                reject(new Error("Canvas context is null"));
              }
            };
            img.onerror = () => reject(new Error("Image failed to load"));
            img.src = found.url;
          });
        }
      }

      const response = await fetch("/api/analyze-pet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageBase64, mimeType })
      });

      const data = await response.json();
      clearInterval(phraseInterval);

      if (data.success) {
        setResult(data);
      } else {
        setErrorStatus(data.error || "Analysis failed. Please try again.");
      }
    } catch (err: any) {
      clearInterval(phraseInterval);
      setErrorStatus("Could not reach the analysis server. Please check your network connection.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getActiveImage = () => {
    if (customImage) return customImage;
    if (selectedPreset) {
      return samplePetsForAi.find(p => p.id === selectedPreset)?.url || null;
    }
    return null;
  };

  return (
    <section id="playground" className="py-24 bg-cream relative overflow-hidden">
      
      {/* Decorative Floating asset */}
      <div className="absolute top-[10%] left-[-80px] w-48 h-48 bg-primary/10 rounded-full blur-[60px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1 bg-zinc-950 text-primary text-xs font-bold uppercase tracking-widest py-1.5 px-4 rounded-full mb-3.5 border border-zinc-800 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span>PLAYGROUND PREVIEW</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-zinc-900 tracking-tight mb-4">
            Try the iKalinga AI Pet Identifier
          </h2>
          <p className="text-sm sm:text-base text-zinc-650">
            One of iKalinga's key modules is our digital breed & age evaluation helper. Try it live! Pick one of our lovely stray presets from local Philippine markets, or drag and drop a snapshot of your own furbaby to test.
          </p>
        </div>

        {/* Master Interactive Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-6xl mx-auto">
          
          {/* Left Column: Image Pick & Actions */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 shadow-md border border-zinc-100 flex flex-col gap-6">
            
            <div>
              <h3 className="font-display font-bold text-sm uppercase tracking-wider text-zinc-500 mb-3 block">
                1. Select a Stray Preset
              </h3>
              <div className="grid grid-cols-4 gap-3">
                {samplePetsForAi.map((pet) => (
                  <button
                    key={pet.id}
                    onClick={() => selectPreset(pet.id)}
                    className={`group relative rounded-xl overflow-hidden aspect-square border-3 transition-all cursor-pointer ${
                      selectedPreset === pet.id 
                        ? 'border-primary ring-2 ring-primary/20 scale-102' 
                        : 'border-transparent hover:border-zinc-300'
                    }`}
                  >
                    <img src={pet.url} alt={pet.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" referrerPolicy="no-referrer" />
                    <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-1 text-center">
                      <span className="text-[9px] text-white font-semibold font-mono">{pet.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom file upload */}
            <div>
              <div className="flex items-center justify-between mb-3.5">
                <h3 className="font-display font-bold text-sm uppercase tracking-wider text-zinc-500 block">
                  OR Upload Furbaby Photo
                </h3>
                {(customImage) && (
                  <button 
                    onClick={() => { setCustomImage(null); selectPreset("sp1"); }} 
                    className="text-[10px] text-zinc-500 hover:text-primary font-mono font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" />
                    Reset to Presets
                  </button>
                )}
              </div>

              {/* Drag/Click File Drop Zone */}
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-2xl p-5 text-center cursor-pointer transition-all ${
                  dragOver 
                    ? 'border-primary bg-primary/10' 
                    : customImage 
                      ? 'border-mint/60 bg-mint/5' 
                      : 'border-zinc-200 hover:border-zinc-300'
                }`}
              >
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  accept="image/*" 
                  className="hidden" 
                />
                
                {customImage ? (
                  <div className="flex items-center justify-center gap-3">
                    <div className="w-12 h-12 rounded-lg overflow-hidden border border-zinc-200">
                      <img src={customImage} alt="Uploaded pet" className="w-full h-full object-cover" />
                    </div>
                    <div className="text-left">
                      <p className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                        <CheckCircle className="w-3.5 h-3.5 fill-emerald-500 text-white" />
                        Custom Snapshot Loaded!
                      </p>
                      <p className="text-[10px] text-zinc-500">Ready for evaluation</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center gap-2">
                    <div className="p-2 bg-zinc-150 rounded-xl text-zinc-500 bg-zinc-50">
                      <UploadCloud className="w-6 h-6 text-zinc-400" />
                    </div>
                    <p className="text-xs font-medium text-zinc-700">
                      <span className="text-primary font-bold">Click to lookup</span> or drag & drop image
                    </p>
                    <p className="text-[9px] text-zinc-400 font-mono">PNG, JPG up to 10MB</p>
                  </div>
                )}
              </div>
            </div>

            {/* Active Render Image Spot */}
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-zinc-100 border border-zinc-200 shadow-inner flex items-center justify-center">
              {getActiveImage() ? (
                <>
                  <img src={getActiveImage()!} alt="Active pet selection" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  <div className="absolute top-3 left-3 bg-black/50 backdrop-blur-md text-white text-[9px] px-2 py-1 rounded-md font-mono flex items-center gap-1.5">
                    <Eye className="w-3.5 h-3.5" />
                    <span>PREVIEW PANEL</span>
                  </div>
                </>
              ) : (
                <div className="text-center text-zinc-400 p-4">
                  <PawPrint className="w-10 h-10 mx-auto opacity-30 mb-2" />
                  <p className="text-xs">No image selected</p>
                </div>
              )}
            </div>

            {/* CTA Execution Button */}
            <button
              onClick={runAnalysis}
              disabled={isAnalyzing || !getActiveImage()}
              className="w-full bg-[#1D1D1F] hover:bg-zinc-800 disabled:bg-zinc-300 text-white font-bold py-4 px-6 rounded-2xl shadow-xl transition-all flex items-center justify-center gap-2.5 cursor-pointer hover:shadow-2xl hover:scale-101 duration-150"
            >
              <Sparkles className="w-5 h-5 text-primary animate-pulse" />
              <span>{isAnalyzing ? "Processing Companion AI..." : "Analyze Pet via iKalinga GPT"}</span>
            </button>

          </div>

          {/* Right Column: AI Response Board */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-zinc-200/50 min-h-[500px] flex flex-col justify-center relative">
            
            {/* Loading Cover */}
            {isAnalyzing && (
              <div className="absolute inset-0 bg-white/95 rounded-3xl z-10 flex flex-col items-center justify-center p-8 text-center animate-fadeIn">
                <div className="relative mb-6">
                  <div className="w-16 h-16 rounded-full border-4 border-zinc-200 border-t-primary animate-spin"></div>
                  <PawPrint className="w-7 h-7 text-primary absolute inset-0 m-auto animate-pulse" />
                </div>
                <h4 className="font-display font-black text-lg text-zinc-900 mb-2">Analyzing Stray Profile...</h4>
                <p className="text-xs text-zinc-500 font-mono max-w-xs animate-pulse leading-relaxed">
                  {loadingPhrases[loadingStep]}
                </p>
              </div>
            )}

            {/* Initial Blank State */}
            {!isAnalyzing && !result && !errorStatus && (
              <div className="text-center py-12 p-6 animate-fadeIn">
                <div className="p-4 bg-zinc-950 inline-flex rounded-full text-primary mb-5.5 shadow">
                  <Sparkles className="w-10 h-10" />
                </div>
                <h3 className="font-display font-extrabold text-xl text-zinc-900 mb-2">
                  AI Evaluation Output
                </h3>
                <p className="text-zinc-500 text-xs sm:text-sm max-w-sm mx-auto leading-relaxed">
                  Select a preset on the left or upload a file of your choice, then press the <strong className="text-zinc-950 bg-primary/20 px-1.5 py-0.5 rounded-md font-bold">Analyze Pet</strong> button. Our system will generate breed metadata, estimated age range, and helpful care guidelines.
                </p>

                {/* Simulated database stats */}
                <div className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-zinc-100 max-w-xs mx-auto">
                  <div className="text-left font-mono">
                    <span className="text-xs text-zinc-400 block font-sans">Model Core</span>
                    <span className="text-xs font-bold text-zinc-800">Gemini 3.5 Flash</span>
                  </div>
                  <div className="text-left font-mono">
                    <span className="text-xs text-zinc-400 block font-sans">Accuracy Target</span>
                    <span className="text-xs font-bold text-emerald-600">92% + Confidence</span>
                  </div>
                </div>
              </div>
            )}

            {/* Error state */}
            {errorStatus && (
              <div className="text-center py-10 min-h-[300px] flex flex-col justify-center animate-fadeIn p-6">
                <div className="w-12 h-12 bg-rose-50 rounded-full flex items-center justify-center text-rose-500 mx-auto mb-4">
                  <Info className="w-6 h-6" />
                </div>
                <h4 className="text-sm font-bold text-zinc-800 mb-2">Evaluation Interrupted</h4>
                <p className="text-xs text-rose-600 max-w-xs mx-auto mb-6">{errorStatus}</p>
                <button 
                  onClick={runAnalysis}
                  className="bg-zinc-900 hover:bg-zinc-855 text-white py-2 px-5 rounded-lg text-xs font-medium w-fit mx-auto cursor-pointer"
                >
                  Retry Analysis
                </button>
              </div>
            )}

            {/* Successful Analysis Board */}
            {result && !isAnalyzing && (
              <div className="animate-fadeIn">
                
                {/* Result header banner */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-zinc-150">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-xl text-primary shadow-md shadow-primary/10">
                      <PawPrint className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono font-extrabold uppercase bg-emerald-50 text-emerald-600 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                        {result.primaryClass || 'Aspin'} Class Detected
                      </span>
                      <h4 className="font-display font-extrabold text-xl text-zinc-900 mt-1">
                        {result.breed}
                      </h4>
                    </div>
                  </div>

                  {/* Confidence Chart */}
                  <div className="flex items-center gap-2 bg-zinc-50 border border-zinc-200/60 rounded-2xl p-2.5">
                    <div className="text-right">
                      <span className="text-[9px] text-zinc-400 block font-mono">CONFIDENCE</span>
                      <span className="text-sm font-bold text-emerald-600 font-mono">{result.confidence}%</span>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center">
                      <BarChart2 className="w-5 h-5 text-emerald-600" />
                    </div>
                  </div>
                </div>

                {/* Primary Data Grid */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {/* Age Block */}
                  <div className="p-3.5 bg-zinc-50 rounded-2xl border border-zinc-200/40">
                    <span className="text-[9px] text-zinc-400 font-mono uppercase block mb-1">Estimated Age</span>
                    <p className="text-xs font-bold text-zinc-800">{result.ageEstimate}</p>
                  </div>
                  {/* Temperament list */}
                  <div className="p-3.5 bg-zinc-50 rounded-2xl border border-zinc-200/40">
                    <span className="text-[9px] text-zinc-400 font-mono uppercase block mb-1">Probable Traits</span>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {result.temperament?.map((trait, index) => (
                        <span key={index} className="text-[9px] bg-primary/20 text-zinc-950 font-bold px-2.5 py-0.5 rounded-md">
                          {trait}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Care Guidelines segment */}
                <div className="mb-6 bg-primary/5 border border-primary/20 rounded-2xl p-4.5">
                  <div className="flex items-center gap-2 mb-2 text-primary">
                    <Heart className="w-4 h-4 fill-primary text-primary" />
                    <span className="text-xs font-bold font-mono uppercase tracking-wider text-zinc-800">Advised Community Care Manual</span>
                  </div>
                  <p className="text-xs text-zinc-700 leading-relaxed font-sans">
                    {result.careInstructions}
                  </p>
                </div>

                {/* Local Fun Fact segment */}
                <div className="bg-sky-50/30 border border-sky-100 rounded-2xl p-4.5">
                  <div className="flex items-center gap-2 mb-2 text-sky-600">
                    <Info className="w-4 h-4" />
                    <span className="text-xs font-bold font-mono uppercase tracking-wider">iKalinga Heritage Log</span>
                  </div>
                  <p className="text-xs text-zinc-600 leading-relaxed">
                    {result.funFact}
                  </p>
                </div>

                {/* Bottom Source verification */}
                <div className="flex justify-between items-center mt-6 pt-4 border-t border-zinc-150 text-[10px] text-zinc-450 font-mono">
                  <span>Engine: {result.source || "Gemini AI Core"}</span>
                  <span className="text-zinc-500">Subject to visual verification by a certified vet</span>
                </div>

              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
