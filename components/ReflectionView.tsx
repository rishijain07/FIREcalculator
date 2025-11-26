import React, { useState } from 'react';

interface Props {
  onAnalyze: (routine: string) => void;
}

const ReflectionView: React.FC<Props> = ({ onAnalyze }) => {
  const [routine, setRoutine] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (routine.trim().length > 10) {
      onAnalyze(routine);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12 animate-fade-in-up">
      <h2 className="text-3xl font-bold text-white mb-6">What changes after FIRE?</h2>
      
      <div className="prose prose-invert prose-lg text-zinc-400 mb-8">
        <p>
          Imagine you have already achieved your number. You have the money invested.
          <strong> Forget holidays, cars, houses, and big purchases.</strong>
        </p>
        <p>
          Describe one normal day or a normal week in your life after financial independence.
        </p>
        <ul className="text-sm list-disc pl-5 space-y-1 text-zinc-500">
            <li>What time do you wake up?</li>
            <li>What do you do in the morning?</li>
            <li>What "work" do you actually do, if any?</li>
            <li>Who do you spend time with?</li>
        </ul>
        <p className="italic text-zinc-500 text-sm mt-4">
            Do not talk about buying things. Only your routine. Real life is routine.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <textarea
          value={routine}
          onChange={(e) => setRoutine(e.target.value)}
          className="w-full h-48 bg-zinc-900 border border-zinc-700 rounded-xl p-4 text-white focus:outline-none focus:ring-2 focus:ring-emerald-600 resize-none mb-6 text-lg"
          placeholder="I wake up at 7 AM..."
          autoFocus
        />
        
        <button
          type="submit"
          disabled={routine.trim().length < 10}
          className="w-full bg-emerald-600 disabled:bg-zinc-700 disabled:cursor-not-allowed hover:bg-emerald-500 text-white font-bold py-4 rounded-lg shadow-lg transition-all"
        >
          Analyze My Routine
        </button>
      </form>
    </div>
  );
};

export default ReflectionView;
