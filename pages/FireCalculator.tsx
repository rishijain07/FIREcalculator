import React, { useState } from 'react';
import { AppStep, FireInputs, CalculationResult, GeminiReflectionResult } from '../types';
import { calculateFireMetrics } from '../services/fireUtils';
import { analyzeRoutine } from '../services/geminiService';

import InputForm from '../components/InputForm';
import ResultsView from '../components/ResultsView';
import ReflectionView from '../components/ReflectionView';
import InsightView from '../components/InsightView';

export const FireCalculator: React.FC = () => {
  const [step, setStep] = useState<AppStep>(AppStep.INPUT);
  const [inputs, setInputs] = useState<FireInputs | null>(null);
  const [results, setResults] = useState<CalculationResult | null>(null);
  const [insight, setInsight] = useState<GeminiReflectionResult | null>(null);

  const handleInputComplete = (data: FireInputs) => {
    setInputs(data);
    setStep(AppStep.CALCULATING);

    setTimeout(() => {
      const metrics = calculateFireMetrics(data);
      setResults(metrics);
      setStep(AppStep.RESULTS);
    }, 800);
  };

  const handleProceedToReflection = () => {
    setStep(AppStep.REFLECTION_PROMPT);
  };

  const handleAnalyzeRoutine = async (routine: string) => {
    setStep(AppStep.ANALYZING);
    if (!results) return;

    try {
      const aiResponse = await analyzeRoutine(routine, results.adjustedFireUpper);
      setInsight(aiResponse);
      setStep(AppStep.FINAL_INSIGHT);
    } catch (e) {
      console.error(e);
      setStep(AppStep.REFLECTION_PROMPT);
    }
  };

  const handleReset = () => {
    setStep(AppStep.INPUT);
    setInputs(null);
    setResults(null);
    setInsight(null);
  };

  return (
    <div className="w-full">
      {step === AppStep.INPUT && <InputForm onComplete={handleInputComplete} />}

      {step === AppStep.CALCULATING && (
        <div className="flex flex-col items-center justify-center h-[60vh]">
          <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-zinc-500 animate-pulse">Running the numbers...</p>
        </div>
      )}

      {step === AppStep.RESULTS && results && (
        <ResultsView results={results} onContinue={handleProceedToReflection} />
      )}

      {step === AppStep.REFLECTION_PROMPT && (
        <ReflectionView onAnalyze={handleAnalyzeRoutine} />
      )}

      {step === AppStep.ANALYZING && (
        <div className="flex flex-col items-center justify-center h-[60vh] text-center px-4">
           <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-zinc-400 text-lg mb-2">Analyzing your routine...</p>
          <p className="text-zinc-600 text-sm max-w-md">"Real life is routine."</p>
        </div>
      )}

      {step === AppStep.FINAL_INSIGHT && insight && (
        <InsightView data={insight} onReset={handleReset} />
      )}
    </div>
  );
};

export default FireCalculator;
