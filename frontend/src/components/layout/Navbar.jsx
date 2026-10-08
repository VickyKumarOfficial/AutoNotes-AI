import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Navbar({ onNavigate }) {
  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-slate-950/80 border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo - Natural & Professional */}
        <div 
          onClick={() => onNavigate('hero')}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="w-8 h-8 rounded-lg bg-zinc-100 text-zinc-950 flex items-center justify-center font-bold text-sm tracking-tight shadow-sm">
            AN
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-base font-semibold tracking-tight text-white group-hover:text-slate-300 transition-colors">
              AutoNotes
            </span>
            <span className="text-xs font-normal text-slate-400">AI</span>
          </div>
        </div>

        {/* Navigation Links - Neutral & Clear */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-300">
          <button 
            onClick={() => onNavigate('studio')} 
            className="hover:text-white transition-colors"
          >
            Studio
          </button>
          <button 
            onClick={() => onNavigate('features')} 
            className="hover:text-white transition-colors"
          >
            Features
          </button>
          <button 
            onClick={() => onNavigate('how-it-works')} 
            className="hover:text-white transition-colors"
          >
            How It Works
          </button>
          <button 
            onClick={() => onNavigate('architecture')} 
            className="hover:text-white transition-colors"
          >
            Pipeline
          </button>
          <button 
            onClick={() => onNavigate('modes')} 
            className="hover:text-white transition-colors"
          >
            Modes
          </button>
          <button 
            onClick={() => onNavigate('comparison')} 
            className="hover:text-white transition-colors"
          >
            Comparison
          </button>
          <button 
            onClick={() => onNavigate('pricing')} 
            className="hover:text-white transition-colors"
          >
            Pricing
          </button>
        </nav>

        {/* Action Button - High contrast, professional */}
        <div className="flex items-center gap-3">
          <Button 
            onClick={() => onNavigate('studio')}
            className="bg-white text-zinc-950 hover:bg-zinc-200 text-xs sm:text-sm font-medium px-4 py-2 rounded-lg flex items-center gap-1.5 transition-colors"
          >
            <span>Open Studio</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}
