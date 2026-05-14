import React from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { GeminiReflectionResult } from '../types';
import { Sparkles } from 'lucide-react';

interface Props {
  data: GeminiReflectionResult;
  onReset: () => void;
}

const InsightView: React.FC<Props> = ({ data, onReset }) => {
  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in-up">
      <div className="flex items-center gap-3 mb-6 justify-center">
        <Sparkles className="w-6 h-6 text-amber-400" />
        <h2 className="text-2xl font-bold text-zinc-100">AI Reality Check</h2>
      </div>

      <Card className="p-6 md:p-8 border-amber-500/20 bg-amber-500/5">
        <div className="mb-8 space-y-4">
          <h3 className="text-lg font-semibold text-zinc-300">Financial Breakdown of Your Tuesday:</h3>
          <ul className="space-y-3">
            {data.summary.map((item, idx) => (
              <li key={idx} className="flex items-start">
                <span className="text-amber-500 mr-2">•</span>
                <span className="text-zinc-300 leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-6 border-t border-zinc-800">
          <h3 className="text-lg font-semibold text-zinc-300 mb-4">Philosophical Check:</h3>
          <p className="text-zinc-400 leading-relaxed whitespace-pre-wrap">
            {data.reflection}
          </p>
        </div>
      </Card>

      <div className="text-center pt-8">
         <Button variant="outline" onClick={onReset}>
            Start Over
         </Button>
      </div>
    </div>
  );
};

export default InsightView;
