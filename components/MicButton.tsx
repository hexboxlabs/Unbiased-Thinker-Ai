
import React from 'react';
import { MicIcon, StopIcon } from './Icons';

interface MicButtonProps {
  isRecording: boolean;
  onClick: () => void;
}

const MicButton: React.FC<MicButtonProps> = ({ isRecording, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`relative flex items-center justify-center w-20 h-20 rounded-full transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-opacity-50
        ${isRecording 
          ? 'bg-red-500 hover:bg-red-600 focus:ring-red-400' 
          : 'bg-cyan-500 hover:bg-cyan-600 focus:ring-cyan-400'}`}
    >
      {isRecording && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>}
      {isRecording ? <StopIcon className="w-10 h-10 text-white" /> : <MicIcon className="w-10 h-10 text-white" />}
    </button>
  );
};

export default MicButton;
