import React, { useState, useMemo } from 'react';
import { Card } from '../components/ui/Card';
import { Slider } from '../components/ui/Slider';
import { calculateEMI } from '../services/emiMath';
import { formatINR } from '../services/sipMath';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Calculator } from 'lucide-react';

export const EmiCalculator: React.FC = () => {
  const [loanAmount, setLoanAmount] = useState(5000000);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenureYears, setTenureYears] = useState(20);

  const results = useMemo(() =>
    calculateEMI(loanAmount, interestRate, tenureYears),
  [loanAmount, interestRate, tenureYears]);

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 bg-blue-500/20 rounded-xl">
          <Calculator className="w-6 h-6 text-blue-400" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-zinc-100">EMI Calculator</h2>
          <p className="text-sm text-zinc-400">Plan your home or auto loan</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Input Section */}
        <Card className="p-6 lg:col-span-5 space-y-8">
          <Slider
            label="Loan Amount"
            value={loanAmount}
            min={100000}
            max={50000000}
            step={100000}
            onChange={(e) => setLoanAmount(Number(e.target.value))}
            formatValue={(v) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(v)}
          />

          <Slider
            label="Interest Rate (p.a)"
            value={interestRate}
            min={5}
            max={20}
            step={0.1}
            onChange={(e) => setInterestRate(Number(e.target.value))}
            formatValue={(v) => `${v}%`}
          />

          <Slider
            label="Loan Tenure"
            value={tenureYears}
            min={1}
            max={30}
            step={1}
            onChange={(e) => setTenureYears(Number(e.target.value))}
            formatValue={(v) => `${v} Yr${v > 1 ? 's' : ''}`}
          />
        </Card>

        {/* Results Section */}
        <div className="lg:col-span-7 space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            <Card className="p-5 flex flex-col gap-1 border-t-4 border-t-blue-500 col-span-2 lg:col-span-1">
              <span className="text-sm font-medium text-zinc-400">Monthly EMI</span>
              <span className="text-2xl font-bold text-blue-400">{formatINR(results.monthlyEMI)}</span>
            </Card>
            <Card className="p-5 flex flex-col gap-1">
              <span className="text-sm font-medium text-zinc-400">Principal</span>
              <span className="text-xl font-bold text-zinc-100">{formatINR(loanAmount)}</span>
            </Card>
            <Card className="p-5 flex flex-col gap-1">
              <span className="text-sm font-medium text-zinc-400">Total Interest</span>
              <span className="text-xl font-bold text-zinc-400">{formatINR(results.totalInterest)}</span>
            </Card>
          </div>

          <Card className="p-6">
            <h3 className="text-sm font-medium text-zinc-400 mb-6">Loan Amortization (Outstanding Balance)</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={results.schedule} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '12px' }}
                    itemStyle={{ color: '#e4e4e7' }}
                    formatter={(value: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value)}
                    labelFormatter={(label) => `Month ${label}`}
                  />
                  <XAxis dataKey="month" stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis hide domain={['auto', 'auto']} />
                  <Area type="monotone" dataKey="balance" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorBalance)" name="Remaining Balance" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default EmiCalculator;
