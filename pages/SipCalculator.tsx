import React, { useState, useMemo } from 'react';
import { Card } from '../components/ui/Card';
import { Slider } from '../components/ui/Slider';
import { calculateSIP, formatINR } from '../services/sipMath';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, Info } from 'lucide-react';

export const SipCalculator: React.FC = () => {
  const [monthlyInvestment, setMonthlyInvestment] = useState(10000);
  const [expectedReturn, setExpectedReturn] = useState(12);
  const [duration, setDuration] = useState(10);
  const [stepUp, setStepUp] = useState(0);

  const results = useMemo(() =>
    calculateSIP(monthlyInvestment, expectedReturn, duration, stepUp),
  [monthlyInvestment, expectedReturn, duration, stepUp]);

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 bg-cyan-500/20 rounded-xl">
          <TrendingUp className="w-6 h-6 text-cyan-400" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-zinc-100">SIP Calculator</h2>
          <p className="text-sm text-zinc-400">Project your mutual fund returns</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Input Section */}
        <Card className="p-6 lg:col-span-5 space-y-8">
          <Slider
            label="Monthly Investment"
            value={monthlyInvestment}
            min={500}
            max={100000}
            step={500}
            onChange={(e) => setMonthlyInvestment(Number(e.target.value))}
            formatValue={(v) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(v)}
          />

          <Slider
            label="Expected Return Rate (p.a)"
            value={expectedReturn}
            min={1}
            max={30}
            step={0.5}
            onChange={(e) => setExpectedReturn(Number(e.target.value))}
            formatValue={(v) => `${v}%`}
          />

          <Slider
            label="Time Period"
            value={duration}
            min={1}
            max={40}
            step={1}
            onChange={(e) => setDuration(Number(e.target.value))}
            formatValue={(v) => `${v} Yr${v > 1 ? 's' : ''}`}
          />

          <Slider
            label="Annual Step-Up"
            value={stepUp}
            min={0}
            max={20}
            step={1}
            onChange={(e) => setStepUp(Number(e.target.value))}
            formatValue={(v) => `${v}%`}
          />
        </Card>

        {/* Results Section */}
        <div className="lg:col-span-7 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <Card className="p-5 flex flex-col gap-1 border-t-4 border-t-cyan-500">
              <span className="text-sm font-medium text-zinc-400">Invested Amount</span>
              <span className="text-2xl font-bold text-zinc-100">{formatINR(results.totalInvested)}</span>
            </Card>
            <Card className="p-5 flex flex-col gap-1 border-t-4 border-t-emerald-500">
              <span className="text-sm font-medium text-zinc-400">Est. Returns</span>
              <span className="text-2xl font-bold text-emerald-400">{formatINR(results.estimatedReturns)}</span>
            </Card>
          </div>

          <Card className="p-6 bg-gradient-to-br from-zinc-900/80 to-zinc-900 border-zinc-800/80">
            <div className="flex justify-between items-end mb-6">
              <div>
                <p className="text-sm font-medium text-zinc-400 mb-1">Total Value</p>
                <h3 className="text-4xl font-black bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
                  {formatINR(results.maturityValue)}
                </h3>
              </div>
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={results.chartData} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorWealth" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorInvested" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3f3f46" stopOpacity={0.5}/>
                      <stop offset="95%" stopColor="#3f3f46" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '12px' }}
                    itemStyle={{ color: '#e4e4e7' }}
                    formatter={(value: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value)}
                    labelFormatter={(label) => `Year ${label}`}
                  />
                  <XAxis dataKey="year" stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis hide domain={['auto', 'auto']} />
                  <Area type="monotone" dataKey="invested" stroke="#71717a" fillOpacity={1} fill="url(#colorInvested)" name="Invested" />
                  <Area type="monotone" dataKey="wealth" stroke="#06b6d4" strokeWidth={3} fillOpacity={1} fill="url(#colorWealth)" name="Total Value" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {duration > 15 && (
            <div className="flex items-start gap-3 p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-200">
              <Info className="w-5 h-5 shrink-0 mt-0.5" />
              <p className="text-sm">
                Most of your wealth growth comes from compounding in the later years. Extending your investment by just 5 more years could significantly increase your corpus!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SipCalculator;
