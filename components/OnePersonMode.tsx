
import React, { useState, useCallback } from 'react';
import { useVoiceRecognition } from '../hooks/useVoiceRecognition';
import { getUnbiasedSolution } from '../services/geminiService';
import { OnePersonResponse, AppMode } from '../types';
import MicButton from './MicButton';
import ResultDisplay from './ResultDisplay';
import { BackArrowIcon } from './Icons';

interface OnePersonModeProps {
  onBack: () => void;
}

const OnePersonMode: React.FC<OnePersonModeProps> = ({ onBack }) => {
  const { isListening, transcript, startListening, stopListening, error } = useVoiceRecognition();
  const [isLoading, setIsLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState<OnePersonResponse | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);

  const handleMicClick = () => {
    if (isListening) {
      stopListening();
    } else {
      setAiResponse(null);
      setApiError(null);
      startListening();
    }
  };

  const getJudgment = useCallback(async () => {
    if (!transcript) return;
    setIsLoading(true);
    setApiError(null);
    try {
      const response = await getUnbiasedSolution(transcript);
      setAiResponse(response);
    } catch (e) {
      console.error(e);
      setApiError('Failed to get a judgment from the AI. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [transcript]);

  return (
    <div className="w-full max-w-4xl flex flex-col items-center p-4 animate-fade-in">
        <button onClick={onBack} className="absolute top-6 left-6 flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors">
            <BackArrowIcon className="h-5 w-5" /> Back to modes
        </button>

        <h2 className="text-2xl font-semibold mb-4 text-slate-300">Describe Your Dilemma</h2>
        <p className="text-slate-400 mb-8 text-center">
            Click the mic, explain your situation and the options you're considering. <br/> Click stop when you're done.
        </p>
        
        <div className="w-full bg-slate-800 p-6 rounded-lg border border-slate-700 min-h-[150px] mb-6 shadow-inner">
            <p className="text-slate-300 whitespace-pre-wrap">{transcript || (isListening ? 'Listening...' : 'Awaiting your input...')}</p>
        </div>

        <div className="flex flex-col items-center gap-4">
            <MicButton isRecording={isListening} onClick={handleMicClick} />
            {error && <p className="text-red-400 mt-2">{error}</p>}
            {!isListening && transcript && (
                <button 
                    onClick={getJudgment}
                    disabled={isLoading}
                    className="mt-4 px-6 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors disabled:bg-slate-600 disabled:cursor-not-allowed"
                >
                    {isLoading ? 'Thinking...' : 'Get Unbiased Solution'}
                </button>
            )}
        </div>
        
        {isLoading && (
             <div className="mt-8 text-center">
                <p className="text-lg text-cyan-400">Analyzing for bias...</p>
            </div>
        )}
        
        {apiError && <p className="text-red-400 mt-8">{apiError}</p>}
        
        {aiResponse && (
            <div className="mt-12 w-full">
                <ResultDisplay result={aiResponse} mode={AppMode.ONE_PERSON} />
            </div>
        )}
    </div>
  );
};

export default OnePersonMode;
