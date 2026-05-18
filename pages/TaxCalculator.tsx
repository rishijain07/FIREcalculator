import React, { useState, useMemo } from 'react';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { calculateIncomeTax } from '../services/taxMath';
import { formatINR } from '../services/sipMath';
import { Receipt, CheckCircle2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';

export const TaxCalculator: React.FC = () => {
  const [inputs, setInputs] = useState({
    salary: 1500000,
    hra: 0,
    sec80c: 150000,
    sec80d: 25000,
    nps: 50000,
    otherDeductions: 0
  });

  const handleInputChange = (field: keyof typeof inputs, value: string) => {
    setInputs(prev => ({ ...prev, [field]: Number(value) || 0 }));
  };

  const results = useMemo(() => calculateIncomeTax(inputs), [inputs]);

  const chartData = [
    {
      name: 'Old Regime',
      Tax: results.oldRegime.totalTax,
      TakeHome: inputs.salary - results.oldRegime.totalTax,
    },
    {
      name: 'New Regime',
      Tax: results.newRegime.totalTax,
      TakeHome: inputs.salary - results.newRegime.totalTax,
    }
  ];

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 bg-rose-500/20 rounded-xl">
          <Receipt className="w-6 h-6 text-rose-400" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-zinc-100">Income Tax Calculator</h2>
          <p className="text-sm text-zinc-400">Compare Old vs New Tax Regime (FY 2024-25 / AY 2025-26)</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Input Section */}
        <Card className="p-6 lg:col-span-5 space-y-6">
          <Input
            label="Gross Annual Salary"
            type="number"
            value={inputs.salary || ''}
            onChange={(e) => handleInputChange('salary', e.target.value)}
            prefix="₹"
          />
          <div className="pt-4 border-t border-zinc-800">
            <h3 className="text-sm font-semibold text-zinc-300 mb-4">Deductions (Old Regime)</h3>
            <div className="space-y-4">
              <Input
                label="HRA Exemption"
                type="number"
                value={inputs.hra || ''}
                onChange={(e) => handleInputChange('hra', e.target.value)}
                prefix="₹"
              />
              <Input
                label="Section 80C (Max 1.5L)"
                type="number"
                value={inputs.sec80c || ''}
                onChange={(e) => handleInputChange('sec80c', e.target.value)}
                prefix="₹"
              />
              <Input
                label="NPS 80CCD(1B) (Max 50K)"
                type="number"
                value={inputs.nps || ''}
                onChange={(e) => handleInputChange('nps', e.target.value)}
                prefix="₹"
              />
              <Input
                label="Health Insurance 80D"
                type="number"
                value={inputs.sec80d || ''}
                onChange={(e) => handleInputChange('sec80d', e.target.value)}
                prefix="₹"
              />
            </div>
          </div>
        </Card>

        {/* Results Section */}
        <div className="lg:col-span-7 space-y-6">
          <Card className="p-6 bg-gradient-to-br from-zinc-900 to-zinc-900/50 border-rose-500/20">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
              <div>
                <p className="text-sm font-medium text-zinc-400">Recommended Regime</p>
                <div className="flex items-center gap-2 mt-1">
                  <h3 className="text-3xl font-black text-rose-400">
                    {results.recommended === 'NEW' ? 'New Regime' : 'Old Regime'}
                  </h3>
                  <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                </div>
              </div>
              <div className="text-left md:text-right">
                <p className="text-sm font-medium text-zinc-400">Potential Tax Savings</p>
                <p className="text-xl font-bold text-emerald-400">{formatINR(results.savings)}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className={`p-4 rounded-xl border ${results.recommended === 'OLD' ? 'bg-rose-500/10 border-rose-500/30' : 'bg-zinc-900 border-zinc-800'}`}>
                <p className="text-sm text-zinc-400 mb-1">Old Regime Tax</p>
                <p className="text-2xl font-bold text-zinc-100">{formatINR(results.oldRegime.totalTax)}</p>
                <p className="text-xs text-zinc-500 mt-1">Effective Rate: {results.oldRegime.effectiveRate.toFixed(1)}%</p>
              </div>
              <div className={`p-4 rounded-xl border ${results.recommended === 'NEW' ? 'bg-rose-500/10 border-rose-500/30' : 'bg-zinc-900 border-zinc-800'}`}>
                <p className="text-sm text-zinc-400 mb-1">New Regime Tax</p>
                <p className="text-2xl font-bold text-zinc-100">{formatINR(results.newRegime.totalTax)}</p>
                <p className="text-xs text-zinc-500 mt-1">Effective Rate: {results.newRegime.effectiveRate.toFixed(1)}%</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-sm font-medium text-zinc-400 mb-6">Tax vs Take Home Comparison</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} layout="vertical" margin={{ top: 0, right: 0, left: 20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#27272a" horizontal={false} />
                  <XAxis type="number" stroke="#52525b" fontSize={12} tickFormatter={(v) => `₹${v/100000}L`} />
                  <YAxis type="category" dataKey="name" stroke="#e4e4e7" fontSize={14} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '12px' }}
                    itemStyle={{ color: '#e4e4e7' }}
                    formatter={(value: number) => formatINR(value)}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px', color: '#a1a1aa' }} />
                  <Bar dataKey="TakeHome" stackId="a" fill="#10b981" name="Take Home" radius={[0, 0, 0, 4]} barSize={32} />
                  <Bar dataKey="Tax" stackId="a" fill="#fb7185" name="Tax Payable" radius={[0, 4, 4, 0]} barSize={32} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default TaxCalculator;
