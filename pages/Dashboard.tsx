import React from 'react';
import { Card } from '../components/ui/Card';
import { NavLink } from 'react-router-dom';
import { TrendingUp, Calculator, Receipt, Wallet, Flame, ArrowRight, ShieldCheck, Activity } from 'lucide-react';
import { formatINR } from '../services/sipMath';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';

const mockChartData = [
  { val: 10 }, { val: 25 }, { val: 20 }, { val: 40 }, { val: 35 }, { val: 55 }, { val: 60 }
];

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* Hero / Welcome */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-zinc-100 mb-2">Financial Overview</h1>
          <p className="text-zinc-400">Track, calculate, and plan your financial future.</p>
        </div>
        <div className="flex items-center gap-2 bg-emerald-500/10 text-emerald-400 px-4 py-2 rounded-full border border-emerald-500/20">
          <ShieldCheck className="w-5 h-5" />
          <span className="text-sm font-medium">Financial Health: Good</span>
        </div>
      </div>

      {/* Main Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 bg-gradient-to-br from-zinc-900 to-zinc-900/50 border-cyan-500/20 relative overflow-hidden group">
          <div className="relative z-10">
            <p className="text-sm font-medium text-zinc-400 mb-1">Est. Net Worth</p>
            <h3 className="text-3xl font-black text-zinc-100 mb-4">{formatINR(12500000)}</h3>
            <div className="flex items-center gap-2 text-emerald-400 text-sm font-medium">
              <Activity className="w-4 h-4" />
              <span>+12.5% this year</span>
            </div>
          </div>
          <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/20 transition-all duration-500"></div>
        </Card>

        <Card className="p-6 relative overflow-hidden group">
           <div className="relative z-10">
            <p className="text-sm font-medium text-zinc-400 mb-1">Active SIPs</p>
            <h3 className="text-3xl font-black text-zinc-100 mb-4">{formatINR(45000)}<span className="text-sm text-zinc-500 font-normal">/mo</span></h3>
            <div className="h-10 w-full opacity-50">
               <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockChartData}>
                  <Area type="monotone" dataKey="val" stroke="#0ea5e9" fill="#0ea5e9" fillOpacity={0.2} strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Card>

        <Card className="p-6 relative overflow-hidden group">
           <div className="relative z-10">
            <p className="text-sm font-medium text-zinc-400 mb-1">FIRE Progress</p>
            <h3 className="text-3xl font-black text-zinc-100 mb-4">25%</h3>
            <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden mt-6">
              <div className="h-full bg-gradient-to-r from-orange-400 to-red-500 w-1/4 rounded-full"></div>
            </div>
          </div>
        </Card>
      </div>

      {/* Quick Access Grid */}
      <div>
        <h2 className="text-xl font-bold text-zinc-100 mb-4">Quick Calculators</h2>
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <NavLink to="/sip" className="group block">
            <Card className="p-5 flex flex-col items-center justify-center text-center gap-3 h-full hover:border-cyan-500/50 hover:bg-zinc-800/50 transition-all">
              <div className="w-12 h-12 rounded-full bg-cyan-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <TrendingUp className="w-6 h-6 text-cyan-400" />
              </div>
              <div>
                <h4 className="font-semibold text-zinc-200">SIP Returns</h4>
                <p className="text-xs text-zinc-500 mt-1">Growth projection</p>
              </div>
            </Card>
          </NavLink>

          <NavLink to="/emi" className="group block">
            <Card className="p-5 flex flex-col items-center justify-center text-center gap-3 h-full hover:border-blue-500/50 hover:bg-zinc-800/50 transition-all">
              <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Calculator className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <h4 className="font-semibold text-zinc-200">EMI</h4>
                <p className="text-xs text-zinc-500 mt-1">Loan planning</p>
              </div>
            </Card>
          </NavLink>

          <NavLink to="/tax" className="group block">
            <Card className="p-5 flex flex-col items-center justify-center text-center gap-3 h-full hover:border-rose-500/50 hover:bg-zinc-800/50 transition-all">
              <div className="w-12 h-12 rounded-full bg-rose-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Receipt className="w-6 h-6 text-rose-400" />
              </div>
              <div>
                <h4 className="font-semibold text-zinc-200">Income Tax</h4>
                <p className="text-xs text-zinc-500 mt-1">Old vs New regime</p>
              </div>
            </Card>
          </NavLink>

          <NavLink to="/net-worth" className="group block">
            <Card className="p-5 flex flex-col items-center justify-center text-center gap-3 h-full hover:border-violet-500/50 hover:bg-zinc-800/50 transition-all">
              <div className="w-12 h-12 rounded-full bg-violet-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Wallet className="w-6 h-6 text-violet-400" />
              </div>
              <div>
                <h4 className="font-semibold text-zinc-200">Net Worth</h4>
                <p className="text-xs text-zinc-500 mt-1">Asset allocation</p>
              </div>
            </Card>
          </NavLink>

          <NavLink to="/fire" className="group block col-span-2 lg:col-span-1">
            <Card className="p-5 flex flex-col items-center justify-center text-center gap-3 h-full hover:border-orange-500/50 hover:bg-zinc-800/50 transition-all border-orange-500/20 bg-orange-500/5">
              <div className="w-12 h-12 rounded-full bg-orange-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Flame className="w-6 h-6 text-orange-400" />
              </div>
              <div>
                <h4 className="font-semibold text-zinc-200">FIRE Calc</h4>
                <p className="text-xs text-zinc-500 mt-1">Retirement target</p>
              </div>
            </Card>
          </NavLink>
        </div>
      </div>

      {/* Recent Activity / Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-zinc-100">Smart Insights</h3>
            <Activity className="w-5 h-5 text-emerald-500" />
          </div>
          <div className="space-y-4">
             <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800">
               <h4 className="font-medium text-sm text-zinc-200 mb-1">Tax Saving Opportunity</h4>
               <p className="text-xs text-zinc-400">Switching to the New Tax Regime could save you approximately ₹45,000 this year based on your salary profile.</p>
             </div>
             <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800">
               <h4 className="font-medium text-sm text-zinc-200 mb-1">Prepayment Benefit</h4>
               <p className="text-xs text-zinc-400">Paying an extra ₹5,000 towards your EMI monthly will reduce your home loan tenure by 2.5 years.</p>
             </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-zinc-100">Recent Calculations</h3>
            <span className="text-xs text-zinc-500">Auto-saved</span>
          </div>
          <div className="space-y-3">
             <div className="flex items-center justify-between p-3 rounded-lg hover:bg-zinc-800/50 transition-colors cursor-pointer group">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-cyan-500/10 rounded-lg text-cyan-400"><TrendingUp className="w-4 h-4" /></div>
                  <div>
                    <p className="text-sm font-medium text-zinc-200 group-hover:text-cyan-400 transition-colors">SIP Projection</p>
                    <p className="text-xs text-zinc-500">₹15k/mo for 10 yrs</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-cyan-400 transition-colors" />
             </div>

             <div className="flex items-center justify-between p-3 rounded-lg hover:bg-zinc-800/50 transition-colors cursor-pointer group">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-rose-500/10 rounded-lg text-rose-400"><Receipt className="w-4 h-4" /></div>
                  <div>
                    <p className="text-sm font-medium text-zinc-200 group-hover:text-rose-400 transition-colors">Tax Estimate FY25</p>
                    <p className="text-xs text-zinc-500">New Regime Better</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-rose-400 transition-colors" />
             </div>

             <div className="flex items-center justify-between p-3 rounded-lg hover:bg-zinc-800/50 transition-colors cursor-pointer group">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-orange-500/10 rounded-lg text-orange-400"><Flame className="w-4 h-4" /></div>
                  <div>
                    <p className="text-sm font-medium text-zinc-200 group-hover:text-orange-400 transition-colors">FIRE Target</p>
                    <p className="text-xs text-zinc-500">₹4.5Cr Goal</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-orange-400 transition-colors" />
             </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
