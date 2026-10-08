import React from 'react';
import { Cpu, Activity, Terminal } from 'lucide-react';

export default function ArchitecturePipelineSection() {
  return (
    <section id="architecture" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-zinc-800/80">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 text-xs font-medium uppercase tracking-wider mb-4">
          <Cpu className="w-3.5 h-3.5" />
          Technical Architecture
        </div>
        <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight">
          Accelerated Neural Architecture
        </h2>
        <p className="mt-3 text-base text-zinc-400">
          Transforming speech and language model workloads using parallel GPU processing and Transformer attention.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Pipeline Stages */}
        <div className="lg:col-span-2 p-6 rounded-xl bg-zinc-900/40 border border-zinc-800">
          <div className="flex items-center justify-between pb-4 border-b border-zinc-800 mb-6">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <Activity className="w-4 h-4 text-zinc-400" />
              Processing Pipeline Flow
            </h3>
            <span className="text-xs font-mono text-zinc-400 bg-zinc-800 px-2 py-0.5 rounded">
              Pipelined Execution
            </span>
          </div>

          <div className="space-y-2.5 font-mono text-xs">
            <div className="p-3 rounded-lg bg-zinc-950/70 border border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-zinc-500 font-bold">01</span>
                <span className="text-zinc-200">Audio Ingestion & Resampling</span>
              </div>
              <span className="text-zinc-500 text-[11px]">16kHz Mono / VAD</span>
            </div>

            <div className="p-3 rounded-lg bg-zinc-950/70 border border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-zinc-500 font-bold">02</span>
                <span className="font-medium text-zinc-200">Speech Recognition Inference</span>
              </div>
              <span className="text-zinc-400 text-[11px]">Whisper Model</span>
            </div>

            <div className="p-3 rounded-lg bg-zinc-950/70 border border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-zinc-500 font-bold">03</span>
                <span className="text-zinc-200">Text Segmentation & Diarization</span>
              </div>
              <span className="text-zinc-500 text-[11px]">Speaker Separation</span>
            </div>

            <div className="p-3 rounded-lg bg-zinc-950/70 border border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-zinc-500 font-bold">04</span>
                <span className="font-medium text-zinc-200">Contextual NLP & Attention</span>
              </div>
              <span className="text-zinc-400 text-[11px]">Transformer Attention</span>
            </div>

            <div className="p-3 rounded-lg bg-zinc-950/70 border border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-zinc-500 font-bold">05</span>
                <span className="text-zinc-200">Knowledge Extraction & Synthesis</span>
              </div>
              <span className="text-zinc-500 text-[11px]">Definitions & Actions</span>
            </div>

            <div className="p-3 rounded-lg bg-zinc-950/70 border border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-zinc-500 font-bold">06</span>
                <span className="font-medium text-zinc-200">Structured Notes Output</span>
              </div>
              <span className="text-zinc-400 text-[11px]">Revision Material</span>
            </div>
          </div>
        </div>

        {/* Right Column: Technical Details */}
        <div className="p-6 rounded-xl bg-zinc-900/40 border border-zinc-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="p-1.5 rounded bg-zinc-800 text-zinc-300">
                <Terminal className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-semibold text-white">Parallel Computation</h3>
            </div>
            
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-6">
              Neural network inference requires substantial tensor operations. Parallel GPU execution enables processing long audio sessions with low latency.
            </p>

            <div className="space-y-2.5 text-xs">
              <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800">
                <div className="font-medium text-zinc-200">Streaming & Batch Inference</div>
                <div className="text-zinc-500 text-[11px] mt-0.5">Optimizes memory utilization across concurrent audio streams.</div>
              </div>

              <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800">
                <div className="font-medium text-zinc-200">Precision Optimization</div>
                <div className="text-zinc-500 text-[11px] mt-0.5">Reduces compute memory footprint while maintaining transcription accuracy.</div>
              </div>

              <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800">
                <div className="font-medium text-zinc-200">Isolated Compute</div>
                <div className="text-slate-500 text-[11px] mt-0.5">Temporary memory allocations are freed immediately following synthesis.</div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-500 font-mono">
            <span>Hardware: Tensor Core GPU</span>
            <span>Optimized Pipeline</span>
          </div>
        </div>
      </div>
    </section>
  );
}
