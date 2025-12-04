import React, { useState, useCallback } from 'react';
import { SparklesIcon } from './Icons';
import { generateWebsitePlan } from '../services/gemini';
import { WebsitePlan } from '../types';

const FeatureDemo: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [plan, setPlan] = useState<WebsitePlan | null>(null);

  const handleGenerate = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsLoading(true);
    setPlan(null); // Reset previous plan

    try {
      const result = await generateWebsitePlan(prompt);
      setPlan(result);
    } catch (err) {
      console.error("Failed to generate", err);
    } finally {
      setIsLoading(false);
    }
  }, [prompt]);

  return (
    <div className="relative mx-auto mt-16 max-w-4xl rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-200/50 overflow-hidden">
      {/* Browser Chrome */}
      <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-4 py-3">
        <div className="flex gap-1.5">
          <div className="h-3 w-3 rounded-full bg-red-400/80"></div>
          <div className="h-3 w-3 rounded-full bg-amber-400/80"></div>
          <div className="h-3 w-3 rounded-full bg-emerald-400/80"></div>
        </div>
        <div className="mx-auto flex w-full max-w-sm items-center justify-center rounded-md bg-white px-3 py-1 text-xs text-slate-400 shadow-sm">
          lumina.design/demo
        </div>
      </div>

      {/* Content Area */}
      <div className="relative min-h-[400px] bg-white p-8 md:p-12">
        {!plan && (
          <div className="flex h-full flex-col items-center justify-center space-y-8 py-10">
            <div className="text-center">
              <h3 className="text-xl font-semibold text-slate-900">What are you building today?</h3>
              <p className="mt-2 text-slate-500">Describe your dream website and watch it appear.</p>
            </div>
            
            <form onSubmit={handleGenerate} className="relative w-full max-w-lg">
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., A minimalist portfolio for a landscape photographer..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-4 pl-5 pr-14 text-base shadow-sm transition-all placeholder:text-slate-400 focus:border-slate-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-slate-100"
                disabled={isLoading}
              />
              <button 
                type="submit"
                disabled={isLoading || !prompt.trim()}
                className="absolute right-2 top-2 flex h-10 w-10 items-center justify-center rounded-lg bg-black text-white transition-all hover:bg-slate-800 disabled:opacity-50"
              >
                {isLoading ? (
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"></div>
                ) : (
                  <SparklesIcon className="h-5 w-5" />
                )}
              </button>
            </form>

            <div className="flex flex-wrap justify-center gap-3">
              <button onClick={() => setPrompt("A coffee shop with a dark aesthetic")} className="rounded-full border border-slate-100 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50">☕ Coffee Shop</button>
              <button onClick={() => setPrompt("SaaS landing page for an email tool")} className="rounded-full border border-slate-100 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50">🚀 SaaS Startup</button>
              <button onClick={() => setPrompt("Personal blog for a travel writer")} className="rounded-full border border-slate-100 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50">✈️ Travel Blog</button>
            </div>
          </div>
        )}

        {plan && (
           <div className="animate-fade-in space-y-8">
             <div className="flex items-center justify-between border-b border-slate-100 pb-6">
               <div>
                  <h2 className="text-3xl font-bold tracking-tight text-slate-900">{plan.name}</h2>
                  <p className="text-lg text-slate-500">{plan.tagline}</p>
               </div>
               <button onClick={() => setPlan(null)} className="text-sm font-medium text-slate-400 hover:text-slate-600">New Design</button>
             </div>

             <div className="grid gap-6 md:grid-cols-3">
                {plan.sections.map((section, idx) => (
                  <div key={idx} className="group relative overflow-hidden rounded-xl border border-slate-100 bg-slate-50 p-6 transition-all hover:shadow-md">
                    <div className="mb-4 flex items-center justify-between">
                       <span className="rounded-full bg-white px-2 py-1 text-[10px] uppercase font-bold tracking-wider text-slate-400 shadow-sm border border-slate-100">{section.layoutType}</span>
                       <div className="flex -space-x-1">
                          {section.suggestedColors.slice(0, 3).map((color, i) => (
                            <div key={i} className="h-4 w-4 rounded-full border border-white" style={{ backgroundColor: color }}></div>
                          ))}
                       </div>
                    </div>
                    <h4 className="mb-2 font-semibold text-slate-800">{section.title}</h4>
                    <p className="text-sm text-slate-500 leading-relaxed">{section.description}</p>
                  </div>
                ))}
             </div>
             
             <div className="mt-8 flex justify-center">
                <button className="rounded-full bg-black px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/10 transition-transform hover:scale-105 active:scale-95">
                  Export to Code
                </button>
             </div>
           </div>
        )}
      </div>

      {/* Decorative gradient blur behind */}
      <div className="pointer-events-none absolute -inset-0.5 -z-10 rounded-2xl bg-gradient-to-r from-purple-500/10 via-blue-500/10 to-emerald-500/10 blur-xl"></div>
    </div>
  );
};

export default FeatureDemo;