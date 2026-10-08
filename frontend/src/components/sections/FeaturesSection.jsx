import React from 'react';
import { 
  Mic, Brain, Sparkles, FileCheck, Search, GraduationCap 
} from 'lucide-react';
import { CORE_FEATURES } from '@/data/mockNotesData';

const ICONS = {
  Mic,
  Brain,
  Sparkles,
  FileCheck,
  Search,
  GraduationCap
};

export default function FeaturesSection() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-zinc-800/80">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 text-xs font-medium uppercase tracking-wider mb-4">
          Core Capabilities
        </div>
        <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight">
          More Than a Transcript
        </h2>
        <p className="mt-3 text-base text-zinc-400 leading-relaxed">
          A transcript tells you what was said. AutoNotes AI helps you understand what mattered.
        </p>
      </div>

      {/* Feature Cards Grid - Clean, Natural, Professional */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {CORE_FEATURES.map((feat, idx) => {
          const IconComp = ICONS[feat.icon] || Sparkles;

          return (
            <div
              key={idx}
              className="p-6 rounded-xl bg-zinc-900/40 border border-zinc-800 hover:border-zinc-700 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-zinc-800 text-zinc-200 flex items-center justify-center">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] uppercase font-medium tracking-wider px-2 py-0.5 rounded bg-zinc-800 text-zinc-400">
                    {feat.badge}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-white mb-2">
                  {feat.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed mb-4">
                  {feat.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-zinc-800/80 text-xs text-zinc-500">
                {feat.detail}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
