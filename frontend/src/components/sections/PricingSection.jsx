import React from 'react';
import { Check } from 'lucide-react';
import { PRICING_PLANS } from '@/data/mockNotesData';
import { Button } from '@/components/ui/button';

export default function PricingSection() {
  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-zinc-800/80">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 text-xs font-medium uppercase tracking-wider mb-4">
          Plans & Pricing
        </div>
        <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight">
          Transparent Pricing for Every Team
        </h2>
        <p className="mt-3 text-base text-zinc-400">
          From individual students to campus and enterprise deployments.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {PRICING_PLANS.map((plan, idx) => (
          <div
            key={idx}
            className={`p-6 rounded-xl flex flex-col justify-between transition-colors relative ${
              plan.popular
                ? 'bg-zinc-900 border-2 border-zinc-500 shadow-md'
                : 'bg-zinc-900/40 border border-zinc-800 hover:border-zinc-700'
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-zinc-200 text-zinc-900 text-[10px] font-semibold uppercase tracking-wider">
                Popular
              </div>
            )}

            <div>
              <h3 className="text-lg font-semibold text-white mb-1.5">{plan.name}</h3>
              <p className="text-xs text-zinc-400 leading-relaxed min-h-[32px] mb-4">
                {plan.desc}
              </p>

              <div className="flex items-baseline gap-1 mb-5">
                <span className="text-3xl font-bold text-white">{plan.price}</span>
                <span className="text-xs text-zinc-500">/{plan.period}</span>
              </div>

              <div className="space-y-2.5 pt-4 border-t border-zinc-800 mb-6">
                {plan.features.map((feat, fIdx) => (
                  <div key={fIdx} className="flex items-start gap-2.5 text-xs text-zinc-300">
                    <Check className="w-3.5 h-3.5 text-zinc-400 flex-shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <Button
              className={`w-full text-xs font-medium py-2 rounded-lg transition-colors ${
                plan.popular
                  ? 'bg-white text-zinc-950 hover:bg-zinc-200'
                  : 'bg-zinc-800 text-zinc-200 hover:bg-zinc-700 hover:text-white'
              }`}
            >
              {plan.cta}
            </Button>
          </div>
        ))}
      </div>
    </section>
  );
}
