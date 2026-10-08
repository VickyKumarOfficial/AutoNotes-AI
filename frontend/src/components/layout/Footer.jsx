import React from 'react';
import { ArrowUp } from 'lucide-react';

export default function Footer({ onNavigate }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-zinc-800 bg-zinc-950 text-zinc-400 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
        {/* Brand Col */}
        <div className="md:col-span-2 space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-zinc-100 text-zinc-950 font-bold text-xs flex items-center justify-center">
              AN
            </div>
            <span className="text-base font-semibold text-white tracking-tight">
              AutoNotes AI
            </span>
          </div>

          <p className="text-xs sm:text-sm text-zinc-400 max-w-sm leading-relaxed">
            AutoNotes AI transforms lectures, meetings, and discussions into structured, 
            searchable notes using speech recognition and deep learning.
          </p>

          <p className="text-xs text-zinc-500 italic">
            "A world where no important idea is lost because someone was too busy writing it down."
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-200 mb-3">Product</h4>
          <ul className="space-y-2 text-xs">
            <li>
              <button onClick={() => onNavigate('studio')} className="hover:text-white transition-colors">
                Studio
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('features')} className="hover:text-white transition-colors">
                Features
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('architecture')} className="hover:text-white transition-colors">
                Pipeline Architecture
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('modes')} className="hover:text-white transition-colors">
                Modes
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('pricing')} className="hover:text-white transition-colors">
                Pricing
              </button>
            </li>
          </ul>
        </div>

        {/* Technical Specs */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-200 mb-3">Specs</h4>
          <ul className="space-y-2 text-xs text-zinc-400">
            <li>Whisper Speech Recognition</li>
            <li>Tensor Core GPU Acceleration</li>
            <li>Semantic Vector Search</li>
            <li>Client-Side AES-256 Encryption</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-6 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
        <div>
          &copy; {new Date().getFullYear()} AutoNotes AI. All rights reserved.
        </div>

        <button
          onClick={scrollToTop}
          className="flex items-center gap-1 hover:text-white transition-colors"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  );
}
