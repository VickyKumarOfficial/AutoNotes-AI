import React from 'react';
import { ChevronRight, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function HeroSection({ onExploreStudio, onLearnMore }) {
  return (
    <section
      id="hero"
      className="relative mx-auto w-full pt-32 pb-24 px-6 text-center md:px-8 
      min-h-[80vh] overflow-hidden 
      bg-[linear-gradient(to_bottom,#09090b,#0c0a09_50%,#18181b_100%)] 
      rounded-b-2xl border-b border-zinc-800/60"
    >
      {/* Subtle Grid Background */}
      <div
        className="absolute -z-10 inset-0 opacity-40 h-[600px] w-full 
        bg-[linear-gradient(to_right,#27272a_1px,transparent_1px),linear-gradient(to_bottom,#27272a_1px,transparent_1px)] 
        bg-[size:5rem_5rem] 
        [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]"
      />

      {/* Natural Subtle Radial Accent */}
      <div
        className="absolute left-1/2 top-[calc(100%-120px)] lg:top-[calc(100%-180px)] 
        h-[400px] w-[700px] md:h-[500px] md:w-[1100px] lg:h-[650px] lg:w-[130%] 
        -translate-x-1/2 rounded-[100%] border border-zinc-800 
        bg-[radial-gradient(closest-side,#18181b_80%,#09090b)] 
        animate-fade-up -z-10"
      />

      {/* Eyebrow Pill */}
      <div className="flex justify-center mb-6">
        <a 
          href="#studio" 
          onClick={(e) => { e.preventDefault(); onExploreStudio(); }}
          className="group"
        >
          <span
            className="text-xs sm:text-sm text-zinc-300 font-sans mx-auto px-4 py-1.5 
            bg-zinc-900/80 border border-zinc-800 
            rounded-full w-fit tracking-tight uppercase flex items-center justify-center 
            hover:border-zinc-700 hover:text-white transition-all duration-300"
          >
            Listen. Understand. Learn. Automatically.
            <ChevronRight className="inline w-3.5 h-3.5 ml-2 transition-transform duration-300 group-hover:translate-x-1 text-zinc-400" />
          </span>
        </a>
      </div>

      {/* Title */}
      <h1
        className="animate-fade-in -translate-y-4 text-balance 
        bg-gradient-to-br from-white from-40% to-zinc-400 
        bg-clip-text py-4 text-4xl font-semibold leading-tight tracking-tight 
        text-transparent sm:text-6xl md:text-7xl lg:text-7xl max-w-5xl mx-auto"
      >
        Turn Every Conversation Into Knowledge
      </h1>

      {/* Subtitle */}
      <p
        className="animate-fade-in mb-10 -translate-y-4 text-balance 
        text-base sm:text-lg tracking-normal text-zinc-400 
        max-w-2xl mx-auto leading-relaxed"
      >
        AutoNotes AI listens, understands, summarizes, and organizes your 
        lectures, meetings, and discussions into structured notes — automatically.
      </p>

      {/* Call to Actions - High Contrast, Natural */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 max-w-md mx-auto">
        <Button
          onClick={onExploreStudio}
          className="w-full sm:w-auto h-11 px-6 bg-white hover:bg-zinc-200 text-zinc-950 font-medium text-sm rounded-lg flex items-center justify-center gap-2 transition-colors"
        >
          <span>Start Creating Notes</span>
          <ArrowRight className="w-4 h-4" />
        </Button>

        <Button
          onClick={onLearnMore}
          variant="outline"
          className="w-full sm:w-auto h-11 px-6 border-zinc-800 bg-zinc-900/60 hover:bg-zinc-800 text-zinc-300 hover:text-white font-medium text-sm rounded-lg transition-colors"
        >
          <span>See How It Works</span>
        </Button>
      </div>

      {/* Subtle Bottom Fade */}
      <div
        className="animate-fade-up relative mt-24 opacity-0 [perspective:2000px] 
        after:absolute after:inset-0 after:z-50 
        after:[background:linear-gradient(to_top,hsl(var(--background))_10%,transparent)]"
      />
    </section>
  );
}
