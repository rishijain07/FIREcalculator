import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, TrendingUp, Calculator, Receipt, Wallet, Flame } from 'lucide-react';
import { cn } from '../../utils/cn';

const navItems = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'SIP Calculator', path: '/sip', icon: TrendingUp },
  { name: 'EMI Calculator', path: '/emi', icon: Calculator },
  { name: 'Income Tax', path: '/tax', icon: Receipt },
  { name: 'Net Worth', path: '/net-worth', icon: Wallet },
  { name: 'FIRE Calc', path: '/fire', icon: Flame },
];

export const Sidebar: React.FC = () => {
  return (
    <aside className="hidden md:flex flex-col w-64 bg-zinc-900 border-r border-zinc-800 h-screen sticky top-0 left-0 p-4 shrink-0">
      <div className="flex items-center gap-3 mb-8 px-2">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shrink-0">
          <TrendingUp className="w-5 h-5 text-white" />
        </div>
        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-zinc-100 to-zinc-400">
          FinDash
        </h1>
      </div>

      <nav className="flex flex-col gap-1 flex-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group',
                isActive
                  ? 'bg-zinc-800 text-cyan-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
              )
            }
          >
            <item.icon className="w-5 h-5 shrink-0" />
            <span className="font-medium text-sm">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto pt-4 border-t border-zinc-800">
        <div className="px-3 py-2">
          <p className="text-xs text-zinc-500">Real Life FIRE Calculator</p>
        </div>
      </div>
    </aside>
  );
};
