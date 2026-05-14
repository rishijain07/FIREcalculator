import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, TrendingUp, Calculator, Receipt, Wallet, Flame } from 'lucide-react';
import { cn } from '../../utils/cn';

const navItems = [
  { name: 'Dash', path: '/', icon: LayoutDashboard },
  { name: 'SIP', path: '/sip', icon: TrendingUp },
  { name: 'EMI', path: '/emi', icon: Calculator },
  { name: 'Tax', path: '/tax', icon: Receipt },
  { name: 'Worth', path: '/net-worth', icon: Wallet },
  { name: 'FIRE', path: '/fire', icon: Flame },
];

export const BottomNav: React.FC = () => {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full bg-zinc-900/90 backdrop-blur-xl border-t border-zinc-800 pb-safe z-50">
      <div className="flex items-center justify-around p-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                'flex flex-col items-center gap-1 p-2 rounded-xl min-w-[3.5rem] transition-all',
                isActive ? 'text-cyan-400' : 'text-zinc-500 hover:text-zinc-300'
              )
            }
          >
            <item.icon className={cn('w-5 h-5', ({ isActive }: any) => isActive && 'animate-pulse')} />
            <span className="text-[10px] font-medium tracking-wide">{item.name}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};
