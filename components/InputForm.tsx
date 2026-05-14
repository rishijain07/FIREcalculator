import React, { useState } from 'react';
import { Card } from './ui/Card';
import { Input } from './ui/Input';
import { Button } from './ui/Button';
import { FireInputs } from '../types';
import { Flame } from 'lucide-react';

interface Props {
  onComplete: (data: FireInputs) => void;
}

const InputForm: React.FC<Props> = ({ onComplete }) => {
  const [inputs, setInputs] = useState<FireInputs>({
    annualExpenses: 1200000,
    currentCorpus: 5000000,
    annualInvestment: 500000,
    withdrawalRate: 4,
    expectedRoi: 10,
    inflation: 6,
    currentAge: 30,
    longevityAge: 85,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setInputs((prev) => ({ ...prev, [name]: Number(value) || 0 }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete(inputs);
  };

  return (
    <Card className="p-6 md:p-8 animate-fade-in-up border-orange-500/20 max-w-3xl mx-auto">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2.5 bg-orange-500/20 rounded-xl">
          <Flame className="w-6 h-6 text-orange-400" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-zinc-100">FIRE Calculator</h2>
          <p className="text-sm text-zinc-400">Calculate your financial independence number</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input label="Annual Expenses (₹)" name="annualExpenses" type="number" value={inputs.annualExpenses || ''} onChange={handleChange} />
          <Input label="Current Corpus (₹)" name="currentCorpus" type="number" value={inputs.currentCorpus || ''} onChange={handleChange} />
          <Input label="Annual Investment (₹)" name="annualInvestment" type="number" value={inputs.annualInvestment || ''} onChange={handleChange} />
          <Input label="Current Age" name="currentAge" type="number" value={inputs.currentAge || ''} onChange={handleChange} />
          <Input label="Longevity Age" name="longevityAge" type="number" value={inputs.longevityAge || ''} onChange={handleChange} />
          <Input label="Safe Withdrawal Rate (%)" name="withdrawalRate" type="number" step="0.1" value={inputs.withdrawalRate || ''} onChange={handleChange} />
          <Input label="Expected ROI (%)" name="expectedRoi" type="number" step="0.1" value={inputs.expectedRoi || ''} onChange={handleChange} />
          <Input label="Inflation Rate (%)" name="inflation" type="number" step="0.1" value={inputs.inflation || ''} onChange={handleChange} />
        </div>

        <div className="pt-4">
          <Button type="submit" className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-400 hover:to-red-400 shadow-orange-500/20">
            Calculate FIRE
          </Button>
        </div>
      </form>
    </Card>
  );
};

export default InputForm;
