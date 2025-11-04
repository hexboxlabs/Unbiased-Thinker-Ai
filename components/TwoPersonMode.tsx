import React, { useState, useCallback, useEffect } from 'react';
import { useVoiceRecognition } from '../hooks/useVoiceRecognition';
import { judgeDispute } from '../services/geminiService';
import { TwoPersonResponse, AppMode } from '../types';
import MicButton from './MicButton';
import ResultDisplay from './ResultDisplay';
import { BackArrowIcon } from './Icons';

interface TwoPersonModeProps {
  onBack: () => void;
}

type Speaker = 1 | 2;

const TwoPersonMode: React.FC<TwoPersonModeProps> = ({ onBack }) => {
  const { isListening, transcript, startListening, stopListening, error, setTranscript } = useVoiceRecognition();
  const [isLoading, setIsLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState<TwoPersonResponse | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);

  const [activeSpeaker, setActiveSpeaker] = useState<Speaker | null>(null);
  const [argument1, setArgument1] = useState<string[]>([]);
  const [argument2, setArgument2] = useState<string[]>([]);

  useEffect(() => {
      // When listening stops, append the transcript to the correct speaker's argument list.
      if (!isListening && transcript && activeSpeaker) {
          if (activeSpeaker === 1) {
              setArgument1(prev => [...prev, transcript]);
          } else {
              setArgument2(prev => [...prev, transcript]);
          }
          setTranscript('');
          setActiveSpeaker(null);
      }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isListening]);


  const handleMicClick = (speaker: Speaker) => {
    if (isListening) {
      // If a mic is active, stop it.
      stopListening();
    } else {
      // Otherwise, start a new recording for the clicked speaker.
      setAiResponse(null);
      setApiError(null);
      setTranscript('');
      setActiveSpeaker(speaker);
      startListening();
    }
  };
  
  const getJudgment = useCallback(async () => {
    if (argument1.length === 0 || argument2.length === 0) return;
    setIsLoading(true);
    setApiError(null);
    try {
      const fullArgument1 = argument1.join(' ');
      const fullArgument2 = argument2.join(' ');
      const response = await judgeDispute(fullArgument1, fullArgument2);
      setAiResponse(response);
    } catch (e) {
      console.error(e);
      setApiError('Failed to get a judgment from the AI. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [argument1, argument2]);

  const resetState = () => {
    setArgument1([]);
    setArgument2([]);
    setActiveSpeaker(null);
    setAiResponse(null);
    setApiError(null);
    setTranscript('');
  }
  
  const canGetVerdict = argument1.length > 0 && argument2.length > 0;

  return (
    <div className="w-full max-w-5xl flex flex-col items-center p-4 animate-fade-in">
        <button onClick={onBack} className="absolute top-6 left-6 flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors">
            <BackArrowIcon className="h-5 w-5" /> Back to modes
        </button>
        
        {!aiResponse && !isLoading && (
            <>
                <h2 className="text-2xl font-semibold mb-2 text-center">State Your Cases</h2>
                <p className="text-slate-400 mb-8 text-center">
                    Each person can press their mic to state their case. You can add more points at any time.
                </p>

                <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Person 1 Column */}
                    <div className={`p-6 rounded-lg border-2 transition-all duration-300 flex flex-col ${activeSpeaker === 1 ? 'border-cyan-500 shadow-cyan-500/20 shadow-lg' : 'border-slate-700'}`}>
                        <h3 className="text-xl font-bold text-cyan-400 mb-4 text-center">Person 1</h3>
                        <div className="bg-slate-800/50 p-4 rounded-lg min-h-[200px] flex-grow shadow-inner">
                            {argument1.map((arg, i) => <p key={i} className="text-slate-300 mb-3 whitespace-pre-wrap">{arg}</p>)}
                             {isListening && activeSpeaker === 1 && <p className="text-cyan-300 whitespace-pre-wrap">{transcript}</p>}
                             {argument1.length === 0 && !(isListening && activeSpeaker === 1) && <p className="text-slate-500">Click the mic to speak...</p>}
                        </div>
                        <div className="mt-6 flex justify-center">
                            <MicButton isRecording={isListening && activeSpeaker === 1} onClick={() => handleMicClick(1)} />
                        </div>
                    </div>

                    {/* Person 2 Column */}
                     <div className={`p-6 rounded-lg border-2 transition-all duration-300 flex flex-col ${activeSpeaker === 2 ? 'border-indigo-500 shadow-indigo-500/20 shadow-lg' : 'border-slate-700'}`}>
                        <h3 className="text-xl font-bold text-indigo-400 mb-4 text-center">Person 2</h3>
                         <div className="bg-slate-800/50 p-4 rounded-lg min-h-[200px] flex-grow shadow-inner">
                            {argument2.map((arg, i) => <p key={i} className="text-slate-300 mb-3 whitespace-pre-wrap">{arg}</p>)}
                             {isListening && activeSpeaker === 2 && <p className="text-indigo-300 whitespace-pre-wrap">{transcript}</p>}
                             {argument2.length === 0 && !(isListening && activeSpeaker === 2) && <p className="text-slate-500">Click the mic to speak...</p>}
                        </div>
                        <div className="mt-6 flex justify-center">
                            <MicButton isRecording={isListening && activeSpeaker === 2} onClick={() => handleMicClick(2)} />
                        </div>
                    </div>
                </div>
                
                 {error && <p className="text-red-400 mt-4 text-center">{error}</p>}
                
                {canGetVerdict && (
                    <div className="mt-10 text-center">
                         <button onClick={getJudgment} disabled={isLoading} className="px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors disabled:bg-slate-600 text-lg">
                            Get Judgment
                        </button>
                    </div>
                )}
            </>
        )}
        
        {isLoading && (
             <div className="mt-8 text-center">
                <p className="text-lg text-cyan-400">The Judge is deliberating...</p>
            </div>
        )}
        
        {apiError && <p className="text-red-400 mt-8">{apiError}</p>}
        
        {aiResponse && (
            <div className="mt-6 w-full">
                <ResultDisplay result={aiResponse} mode={AppMode.TWO_PERSON} />
                 <button onClick={resetState} className="mt-8 mx-auto block px-6 py-2 bg-slate-600 text-white font-semibold rounded-lg hover:bg-slate-700 transition-colors">
                    Start a New Case
                </button>
            </div>
        )}
    </div>
  );
};

export default TwoPersonMode;