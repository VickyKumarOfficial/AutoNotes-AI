import React from 'react';
import { Check, X } from 'lucide-react';
import { COMPARISON_DATA } from '@/data/mockNotesData';

export default function ComparisonSection() {
  return (
    <section id="comparison" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-zinc-800/80">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 text-xs font-medium uppercase tracking-wider mb-4">
          Direct Comparison
        </div>
        <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight">
          We Don't Just Transcribe. We Understand.
        </h2>
        <p className="mt-3 text-base text-zinc-400">
          Comparing raw verbatim transcription with AutoNotes AI's structured knowledge generation.
        </p>
      </div>

      <div className="rounded-xl border border-zinc-800 overflow-hidden bg-zinc-900/40">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-950/80 text-xs uppercase font-semibold text-zinc-400">
                <th className="py-3.5 px-6">Capability</th>
                <th className="py-3.5 px-6 text-zinc-400">Traditional Transcription</th>
                <th className="py-3.5 px-6 text-zinc-100 bg-zinc-900/90 border-l border-zinc-800 font-semibold">
                  AutoNotes AI
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60 text-xs sm:text-sm">
              {COMPARISON_DATA.map((row, idx) => (
                <tr key={idx} className="hover:bg-zinc-900/40 transition-colors">
                  <td className="py-4 px-6 font-medium text-white">
                    {row.feature}
                  </td>
                  <td className="py-4 px-6 text-zinc-400">
                    <div className="flex items-center gap-2">
                      <X className="w-4 h-4 text-zinc-500 flex-shrink-0" />
                      <span>{row.traditional}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-zinc-200 bg-zinc-900/40 border-l border-zinc-800">
                    <div className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <span>{row.autonotes}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
