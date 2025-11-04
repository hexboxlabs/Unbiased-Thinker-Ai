import React from 'react';
import { OnePersonResponse, TwoPersonResponse, AppMode } from '../types';
import { CheckCircleIcon, XCircleIcon } from './Icons';

interface ResultDisplayProps {
  result: OnePersonResponse | TwoPersonResponse | null;
  mode: AppMode;
}

const OnePersonResult: React.FC<{ result: OnePersonResponse }> = ({ result }) => (
    <div className="space-y-6">
        <div>
            <h3 className="text-lg font-semibold text-cyan-400 mb-2">Your Options Analyzed</h3>
            <ul className="space-y-3">
                {result.userOptions.map((opt, index) => (
                    <li key={index} className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                        <div className="flex items-start gap-3">
                            {opt.isBiased ? <XCircleIcon className="h-6 w-6 text-red-400 flex-shrink-0 mt-1" /> : <CheckCircleIcon className="h-6 w-6 text-green-400 flex-shrink-0 mt-1" />}
                            <div>
                                <p className="text-slate-200">{opt.option}</p>
                                {opt.isBiased && <p className="text-sm text-red-300 mt-1 italic">{opt.biasReasoning}</p>}
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
        
        {result.aiSuggestion ? (
             <div>
                <h3 className="text-lg font-semibold text-cyan-400 mb-2">A More Unbiased Solution</h3>
                <div className="bg-slate-800/50 p-4 rounded-lg border border-cyan-500/50">
                    <p className="text-slate-100 font-medium">{result.aiSuggestion.option}</p>
                    <p className="text-slate-400 mt-2">{result.aiSuggestion.reasoning}</p>
                </div>
            </div>
        ) : result.bestOption && (
             <div>
                <h3 className="text-lg font-semibold text-cyan-400 mb-2">Most Unbiased Option</h3>
                <div className="bg-slate-800/50 p-4 rounded-lg border border-green-500/50">
                    <p className="text-slate-100 font-medium">{result.bestOption}</p>
                </div>
            </div>
        )}
    </div>
);


const TwoPersonResult: React.FC<{ result: TwoPersonResponse }> = ({ result }) => (
    <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <h3 className="text-lg font-semibold text-cyan-400 mb-2">Person 1's Argument</h3>
                <p className="bg-slate-800 p-4 rounded-lg border border-slate-700 text-slate-300">{result.summary1}</p>
            </div>
            <div>
                <h3 className="text-lg font-semibold text-indigo-400 mb-2">Person 2's Argument</h3>
                <p className="bg-slate-800 p-4 rounded-lg border border-slate-700 text-slate-300">{result.summary2}</p>
            </div>
        </div>
        <div>
            <h3 className="text-xl font-bold text-center text-slate-100 mb-2">The Verdict</h3>
            <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
                <p className="text-lg font-semibold text-cyan-300">{result.verdict.decision}</p>
                <p className="text-slate-300 mt-2">{result.verdict.reasoning}</p>
            </div>
        </div>

        {result.compromise && (
            <div>
                <h3 className="text-xl font-bold text-center text-slate-100 mb-2">Suggested Compromise</h3>
                 <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
                    <p className="text-slate-300">{result.compromise}</p>
                </div>
            </div>
        )}
        
        <div className="pt-4 border-t border-slate-700 text-center">
             <p className="text-slate-300 mb-2">As the great thinker {result.philosophicalQuote.philosopher} once said:</p>
            <blockquote className="italic text-slate-400">
                "{result.philosophicalQuote.quote}"
            </blockquote>
        </div>
    </div>
);

const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, mode }) => {
  if (!result) return null;

  return (
    <div className="w-full max-w-4xl p-6 bg-slate-800/50 border border-slate-700 rounded-lg shadow-xl animate-fade-in-up">
        {mode === AppMode.ONE_PERSON && <OnePersonResult result={result as OnePersonResponse} />}
        {mode === AppMode.TWO_PERSON && <TwoPersonResult result={result as TwoPersonResponse} />}
    </div>
  );
};

export default ResultDisplay;