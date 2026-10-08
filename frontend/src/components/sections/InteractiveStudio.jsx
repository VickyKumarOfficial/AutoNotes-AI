import React, { useState } from 'react';
import { 
  Play, Pause, RefreshCw, FileText, CheckCircle2, 
  HelpCircle, ListTodo, Copy, Download, Volume2, 
  Bookmark, Check
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { Button } from '@/components/ui/button';
import { SAMPLE_RECORDINGS } from '@/data/mockNotesData';

export default function InteractiveStudio() {
  const { 
    selectedSampleId, 
    setSelectedSampleId, 
    activeNote, 
    activeMode, 
    setActiveMode, 
    isProcessing, 
    currentPipelineStep, 
    pipelineStages, 
    runGenerationPipeline,
    activeNoteTab,
    setActiveNoteTab 
  } = useApp();

  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [selectedQuizAnswers, setSelectedQuizAnswers] = useState({});
  const [copiedNotification, setCopiedNotification] = useState(false);
  const [checkedActions, setCheckedActions] = useState({});

  const handleCopyNote = () => {
    const textToCopy = `# ${activeNote.title}\n\n## Summary\n${activeNote.summary}\n\n## Key Takeaways\n${activeNote.keyTakeaways.map(t => `- ${t}`).join('\n')}`;
    navigator.clipboard?.writeText(textToCopy);
    setCopiedNotification(true);
    setTimeout(() => setCopiedNotification(false), 2000);
  };

  const handleQuizSelect = (qIdx, optIdx) => {
    setSelectedQuizAnswers(prev => ({ ...prev, [qIdx]: optIdx }));
  };

  const toggleAction = (idx) => {
    setCheckedActions(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <section id="studio" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Studio Header - Natural & Professional */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 text-xs font-medium uppercase tracking-wider mb-3">
          Interactive Note Studio
        </div>
        <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight">
          Experience AutoNotes in Action
        </h2>
        <p className="mt-2 text-sm sm:text-base text-zinc-400 max-w-xl mx-auto">
          Select a sample session, run the automated note generation pipeline, and review structured outputs.
        </p>
      </div>

      {/* Main Studio Frame - Clean Neutral Slate/Zinc */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 shadow-lg overflow-hidden">
        
        {/* Studio Toolbar: Sample Picker & Mode Toggle */}
        <div className="p-4 sm:p-5 border-b border-zinc-800 bg-zinc-950/80 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <span className="text-xs uppercase font-medium text-zinc-400 tracking-wider">Session:</span>
            <div className="flex flex-wrap gap-2">
              {SAMPLE_RECORDINGS.map(sample => (
                <button
                  key={sample.id}
                  onClick={() => setSelectedSampleId(sample.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    selectedSampleId === sample.id
                      ? 'bg-zinc-100 text-zinc-950 font-semibold'
                      : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700 hover:text-white'
                  }`}
                >
                  {sample.title.split(':')[0]}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs uppercase font-medium text-zinc-400 tracking-wider">Mode:</span>
            <div className="inline-flex rounded-lg bg-zinc-900 p-1 border border-zinc-800">
              <button
                onClick={() => setActiveMode('lecture')}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                  activeMode === 'lecture' ? 'bg-zinc-800 text-white font-semibold' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Lecture
              </button>
              <button
                onClick={() => setActiveMode('meeting')}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                  activeMode === 'meeting' ? 'bg-zinc-800 text-white font-semibold' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Meeting
              </button>
            </div>

            <Button
              onClick={() => runGenerationPipeline()}
              disabled={isProcessing}
              className="ml-auto bg-zinc-100 text-zinc-950 hover:bg-zinc-200 text-xs font-semibold px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isProcessing ? 'animate-spin' : ''}`} />
              <span>{isProcessing ? 'Processing...' : 'Run Pipeline'}</span>
            </Button>
          </div>
        </div>

        {/* Audio Player Strip */}
        <div className="px-6 py-4 bg-zinc-950/40 border-b border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 w-full md:w-auto">
            <button
              onClick={() => setIsPlayingAudio(!isPlayingAudio)}
              className="w-9 h-9 rounded-full bg-zinc-100 text-zinc-950 hover:bg-zinc-200 flex items-center justify-center transition-colors flex-shrink-0"
            >
              {isPlayingAudio ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
            </button>
            <div>
              <div className="text-sm font-medium text-white flex items-center gap-2">
                <span>{activeNote.title}</span>
                <span className="text-[11px] px-2 py-0.5 rounded bg-zinc-800 text-zinc-400">
                  {activeNote.duration}
                </span>
              </div>
              <div className="text-xs text-zinc-400">{activeNote.speaker}</div>
            </div>
          </div>

          {/* Waveform Visualization - Natural Charcoal/Slate */}
          <div className="w-full md:w-72 flex items-center gap-1 h-5">
            {[35, 60, 25, 80, 90, 40, 55, 95, 70, 35, 85, 65, 45, 75, 55, 40, 85, 30, 70, 80, 55, 35, 65, 90, 45].map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}%` }}
                className={`w-1 rounded-full transition-all duration-300 ${
                  i < 9 
                    ? 'bg-zinc-400' 
                    : isPlayingAudio 
                      ? 'bg-zinc-300 animate-pulse' 
                      : 'bg-zinc-700'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs text-zinc-400 flex-shrink-0">
            <Volume2 className="w-4 h-4 text-zinc-400" />
            <span>Whisper Speech ASR</span>
          </div>
        </div>

        {/* Live Processing Pipeline Overlay */}
        {isProcessing && (
          <div className="p-6 bg-zinc-950 border-b border-zinc-800">
            <div className="max-w-2xl mx-auto">
              <div className="flex items-center justify-between mb-3 text-xs">
                <div className="flex items-center gap-2 font-medium text-zinc-300">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-zinc-400" />
                  <span>Stage {currentPipelineStep + 1} of {pipelineStages.length}:</span>
                  <span className="text-white font-semibold">{pipelineStages[currentPipelineStep].name}</span>
                </div>
                <span className="font-mono text-zinc-400 font-semibold">
                  {Math.round(((currentPipelineStep + 1) / pipelineStages.length) * 100)}%
                </span>
              </div>

              {/* Progress Bar - Natural Neutral */}
              <div className="w-full h-1.5 rounded-full bg-zinc-800 overflow-hidden mb-5">
                <div 
                  className="h-full bg-zinc-200 transition-all duration-300"
                  style={{ width: `${((currentPipelineStep + 1) / pipelineStages.length) * 100}%` }}
                />
              </div>

              {/* Pipeline Steps Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                {pipelineStages.map((stage, idx) => (
                  <div
                    key={stage.id}
                    className={`p-2 rounded border transition-colors ${
                      idx === currentPipelineStep
                        ? 'bg-zinc-800 border-zinc-600 text-white'
                        : idx < currentPipelineStep
                          ? 'bg-zinc-900 border-zinc-800 text-zinc-300'
                          : 'bg-zinc-900/40 border-zinc-800/60 text-zinc-500'
                    }`}
                  >
                    <div className="font-medium truncate">{stage.name}</div>
                    <div className="text-[10px] text-zinc-500 truncate">{stage.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Studio Content: Tab Bar & Views */}
        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-4 mb-6">
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setActiveNoteTab('notes')}
                className={`px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors flex items-center gap-1.5 ${
                  activeNoteTab === 'notes'
                    ? 'bg-zinc-800 text-white font-semibold'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-800/60'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                Structured Notes
              </button>

              <button
                onClick={() => setActiveNoteTab('summary')}
                className={`px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors flex items-center gap-1.5 ${
                  activeNoteTab === 'summary'
                    ? 'bg-zinc-800 text-white font-semibold'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-800/60'
                }`}
              >
                Summary & Concepts
              </button>

              <button
                onClick={() => setActiveNoteTab('quiz')}
                className={`px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors flex items-center gap-1.5 ${
                  activeNoteTab === 'quiz'
                    ? 'bg-zinc-800 text-white font-semibold'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-800/60'
                }`}
              >
                <HelpCircle className="w-3.5 h-3.5" />
                Active Recall Quiz
              </button>

              <button
                onClick={() => setActiveNoteTab('actions')}
                className={`px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors flex items-center gap-1.5 ${
                  activeNoteTab === 'actions'
                    ? 'bg-zinc-800 text-white font-semibold'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-800/60'
                }`}
              >
                <ListTodo className="w-3.5 h-3.5" />
                Action Items
              </button>

              <button
                onClick={() => setActiveNoteTab('transcript')}
                className={`px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors flex items-center gap-1.5 ${
                  activeNoteTab === 'transcript'
                    ? 'bg-zinc-800 text-white font-semibold'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-800/60'
                }`}
              >
                Transcript
              </button>
            </div>

            {/* Note Action Toolbar */}
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleCopyNote}
                className="h-8 px-2.5 text-xs bg-zinc-900 border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-800 flex items-center gap-1.5"
              >
                {copiedNotification ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedNotification ? 'Copied' : 'Copy'}</span>
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={handleCopyNote}
                className="h-8 px-2.5 text-xs bg-zinc-900 border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-800 flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export MD</span>
              </Button>
            </div>
          </div>

          {/* TAB CONTENT 1: STRUCTURED NOTES */}
          {activeNoteTab === 'notes' && (
            <div className="space-y-6">
              <div className="p-4 rounded-lg bg-zinc-950/60 border border-zinc-800">
                <div className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-1.5">
                  Overview
                </div>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {activeNote.summary}
                </p>
              </div>

              {/* Main Structured Sections */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
                  Detailed Notes
                </h3>
                {activeNote.structuredNotes.map((sec, idx) => (
                  <div key={idx} className="p-4 rounded-lg bg-zinc-950/40 border border-zinc-800">
                    <h4 className="text-sm font-semibold text-white mb-2">{sec.heading}</h4>
                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{sec.content}</p>
                  </div>
                ))}
              </div>

              {/* Definitions & Terminology */}
              {activeNote.definitions && (
                <div className="space-y-3 pt-2">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
                    Key Definitions
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {activeNote.definitions.map((def, idx) => (
                      <div key={idx} className="p-3.5 rounded-lg bg-zinc-950/60 border border-zinc-800">
                        <div className="text-xs font-semibold text-white mb-1">{def.term}</div>
                        <p className="text-xs text-zinc-400 leading-normal">{def.definition}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB CONTENT 2: SUMMARY & KEY CONCEPTS */}
          {activeNoteTab === 'summary' && (
            <div className="space-y-6">
              <div className="p-4 rounded-lg bg-zinc-950/60 border border-zinc-800">
                <h3 className="text-sm font-semibold text-white mb-2">
                  Session Distillation
                </h3>
                <p className="text-sm text-zinc-300 leading-relaxed">{activeNote.summary}</p>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Key Takeaways
                </h4>
                <div className="space-y-2">
                  {activeNote.keyTakeaways.map((takeaway, idx) => (
                    <div key={idx} className="p-3 rounded-lg bg-zinc-950/40 border border-zinc-800 flex items-start gap-3">
                      <span className="text-xs font-mono text-zinc-500 font-semibold mt-0.5">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{takeaway}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB CONTENT 3: QUIZ & ACTIVE RECALL */}
          {activeNoteTab === 'quiz' && (
            <div className="space-y-6">
              <div className="p-4 rounded-lg bg-zinc-950/60 border border-zinc-800">
                <h4 className="text-sm font-semibold text-white">Active Recall Questions</h4>
                <p className="text-xs text-zinc-400 mt-1">
                  Generated review questions based on the session's core concepts.
                </p>
              </div>

              <div className="space-y-5">
                {activeNote.quizQuestions.map((q, qIdx) => {
                  const userAnswer = selectedQuizAnswers[qIdx];
                  const hasAnswered = userAnswer !== undefined;
                  const isCorrect = userAnswer === q.correct;

                  return (
                    <div key={qIdx} className="p-4 rounded-lg bg-zinc-950/40 border border-zinc-800 space-y-3">
                      <div className="flex items-start gap-2">
                        <span className="text-xs font-semibold px-2 py-0.5 rounded bg-zinc-800 text-zinc-300">
                          Q{qIdx + 1}
                        </span>
                        <h4 className="text-sm font-medium text-white">{q.question}</h4>
                      </div>

                      <div className="space-y-1.5">
                        {q.options.map((option, optIdx) => {
                          const isOptionSelected = userAnswer === optIdx;
                          const isOptionCorrect = optIdx === q.correct;

                          let btnClasses = "w-full text-left p-3 rounded-md text-xs sm:text-sm border transition-colors flex items-center justify-between ";

                          if (!hasAnswered) {
                            btnClasses += "bg-zinc-900 border-zinc-800 hover:border-zinc-700 text-zinc-300";
                          } else if (isOptionCorrect) {
                            btnClasses += "bg-emerald-950/30 border-emerald-600/50 text-emerald-200 font-medium";
                          } else if (isOptionSelected && !isCorrect) {
                            btnClasses += "bg-rose-950/30 border-rose-600/50 text-rose-200";
                          } else {
                            btnClasses += "bg-zinc-900/40 border-zinc-800/40 text-zinc-500";
                          }

                          return (
                            <button
                              key={optIdx}
                              onClick={() => handleQuizSelect(qIdx, optIdx)}
                              className={btnClasses}
                            >
                              <span>{option}</span>
                              {hasAnswered && isOptionCorrect && (
                                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {hasAnswered && (
                        <div className={`p-2.5 rounded text-xs leading-relaxed border ${
                          isCorrect ? 'bg-emerald-950/20 border-emerald-800/40 text-emerald-300' : 'bg-zinc-900 border-zinc-800 text-zinc-300'
                        }`}>
                          <span className="font-semibold">{isCorrect ? 'Correct: ' : 'Explanation: '}</span> 
                          {q.explanation}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB CONTENT 4: ACTION ITEMS */}
          {activeNoteTab === 'actions' && (
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-zinc-950/60 border border-zinc-800 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-semibold text-white">Action Items & Deliverables</h4>
                  <p className="text-xs text-zinc-400">Identified commitments and next steps.</p>
                </div>
                <span className="text-xs font-medium text-zinc-300 px-2.5 py-1 rounded-md bg-zinc-800">
                  {Object.values(checkedActions).filter(Boolean).length} of {activeNote.actionItems.length} Done
                </span>
              </div>

              <div className="space-y-2">
                {activeNote.actionItems.map((action, idx) => {
                  const isChecked = !!checkedActions[idx];
                  return (
                    <div
                      key={idx}
                      onClick={() => toggleAction(idx)}
                      className={`p-3 rounded-lg border cursor-pointer transition-colors flex items-center gap-3 ${
                        isChecked 
                          ? 'bg-zinc-950/30 border-zinc-800/40 text-zinc-500 line-through' 
                          : 'bg-zinc-950/60 border-zinc-800 text-zinc-200 hover:border-zinc-700'
                      }`}
                    >
                      <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                        isChecked ? 'bg-zinc-200 border-zinc-200 text-zinc-950' : 'border-zinc-600'
                      }`}>
                        {isChecked && <Check className="w-3 h-3" />}
                      </div>
                      <span className="text-xs sm:text-sm">{action}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB CONTENT 5: FULL TRANSCRIPT */}
          {activeNoteTab === 'transcript' && (
            <div className="space-y-4">
              <div className="p-3.5 rounded-lg bg-zinc-950/60 border border-zinc-800 flex items-center justify-between text-xs text-zinc-400">
                <span className="font-medium text-zinc-300">
                  Verbatim Speech Transcript
                </span>
                <span className="font-mono">Fidelity: 99.4%</span>
              </div>

              <div className="p-4 rounded-lg bg-zinc-950/40 border border-zinc-800 text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans">
                <p>{activeNote.transcriptSnippet}</p>
              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
