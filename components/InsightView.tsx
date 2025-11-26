import React from 'react';
import { GeminiReflectionResult } from '../types';

interface Props {
  data: GeminiReflectionResult;
  onReset: () => void;
}

const InsightView: React.FC<Props> = ({ data, onReset }) => {
  return (
    <div className="max-w-2xl mx-auto px-4 py-12 animate-fade-in-up">
      <h2 className="text-3xl font-bold text-white mb-8 text-center">The Reality Check</h2>

      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 mb-8">
        <h3 className="text-zinc-500 text-xs uppercase tracking-widest font-bold mb-6">Your Future Routine</h3>
        <ul className="space-y-4">
          {data.summary.map((point, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-900/50 text-emerald-500 flex items-center justify-center text-sm font-bold border border-emerald-900">
                {idx + 1}
              </span>
              <span className="text-zinc-200 text-lg">{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-gradient-to-br from-zinc-800 to-zinc-900 border border-zinc-700 rounded-xl p-8 mb-10 shadow-xl">
        <h3 className="text-emerald-400 text-sm font-bold uppercase tracking-widest mb-4">Reflection</h3>
        <p className="text-xl text-zinc-100 leading-relaxed font-light">
          "{data.reflection}"
        </p>
      </div>

      <div className="text-center space-y-4">
        <p className="text-zinc-500 text-sm italic">
          "The pen (car, house, insta-worthy trips) gives a moment of glory, but your happiness will come from how you feel in your daily routine."
        </p>
        
        <button
          onClick={onReset}
          className="text-zinc-400 hover:text-white underline decoration-zinc-700 underline-offset-4 transition-colors text-sm"
        >
          Start Over
        </button>
      </div>
    </div>
  );
};

export default InsightView;
