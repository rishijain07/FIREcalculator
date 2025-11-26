import React, { useState, useRef, useEffect } from 'react';
import { FireInputs } from '../types';

interface Props {
  onComplete: (inputs: FireInputs) => void;
}

// Helper to safely parse strings to numbers
const parseInput = (val: string): number => {
  if (val === '' || val === '.') return 0;
  const num = parseFloat(val);
  return isNaN(num) ? 0 : num;
};

interface InputFieldProps {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  helpText?: string;
  suffix?: string;
  autoFocus?: boolean;
  min?: number;
  max?: number;
  large?: boolean;
}

const InputField: React.FC<InputFieldProps> = ({ 
  label, 
  name, 
  value, 
  onChange, 
  helpText, 
  suffix, 
  autoFocus, 
  min, 
  max, 
  large 
}) => {
  // Use a ref to handle focus manually on mount to prevent re-focusing glitches on render
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocus]);

  return (
    <div className="mb-6 w-full">
      <label className="block text-zinc-300 text-sm font-semibold mb-2">
        {label}
      </label>
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          inputMode="decimal"
          name={name}
          value={value}
          onChange={onChange}
          className={`w-full bg-zinc-900 border border-zinc-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 transition-all placeholder-zinc-600 ${large ? 'text-2xl md:text-3xl p-4 font-bold' : 'p-3'}`}
          placeholder="0"
          autoComplete="off"
        />
        {suffix && (
          <span className={`absolute right-4 text-zinc-500 pointer-events-none ${large ? 'top-5 text-lg md:text-xl' : 'top-3 text-sm'}`}>
            {suffix}
          </span>
        )}
      </div>
      {helpText && <p className="text-zinc-500 text-xs mt-1 italic">{helpText}</p>}
    </div>
  );
};

const InputForm: React.FC<Props> = ({ onComplete }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [error, setError] = useState<string | null>(null);
  
  // Use strings for internal state to allow smooth typing (decimals, deleting to empty, etc.)
  const [formData, setFormData] = useState({
    annualExpenses: "1200000",
    currentCorpus: "5000000",
    annualInvestment: "600000",
    withdrawalRate: "3.5",
    expectedRoi: "9",
    inflation: "7",
    currentAge: "30",
    longevityAge: "90",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    // Strict numeric validation (allow digits and one decimal point) to prevent invalid characters
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      setError(null);
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep((prev) => (prev + 1) as 1 | 2 | 3);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep((prev) => (prev - 1) as 1 | 2 | 3);
      setError(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Convert to numbers for validation and submission
    const currentAge = parseInput(formData.currentAge);
    const longevityAge = parseInput(formData.longevityAge);

    // Validation
    if (longevityAge <= currentAge) {
      setError("Target age must be greater than current age.");
      return;
    }
    if (longevityAge > 120) {
       setError("Let's be optimistic, but 120 is the limit for this calculator.");
       return;
    }

    const finalData: FireInputs = {
        annualExpenses: parseInput(formData.annualExpenses),
        currentCorpus: parseInput(formData.currentCorpus),
        annualInvestment: parseInput(formData.annualInvestment),
        withdrawalRate: parseInput(formData.withdrawalRate),
        expectedRoi: parseInput(formData.expectedRoi),
        inflation: parseInput(formData.inflation),
        currentAge,
        longevityAge
    };

    onComplete(finalData);
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-8">
      <h1 className="text-2xl md:text-3xl font-bold text-white mb-2 text-center">Real Life FIRE</h1>
      <p className="text-zinc-400 text-sm md:text-base text-center mb-8">Let's calculate the reality, not just the dream.</p>
      
      {/* Progress Indicators */}
      <div className="flex justify-center gap-2 mb-8">
        {[1, 2, 3].map((s) => (
          <div 
            key={s}
            className={`h-1 rounded-full transition-all duration-300 ${step === s ? 'w-8 bg-emerald-500' : 'w-2 bg-zinc-700'}`}
          />
        ))}
      </div>
      
      <form onSubmit={step === 3 ? handleSubmit : handleNext} className="space-y-4">
        
        {step === 1 && (
          <div className="bg-zinc-800/50 p-6 rounded-xl border border-zinc-800 backdrop-blur-sm animate-fade-in-up">
            <h2 className="text-xl text-emerald-400 font-bold mb-4">Step 1: Financials</h2>
            <InputField
              label="Annual Expenses"
              name="annualExpenses"
              value={formData.annualExpenses}
              onChange={handleChange}
              suffix="₹"
              helpText="Include rent, EMIs, food, bills, subscriptions, etc."
              autoFocus={true}
            />
            <InputField
              label="Current Investable Corpus"
              name="currentCorpus"
              value={formData.currentCorpus}
              onChange={handleChange}
              suffix="₹"
              helpText="Mutual funds, stocks, PF, etc."
            />
            <InputField
              label="Planned Annual Investment"
              name="annualInvestment"
              value={formData.annualInvestment}
              onChange={handleChange}
              suffix="₹"
              helpText="How much can you realistically add each year?"
            />
            
            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 rounded-lg shadow-lg transform transition hover:scale-[1.01] active:scale-[0.99] mt-6"
            >
              Next: Set Assumptions &rarr;
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="bg-zinc-800/50 p-6 rounded-xl border border-zinc-800 backdrop-blur-sm animate-fade-in-up">
            <h2 className="text-xl text-blue-400 font-bold mb-4">Step 2: Assumptions</h2>
            <div className="grid grid-cols-1 gap-4">
              <InputField
                label="Safe Withdrawal Rate"
                name="withdrawalRate"
                value={formData.withdrawalRate}
                onChange={handleChange}
                suffix="%"
                helpText="Conservative: 3-3.5%"
                autoFocus={true}
              />
              <InputField
                label="Expected Long-term ROI"
                name="expectedRoi"
                value={formData.expectedRoi}
                onChange={handleChange}
                suffix="%"
                helpText="Realistic: 8-10% (Equity)"
              />
              <InputField
                label="Expense Inflation"
                name="inflation"
                value={formData.inflation}
                onChange={handleChange}
                suffix="%"
                helpText="Include lifestyle creep: 7-8%"
              />
            </div>

            <div className="flex gap-4 mt-6">
              <button
                type="button"
                onClick={handleBack}
                className="w-1/3 bg-zinc-700 hover:bg-zinc-600 text-white font-bold py-4 rounded-lg transition-colors"
              >
                &larr; Back
              </button>
              <button
                type="submit"
                className="w-2/3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 rounded-lg shadow-lg transform transition hover:scale-[1.01] active:scale-[0.99]"
              >
                Next: Plan Till &rarr;
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="bg-zinc-800/50 p-6 rounded-xl border border-zinc-800 backdrop-blur-sm animate-fade-in-up">
            <h2 className="text-xl text-purple-400 font-bold mb-6">Step 3: Plan Till</h2>
            
            <div className="flex flex-col md:flex-row gap-4 items-center">
               <div className="w-full md:flex-1">
                 <InputField
                  label="Current Age"
                  name="currentAge"
                  value={formData.currentAge}
                  onChange={handleChange}
                  helpText="Years"
                  autoFocus={true}
                  large={true}
                  min={18}
                  max={100}
                />
               </div>
               
               {/* Desktop Arrow */}
               <div className="hidden md:flex items-center pt-2 pb-8">
                  <span className="text-zinc-600 text-2xl">➔</span>
               </div>
               {/* Mobile Arrow */}
               <div className="flex md:hidden text-zinc-600 text-xl py-0">
                  ⬇
               </div>

               <div className="w-full md:flex-1">
                 <InputField
                  label="Plan Until"
                  name="longevityAge"
                  value={formData.longevityAge}
                  onChange={handleChange}
                  helpText="Target 90-95"
                  large={true}
                  min={50}
                  max={120}
                />
               </div>
            </div>

            {error && (
              <div className="bg-red-900/20 border border-red-900/50 text-red-200 p-3 rounded-lg text-sm mb-4 animate-pulse">
                ⚠️ {error}
              </div>
            )}

            <div className="bg-purple-900/20 border border-purple-900/30 p-4 rounded-lg my-4">
               <p className="text-zinc-400 text-xs md:text-sm italic leading-relaxed">
                  <span className="text-purple-300 font-bold not-italic block mb-1">Disclaimer on Longevity:</span>
                  As medical science advances, our lifespan might increase significantly in the coming decades. 
                  Planning for 90 or 95 is much safer than planning for 75. It is better to have money left over than to run out.
               </p>
            </div>

            <div className="flex gap-4 mt-6">
              <button
                type="button"
                onClick={handleBack}
                className="w-1/3 bg-zinc-700 hover:bg-zinc-600 text-white font-bold py-4 rounded-lg transition-colors"
              >
                &larr; Back
              </button>
              <button
                type="submit"
                className="w-2/3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 rounded-lg shadow-lg transform transition hover:scale-[1.01] active:scale-[0.99]"
              >
                Calculate Reality
              </button>
            </div>
          </div>
        )}

      </form>
    </div>
  );
};

export default InputForm;