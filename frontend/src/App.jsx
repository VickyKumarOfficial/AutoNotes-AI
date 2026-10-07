import React from 'react';
// import { AppProvider, useApp } from './context/AppContext';
// import Navbar from './components/Navbar';
// import AudioUploader from './components/AudioUploader';
// import PipelineVisualizer from './components/PipelineVisualizer';
// import NoteViewer from './components/NoteViewer';
// import NotesLibrary from './components/NotesLibrary';
// import GpuArchitectureView from './components/GpuArchitectureView';
// import { Cpu, Github, Sparkles } from 'lucide-react';

function MainContent() {
  const { activeTab, isProcessing } = useApp();

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1">
      {activeTab === 'generator' && (
        isProcessing ? <PipelineVisualizer /> : <AudioUploader />
      )}
      {activeTab === 'viewer' && <NoteViewer />}
      {activeTab === 'library' && <NotesLibrary />}
      {activeTab === 'gpu' && <GpuArchitectureView />}
    </main>
  );
}

export default function App() {
  return (
    <>
    </>
  );
}
