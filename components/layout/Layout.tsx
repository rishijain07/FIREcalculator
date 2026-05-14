import React from 'react';
import { Sidebar } from './Sidebar';
import { BottomNav } from './BottomNav';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="flex h-screen bg-zinc-950 text-zinc-200 font-sans selection:bg-cyan-500/30 overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto pb-24 md:pb-8 relative scroll-smooth">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cyan-900/10 via-zinc-950 to-zinc-950 pointer-events-none" />
        <div className="container mx-auto max-w-6xl p-4 md:p-8 relative">
          {children}
        </div>
      </main>
      <BottomNav />
    </div>
  );
};
