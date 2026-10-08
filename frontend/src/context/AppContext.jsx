import React, { createContext, useContext, useState, useEffect } from 'react';
import { SAMPLE_RECORDINGS, PIPELINE_STAGES } from '../data/mockNotesData';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [activeTab, setActiveTab] = useState('generator'); // 'generator', 'overview'
  const [selectedSampleId, setSelectedSampleId] = useState('lecture-dl');
  const [activeMode, setActiveMode] = useState('lecture');
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentPipelineStep, setCurrentPipelineStep] = useState(0);
  const [activeNoteTab, setActiveNoteTab] = useState('notes'); // 'notes', 'summary', 'quiz', 'actions', 'transcript'
  const [isDarkMode, setIsDarkMode] = useState(true);

  const currentSample = SAMPLE_RECORDINGS.find(s => s.id === selectedSampleId) || SAMPLE_RECORDINGS[0];
  const [activeNote, setActiveNote] = useState(currentSample);

  // When sample selection changes, update active note
  useEffect(() => {
    const found = SAMPLE_RECORDINGS.find(s => s.id === selectedSampleId);
    if (found) {
      setActiveNote(found);
      setActiveMode(found.mode);
    }
  }, [selectedSampleId]);

  // Simulate CUDA & Deep Learning Pipeline execution
  const runGenerationPipeline = (sampleId = selectedSampleId) => {
    setIsProcessing(true);
    setCurrentPipelineStep(0);

    const stages = PIPELINE_STAGES.length;
    let step = 0;

    const interval = setInterval(() => {
      step += 1;
      if (step < stages) {
        setCurrentPipelineStep(step);
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setIsProcessing(false);
          const found = SAMPLE_RECORDINGS.find(s => s.id === sampleId) || SAMPLE_RECORDINGS[0];
          setActiveNote(found);
          setCurrentPipelineStep(stages - 1);
        }, 600);
      }
    }, 450);
  };

  const selectSampleAndRun = (id) => {
    setSelectedSampleId(id);
    runGenerationPipeline(id);
  };

  return (
    <AppContext.Provider
      value={{
        activeTab,
        setActiveTab,
        selectedSampleId,
        setSelectedSampleId,
        activeMode,
        setActiveMode,
        isProcessing,
        currentPipelineStep,
        activeNote,
        setActiveNote,
        activeNoteTab,
        setActiveNoteTab,
        isDarkMode,
        setIsDarkMode,
        runGenerationPipeline,
        selectSampleAndRun,
        pipelineStages: PIPELINE_STAGES
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
