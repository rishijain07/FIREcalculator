import React, { useState } from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';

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
    <Card className="max-w-2xl mx-auto p-6 md:p-8 animate-fade-in-up border-blue-500/20">
      <h2 className="text-2xl font-bold mb-4 text-zinc-100">The Reality Check</h2>
      <p className="text-zinc-400 mb-6 leading-relaxed">
        Money is just fuel. What is the vehicle? Tell us exactly what you plan to do on a random Tuesday, 6 months after you've retired. Be specific.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <textarea
          className="w-full h-48 bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none transition-all"
          placeholder="I will wake up at 7am, make coffee, and then..."
          value={routine}
          onChange={(e) => setRoutine(e.target.value)}
          required
          minLength={20}
        />
        
        <Button
          type="submit"
          disabled={routine.trim().length < 10}
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-blue-500/20"
        >
          Analyze Routine
        </Button>
      </form>
    </Card>
  );
};

export default ReflectionView;