import React from 'react';
import { CommandIcon } from './Icons';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center py-4">
      <div className="mx-4 flex w-full max-w-5xl items-center justify-between rounded-full border border-white/20 bg-white/70 px-6 py-3 backdrop-blur-xl shadow-sm transition-all hover:border-black/5 hover:bg-white/80">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-black text-white">
            <CommandIcon className="h-4 w-4" />
          </div>
          <span className="font-semibold tracking-tight">Lumina</span>
        </div>
        
        <div className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
          <a href="#" className="transition-colors hover:text-black">Product</a>
          <a href="#" className="transition-colors hover:text-black">Solutions</a>
          <a href="#" className="transition-colors hover:text-black">Pricing</a>
          <a href="#" className="transition-colors hover:text-black">Enterprise</a>
        </div>

        <div className="flex items-center gap-4">
          <a href="#" className="hidden text-sm font-medium text-muted-foreground transition-colors hover:text-black sm:block">Log in</a>
          <button className="rounded-full bg-black px-4 py-2 text-sm font-medium text-white transition-transform hover:scale-105 active:scale-95">
            Get Started
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;