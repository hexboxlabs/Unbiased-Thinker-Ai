
import React from 'react';
import { AppMode } from '../types';
import { UserIcon, UsersIcon } from './Icons';

interface ModeSelectorProps {
  onSelectMode: (mode: AppMode) => void;
}

const ModeSelector: React.FC<ModeSelectorProps> = ({ onSelectMode }) => {
  const cardBaseClasses = "transition-all duration-300 ease-in-out transform hover:scale-105 hover:shadow-cyan-500/50 cursor-pointer flex flex-col items-center justify-center p-8 rounded-lg shadow-lg border border-slate-700";
  const cardBgClasses = "bg-slate-800 hover:bg-slate-700";

  return (
    <div className="w-full max-w-2xl animate-fade-in">
      <h2 className="text-2xl text-center font-semibold text-slate-300 mb-8">Choose a Mode</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div
          className={`${cardBaseClasses} ${cardBgClasses}`}
          onClick={() => onSelectMode(AppMode.ONE_PERSON)}
        >
          <UserIcon className="h-16 w-16 text-cyan-400 mb-4" />
          <h3 className="text-xl font-bold text-white">One Person Mode</h3>
          <p className="text-slate-400 text-center mt-2">Get an unbiased perspective on your personal dilemmas and choices.</p>
        </div>
        <div
          className={`${cardBaseClasses} ${cardBgClasses}`}
          onClick={() => onSelectMode(AppMode.TWO_PERSON)}
        >
          <UsersIcon className="h-16 w-16 text-indigo-400 mb-4" />
          <h3 className="text-xl font-bold text-white">Two Person Mode</h3>
          <p className="text-slate-400 text-center mt-2">Settle a dispute by having an impartial AI judge mediate.</p>
        </div>
      </div>
    </div>
  );
};

export default ModeSelector;
