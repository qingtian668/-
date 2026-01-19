
import React from 'react';
import { MoveType } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeMove: MoveType | 'Dashboard';
  onNavigate: (move: MoveType | 'Dashboard') => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeMove, onNavigate }) => {
  const navItems = [
    { label: '总览', value: 'Dashboard', icon: '♟️' },
    { label: MoveType.KNOW_YOURSELF, value: MoveType.KNOW_YOURSELF, icon: '👁️' },
    { label: MoveType.REASONING, value: MoveType.REASONING, icon: '🧠' },
    { label: MoveType.TEAM_BUILDING, value: MoveType.TEAM_BUILDING, icon: '🤝' },
    { label: MoveType.SCALING, value: MoveType.SCALING, icon: '🚀' },
    { label: MoveType.POWER_PLAYS, value: MoveType.POWER_PLAYS, icon: '👑' },
  ];

  return (
    <div className="flex h-screen bg-stone-50">
      {/* Sidebar */}
      <aside className="w-64 bg-stone-900 text-stone-200 flex flex-col shadow-xl">
        <div className="p-6 border-b border-stone-800">
          <h1 className="text-xl font-bold text-white uppercase tracking-widest">战略大师</h1>
          <p className="text-xs text-stone-500 font-semibold mt-1">商业战略决策中心</p>
        </div>
        <nav className="flex-1 mt-6">
          {navItems.map((item) => (
            <button
              key={item.value}
              onClick={() => onNavigate(item.value as any)}
              className={`w-full text-left px-6 py-4 flex items-center gap-3 transition-colors ${
                activeMove === item.value 
                  ? 'bg-red-700 text-white border-r-4 border-white' 
                  : 'hover:bg-stone-800'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="font-medium text-sm">{item.label}</span>
            </button>
          ))}
        </nav>
        <div className="p-6 border-t border-stone-800">
          <div className="flex items-center gap-3 text-stone-400 text-sm">
            <div className="w-8 h-8 rounded-full bg-red-800 flex items-center justify-center text-white font-bold">创始人</div>
            <div>
              <p className="font-bold text-stone-200">商业领袖</p>
              <p className="text-xs">首席远见者</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white border-b border-stone-200 h-16 flex items-center px-8 sticky top-0 z-10 justify-between">
          <div className="flex items-center gap-4">
            <span className="text-stone-400 font-medium">/ {activeMove === 'Dashboard' ? '总览界面' : activeMove}</span>
          </div>
          <div className="flex items-center gap-6">
             <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-stone-500 uppercase">现金储备:</span>
                <span className="text-sm font-bold text-green-600">¥31,500,200</span>
             </div>
             <button className="bg-stone-100 hover:bg-stone-200 p-2 rounded-full transition-colors">
               🔔
             </button>
          </div>
        </header>
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
};
