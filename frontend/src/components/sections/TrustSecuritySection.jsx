import React from 'react';
import { ShieldCheck, Lock, Eye, CheckCircle2 } from 'lucide-react';

export default function TrustSecuritySection() {
  return (
    <section id="trust" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-zinc-800/80">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 text-xs font-medium uppercase tracking-wider mb-4">
          <ShieldCheck className="w-3.5 h-3.5" />
          Trust & Privacy
        </div>
        <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight">
          Useful Intelligence Without Sacrificing Trust
        </h2>
        <p className="mt-3 text-base text-zinc-400">
          AI-generated notes should never replace source truth. AutoNotes AI preserves verifiable fidelity and data privacy.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="p-6 rounded-xl bg-zinc-900/40 border border-zinc-800 space-y-3">
          <div className="w-10 h-10 rounded-lg bg-zinc-800 text-zinc-300 flex items-center justify-center">
            <Eye className="w-5 h-5" />
          </div>
          <h3 className="text-base font-semibold text-white">Full Source Verifiability</h3>
          <p className="text-sm text-zinc-400 leading-relaxed">
            The original speech transcript is 100% preserved. Generated bullet points link back to source audio timestamps for instant verification.
          </p>
        </div>

        <div className="p-6 rounded-xl bg-zinc-900/40 border border-zinc-800 space-y-3">
          <div className="w-10 h-10 rounded-lg bg-zinc-800 text-zinc-300 flex items-center justify-center">
            <Lock className="w-5 h-5" />
          </div>
          <h3 className="text-base font-semibold text-white">Data Privacy Standards</h3>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Audio streams and generated documents are encrypted in transit with TLS 1.3 and at rest with AES-256. Cloud compute nodes do not store unencrypted audio.
          </p>
        </div>

        <div className="p-6 rounded-xl bg-zinc-900/40 border border-zinc-800 space-y-3">
          <div className="w-10 h-10 rounded-lg bg-zinc-800 text-zinc-300 flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <h3 className="text-base font-semibold text-white">Grounded Summarization</h3>
          <p className="text-sm text-zinc-400 leading-relaxed">
            The extraction pipeline enforces strict grounding against acoustic phonemes, suppressing unsupported statements and flagging ambiguous dialogue.
          </p>
        </div>
      </div>
    </section>
  );
}
