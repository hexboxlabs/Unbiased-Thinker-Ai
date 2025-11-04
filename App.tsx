
import React, { useState } from 'react';
import { AppMode } from './types';
import ModeSelector from './components/ModeSelector';
import OnePersonMode from './components/OnePersonMode';
import TwoPersonMode from './components/TwoPersonMode';
import { BrainCircuitIcon } from './components/Icons';

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>(AppMode.SELECT);

  const renderContent = () => {
    switch (mode) {
      case AppMode.ONE_PERSON:
        return <OnePersonMode onBack={() => setMode(AppMode.SELECT)} />;
      case AppMode.TWO_PERSON:
        return <TwoPersonMode onBack={() => setMode(AppMode.SELECT)} />;
      default:
        return <ModeSelector onSelectMode={setMode} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 flex flex-col items-center p-4 sm:p-6 md:p-8 font-sans">
      <header className="w-full max-w-4xl text-center mb-8">
        <div className="flex items-center justify-center gap-4">
          <BrainCircuitIcon className="h-10 w-10 text-cyan-400" />
          <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500">
            Thinker AI
          </h1>
        </div>
        <p className="text-slate-400 mt-2 text-lg">Your Unbiased Judge</p>
      </header>
      <main className="w-full flex-grow flex items-start justify-center">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
