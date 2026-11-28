import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface HeaderProps {
  onOpenApplyModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenApplyModal }) => {
  return (
    <header className="sticky top-0 z-40 bg-[#070c18]/90 backdrop-blur-md border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-8">
        {/* Zone 1: Single Brand wordmark element */}
        <a href="#overview" className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 group">
          <span className="flex items-center justify-center w-8 h-8 rounded bg-[#0084ff] text-white font-extrabold text-sm tracking-tighter shadow-sm group-hover:bg-[#0070db] transition-colors">
            1X
          </span>
          <span className="text-white font-extrabold tracking-tight">
            xbet<span className="text-[#0084ff]">agents</span><span className="text-slate-400 font-normal text-xs">.com</span>
          </span>
        </a>

        {/* Zone 2: 4–5 single-line clean nav links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-300">
          <a href="#overview" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
            Overview
          </a>
          <a href="#how-it-works" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
            How It Works
          </a>
          <a href="#commission-dashboard" className="hover:text-white transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Commission Dashboard
          </a>
          <a href="#agent-simulator" className="hover:text-white transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 text-[#0084ff]">
            Agent App & Simulator
          </a>
          <a href="#calculator" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
            Calculator
          </a>
          <a href="#new-year-race" className="hover:text-white transition-colors whitespace-nowrap shrink-0 text-amber-400 hover:text-amber-300">
            New Year Race
          </a>
          <a href="#contacts" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
            Official Contacts
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onOpenApplyModal}
            className="flex items-center gap-1.5 px-4.5 py-2.5 text-xs font-bold text-white bg-[#0084ff] hover:bg-[#0072de] active:scale-[0.98] rounded-md transition-all shadow-sm whitespace-nowrap shrink-0 uppercase tracking-wider"
          >
            <span>Become an Agent</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
};
