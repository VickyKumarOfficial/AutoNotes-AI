import React, { useState } from 'react';
import { GraduationCap, Briefcase, FlaskConical, MicVocal, Check } from 'lucide-react';
import { PRODUCT_MODES } from '@/data/mockNotesData';

const ICONS = {
  GraduationCap,
  Briefcase,
  FlaskConical,
  MicVocal
};

export default function ModesSection() {
  const [activeModeTab, setActiveModeTab] = useState('lecture');

  const selectedMode = PRODUCT_MODES.find(m => m.id === activeModeTab) || PRODUCT_MODES[0];
  const IconComp = ICONS[selectedMode.icon] || GraduationCap;

  return (
    <section id="modes" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-zinc-800/80">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 text-xs font-medium uppercase tracking-wider mb-4">
          Tailored Note Structures
        </div>
        <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight">
          Specialized Modes for Every Context
        </h2>
        <p className="mt-3 text-base text-zinc-400">
          A classroom lecture demands different synthesis than an executive meeting. AutoNotes AI adapts note structures to your specific context.
        </p>
      </div>

      {/* Mode Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {PRODUCT_MODES.map(mode => {
          const TabIcon = ICONS[mode.icon] || GraduationCap;
          return (
            <button
              key={mode.id}
              onClick={() => setActiveModeTab(mode.id)}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors flex items-center gap-2 border ${
                activeModeTab === mode.id
                  ? 'bg-zinc-100 border-zinc-100 text-zinc-950 font-semibold'
                  : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-800'
              }`}
            >
              <TabIcon className="w-4 h-4" />
              <span>{mode.name}</span>
            </button>
          );
        })}
      </div>

      {/* Mode Details Card */}
      <div className="p-7 sm:p-8 rounded-xl bg-zinc-900/40 border border-zinc-800 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div>
          <div className="inline-block px-2.5 py-0.5 rounded bg-zinc-800 text-zinc-300 text-xs font-medium uppercase tracking-wider mb-4">
            {selectedMode.badge}
          </div>
          <h3 className="text-xl sm:text-2xl font-semibold text-white mb-2 flex items-center gap-2.5">
            <IconComp className="w-6 h-6 text-zinc-300" />
            <span>{selectedMode.name}</span>
          </h3>
          <p className="text-xs uppercase font-medium text-zinc-500 tracking-wider mb-2">
            Target Audience: {selectedMode.target}
          </p>
          <p className="text-sm text-zinc-400 leading-relaxed mb-4">
            {selectedMode.desc}
          </p>
        </div>

        <div className="p-5 rounded-lg bg-zinc-950/70 border border-zinc-800 space-y-2.5">
          <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
            Extracted Structures:
          </div>
          {selectedMode.sampleItems.map((item, idx) => (
            <div key={idx} className="p-2.5 rounded bg-zinc-900/60 border border-zinc-800/80 flex items-center gap-2.5 text-xs sm:text-sm text-zinc-300">
              <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
