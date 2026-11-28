import React from 'react';

interface FooterProps {
  onOpenApplyModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenApplyModal }) => {
  return (
    <footer className="bg-[#050914] border-t border-slate-900 py-12 text-xs text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-900">
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <span className="flex items-center justify-center w-7 h-7 rounded bg-[#0084ff] text-white font-extrabold text-xs tracking-tighter">
              1X
            </span>
            <span className="text-white font-bold text-base tracking-tight">
              xbet<span className="text-[#0084ff]">agents</span>.com
            </span>
            <span className="text-slate-600 text-xs">·</span>
            <span className="text-slate-500 text-xs">Official Partner Portal</span>
          </div>

          {/* Nav mirrors */}
          <div className="flex flex-wrap items-center gap-6 text-xs text-slate-400">
            <a href="#overview" className="hover:text-white transition-colors">Overview</a>
            <a href="#commission-dashboard" className="text-emerald-400 hover:text-emerald-300 transition-colors font-medium">Commission Dashboard</a>
            <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
            <a href="#agent-simulator" className="hover:text-white transition-colors">Agent App &amp; Simulator</a>
            <a href="#calculator" className="hover:text-white transition-colors">Commission Calculator</a>
            <a href="#new-year-race" className="hover:text-white transition-colors">New Year&apos;s Race</a>
            <a href="#contacts" className="hover:text-white transition-colors">Contacts</a>
          </div>

          {/* Action */}
          <div>
            <button
              onClick={onOpenApplyModal}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg font-semibold text-xs transition-colors cursor-pointer"
            >
              Apply as Agent
            </button>
          </div>
        </div>

        {/* Legal & Contacts Bar */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>
            Official Contacts: Telegram <a href="https://t.me/Alina_1xretailo" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:underline">@Alina_1xretailo</a> · Phone: <a href="tel:+33753813248" className="text-slate-400 hover:underline">+33753813248</a> · Email: <a href="mailto:xbetcompany@gmail.com" className="text-slate-400 hover:underline">xbetcompany@gmail.com</a>
          </div>
          <div>
            &copy; {new Date().getFullYear()} xbetagents.com. All rights reserved. 18+ Responsible Retail Gaming.
          </div>
        </div>
      </div>
    </footer>
  );
};
