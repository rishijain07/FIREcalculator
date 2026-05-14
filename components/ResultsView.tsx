import React from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { CalculationResult } from '../types';
import { formatINR } from '../services/sipMath';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface Props {
  results: CalculationResult;
  onContinue: () => void;
}

const ResultsView: React.FC<Props> = ({ results, onContinue }) => {
  return (
    <div className="space-y-8 animate-fade-in-up max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-black mb-2 text-zinc-100">Your FIRE Target</h2>
        <p className="text-zinc-400">Based on your inputs and expected inflation</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="p-6 text-center border-orange-500/20 bg-orange-500/5">
          <p className="text-sm font-medium text-zinc-400 mb-2 uppercase tracking-wider">Adjusted Target Range</p>
          <h3 className="text-4xl font-black bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-red-500">
            {formatINR(results.adjustedFireLower)}
          </h3>
          <p className="text-sm text-zinc-500 mt-2">to {formatINR(results.adjustedFireUpper)}</p>
        </Card>

        <Card className="p-6 flex flex-col justify-center items-center">
          <p className="text-sm font-medium text-zinc-400 mb-2">Age at FIRE</p>
          <h3 className="text-5xl font-black text-zinc-100">
            {results.ageAtFire || 'N/A'}
          </h3>
          {results.yearsToReach && (
            <p className="text-sm text-emerald-400 mt-2">{results.yearsToReach} years from now</p>
          )}
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="text-sm font-medium text-zinc-400 mb-6">Corpus Projection</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={results.chartData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
              <XAxis dataKey="age" stroke="#52525b" tick={{fill: '#a1a1aa', fontSize: 12}} />
              <YAxis hide />
              <Tooltip
                contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '12px' }}
                itemStyle={{ color: '#e4e4e7' }}
                formatter={(value: number) => formatINR(value)}
              />
              <Line type="monotone" dataKey="corpus" stroke="#10b981" strokeWidth={3} dot={false} name="Corpus" />
              <Line type="stepAfter" dataKey="target" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 5" dot={false} name="Target" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <div className="text-center pt-8">
        <Button onClick={onContinue} size="lg" className="w-full md:w-auto bg-gradient-to-r from-zinc-800 to-zinc-700 text-white shadow-xl hover:from-zinc-700 hover:to-zinc-600 border border-zinc-600">
          Continue to Reality Check
        </Button>
      </div>
    </div>
  );
};

export default ResultsView;
