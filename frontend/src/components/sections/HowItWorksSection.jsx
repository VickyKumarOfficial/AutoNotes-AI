import React from 'react';
import { UploadCloud, Cpu, LayoutList, BookOpen } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '@/data/mockNotesData';

const ICONS = {
  UploadCloud,
  Cpu,
  LayoutList,
  BookOpen
};

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-zinc-800/80">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 text-xs font-medium uppercase tracking-wider mb-4">
          Four-Step Flow
        </div>
        <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight">
          From Voice to Knowledge in Minutes
        </h2>
        <p className="mt-3 text-base text-zinc-400">
          The complex processing stays behind the interface. You focus on the conversation.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {HOW_IT_WORKS_STEPS.map((step, idx) => {
          const IconComp = ICONS[step.icon] || Cpu;

          return (
            <div
              key={idx}
              className="p-6 rounded-xl bg-zinc-900/40 border border-zinc-800 flex flex-col justify-between hover:border-zinc-700 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-bold text-zinc-600 font-mono">
                    {step.step}
                  </span>
                  <div className="w-9 h-9 rounded-lg bg-zinc-800 text-zinc-300 flex items-center justify-center">
                    <IconComp className="w-4 h-4" />
                  </div>
                </div>

                <div className="text-xs uppercase font-medium text-zinc-400 tracking-wider mb-1">
                  {step.subtitle}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-zinc-800 text-xs font-mono text-zinc-500">
                {step.tech}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
