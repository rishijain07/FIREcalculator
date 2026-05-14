import React, { useState, useMemo } from 'react';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { formatINR } from '../services/sipMath';
import { Wallet } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export const NetWorthTracker: React.FC = () => {
  const [assets, setAssets] = useState({
    realEstate: 5000000,
    equity: 1500000,
    mutualFunds: 2500000,
    epfPpf: 1000000,
    cash: 500000,
    gold: 800000,
  });

  const [liabilities, setLiabilities] = useState({
    homeLoan: 3500000,
    carLoan: 600000,
    personalLoan: 0,
  });

  const handleAssetChange = (field: keyof typeof assets, value: string) => {
    setAssets(prev => ({ ...prev, [field]: Number(value) || 0 }));
  };

  const handleLiabilityChange = (field: keyof typeof liabilities, value: string) => {
    setLiabilities(prev => ({ ...prev, [field]: Number(value) || 0 }));
  };

  const totalAssets = Object.values(assets).reduce((a, b) => a + b, 0);
  const totalLiabilities = Object.values(liabilities).reduce((a, b) => a + b, 0);
  const netWorth = totalAssets - totalLiabilities;

  const chartData = [
    { name: 'Real Estate', value: assets.realEstate, color: '#0ea5e9' },
    { name: 'Equity/Stocks', value: assets.equity, color: '#8b5cf6' },
    { name: 'Mutual Funds', value: assets.mutualFunds, color: '#ec4899' },
    { name: 'EPF/PPF', value: assets.epfPpf, color: '#f59e0b' },
    { name: 'Cash/Bank', value: assets.cash, color: '#10b981' },
    { name: 'Gold/Others', value: assets.gold, color: '#f43f5e' },
  ].filter(item => item.value > 0);

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 bg-violet-500/20 rounded-xl">
          <Wallet className="w-6 h-6 text-violet-400" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-zinc-100">Net Worth Tracker</h2>
          <p className="text-sm text-zinc-400">Calculate your actual wealth</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Input Section */}
        <div className="lg:col-span-5 space-y-6">
          <Card className="p-6 space-y-4">
            <h3 className="text-lg font-semibold text-zinc-200 mb-2">Assets</h3>
            <Input label="Real Estate" type="number" value={assets.realEstate || ''} onChange={(e) => handleAssetChange('realEstate', e.target.value)} prefix="₹" />
            <Input label="Equity / Stocks" type="number" value={assets.equity || ''} onChange={(e) => handleAssetChange('equity', e.target.value)} prefix="₹" />
            <Input label="Mutual Funds" type="number" value={assets.mutualFunds || ''} onChange={(e) => handleAssetChange('mutualFunds', e.target.value)} prefix="₹" />
            <Input label="EPF / PPF" type="number" value={assets.epfPpf || ''} onChange={(e) => handleAssetChange('epfPpf', e.target.value)} prefix="₹" />
            <Input label="Cash / Bank Accounts" type="number" value={assets.cash || ''} onChange={(e) => handleAssetChange('cash', e.target.value)} prefix="₹" />
            <Input label="Gold / Others" type="number" value={assets.gold || ''} onChange={(e) => handleAssetChange('gold', e.target.value)} prefix="₹" />
          </Card>

          <Card className="p-6 space-y-4">
            <h3 className="text-lg font-semibold text-zinc-200 mb-2">Liabilities</h3>
            <Input label="Home Loan" type="number" value={liabilities.homeLoan || ''} onChange={(e) => handleLiabilityChange('homeLoan', e.target.value)} prefix="₹" />
            <Input label="Car Loan" type="number" value={liabilities.carLoan || ''} onChange={(e) => handleLiabilityChange('carLoan', e.target.value)} prefix="₹" />
            <Input label="Personal Loan / Credit Cards" type="number" value={liabilities.personalLoan || ''} onChange={(e) => handleLiabilityChange('personalLoan', e.target.value)} prefix="₹" />
          </Card>
        </div>

        {/* Results Section */}
        <div className="lg:col-span-7 space-y-6">
          <Card className="p-8 bg-gradient-to-br from-violet-900/40 to-zinc-900 border-violet-500/20 text-center flex flex-col items-center justify-center">
            <p className="text-sm font-medium text-zinc-400 mb-2 uppercase tracking-wider">Total Net Worth</p>
            <h3 className="text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-cyan-400">
              {formatINR(netWorth)}
            </h3>

            <div className="w-full flex justify-between mt-8 pt-8 border-t border-zinc-800/50">
              <div className="text-center">
                <p className="text-xs text-zinc-500 mb-1">Total Assets</p>
                <p className="text-xl font-bold text-emerald-400">{formatINR(totalAssets)}</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-zinc-500 mb-1">Total Liabilities</p>
                <p className="text-xl font-bold text-rose-400">{formatINR(totalLiabilities)}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-sm font-medium text-zinc-400 mb-6">Asset Allocation</h3>
            {totalAssets > 0 ? (
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={110}
                      paddingAngle={5}
                      dataKey="value"
                      stroke="none"
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '12px' }}
                      itemStyle={{ color: '#e4e4e7' }}
                      formatter={(value: number) => formatINR(value)}
                    />
                    <Legend
                      verticalAlign="bottom"
                      height={36}
                      wrapperStyle={{ fontSize: '12px', paddingTop: '20px' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-72 flex items-center justify-center text-zinc-500 text-sm">
                Add assets to see allocation
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default NetWorthTracker;
