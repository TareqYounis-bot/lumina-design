import React from 'react';
import { ArrowRightIcon, PlayIcon } from './Icons';
import FeatureDemo from './FeatureDemo';

const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          
          {/* Badge */}
          <div className="mx-auto mb-8 flex w-fit animate-slide-up items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 pr-4 transition-colors hover:bg-white hover:shadow-sm">
            <span className="flex h-2 w-2">
              <span className="absolute inline-flex h-2 w-2 animate-ping rounded-full bg-sky-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-500"></span>
            </span>
            <span className="text-xs font-medium text-slate-600">Lumina 2.0 is now live</span>
          </div>

          {/* Headline */}
          <h1 className="animate-slide-up text-5xl font-bold tracking-tight text-slate-900 sm:text-7xl [animation-delay:100ms]">
            Your vision. <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-slate-800 to-slate-500 bg-clip-text text-transparent">Designed instantly.</span>
          </h1>

          {/* Subheadline */}
          <p className="mx-auto mt-6 max-w-2xl animate-slide-up text-lg text-slate-600 sm:text-xl [animation-delay:200ms]">
            The AI-powered design companion that turns simple text into production-ready websites in seconds.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex animate-slide-up flex-col items-center justify-center gap-4 sm:flex-row [animation-delay:300ms]">
            <button className="group flex items-center justify-center gap-2 rounded-full bg-slate-900 px-8 py-3.5 text-base font-semibold text-white shadow-xl shadow-slate-900/10 transition-all hover:bg-slate-800 hover:ring-4 hover:ring-slate-100 active:scale-95">
              Start Creating
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
            <button className="flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-base font-semibold text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900">
              <PlayIcon className="h-3 w-3 fill-current" />
              Watch the Film
            </button>
          </div>
          
          {/* Value Prop */}
          <p className="mt-8 animate-slide-up text-sm font-medium text-slate-400 [animation-delay:400ms]">
            Zero coding required, infinite creative potential.
          </p>

        </div>

        {/* Interactive Demo Component */}
        <div className="animate-slide-up [animation-delay:500ms]">
          <FeatureDemo />
        </div>

      </div>

      {/* Background Gradients */}
      <div className="absolute left-1/2 top-0 -z-10 h-[1000px] w-[1000px] -translate-x-1/2 rounded-full bg-gradient-to-b from-slate-100/50 to-transparent blur-3xl"></div>
    </section>
  );
};

export default Hero;