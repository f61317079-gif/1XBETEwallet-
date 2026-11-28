import React, { useState } from 'react';
import { ShieldCheck, Send, CheckCircle2, TrendingUp, DollarSign, Users, Award } from 'lucide-react';
import { sfx } from '../utils/audio';

interface HeroSectionProps {
  onOpenApplyModal: (initialContact?: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenApplyModal }) => {
  const [quickContact, setQuickContact] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickContact.trim()) return;
    sfx.playSuccessChime();
    setSubmitted(true);
    setTimeout(() => {
      onOpenApplyModal(quickContact);
      setSubmitted(false);
    }, 600);
  };

  return (
    <section id="overview" className="relative pt-8 pb-16 lg:pt-14 lg:pb-20 overflow-hidden border-b border-slate-800/80">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-[#0084ff]/10 via-transparent to-transparent pointer-events-none blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left Column: Proposition and Fast-Track Application */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Unboxed clean metadata kicker */}
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0084ff] mb-4">
              <span>Official 1XBET Affiliate Network</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-emerald-400">Cashier Agent Portal</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-amber-400 font-bold">$1,000 Race Active</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15] text-balance">
              Earn Online as a <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-[#0084ff] to-cyan-300">1XBET Wallet Agent</span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              xbetagents.com streamlines sports betting affiliate management with real-time analytics. Confirm deposit and withdrawal requests through the 1XBET wallet agent app and earn direct cash commission on every transaction.
            </p>

            {/* Quick Application Fast-track Bar */}
            <div className="mt-8 p-4 sm:p-5 rounded-xl bg-slate-900/90 border border-slate-800 shadow-xl max-w-xl">
              <div className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 flex items-center justify-between">
                <span>Start Agent Registration</span>
                <span className="text-[#0084ff] font-semibold">Immediate Review</span>
              </div>
              <form onSubmit={handleQuickSubmit} className="flex flex-col sm:flex-row gap-2.5">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={quickContact}
                    onChange={(e) => setQuickContact(e.target.value)}
                    placeholder="Enter Telegram (@username) or Email"
                    className="w-full px-4 py-3 bg-[#0a1122] text-sm text-white placeholder-slate-500 rounded-lg border border-slate-700/80 focus:border-[#0084ff] focus:outline-none focus:ring-1 focus:ring-[#0084ff] transition-all"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-3 bg-[#0084ff] hover:bg-[#0072de] active:scale-[0.98] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-all flex items-center justify-center gap-2 shrink-0 cursor-pointer shadow-md shadow-blue-500/20"
                >
                  {submitted ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-white" />
                      <span>Opening...</span>
                    </>
                  ) : (
                    <>
                      <span>Apply Now</span>
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-3 flex flex-wrap items-center justify-between text-xs text-slate-400 gap-y-1">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  No registration fee · Official retail contract
                </span>
                <span className="text-slate-400">
                  Manager: <a href="https://t.me/Alina_1xretailo" target="_blank" rel="noopener noreferrer" className="text-[#0084ff] hover:underline font-medium">@Alina_1xretailo</a>
                </span>
              </div>
            </div>

            {/* Direct Official Contact Pills & Proof */}
            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-slate-400">
              <span className="text-slate-500">Official Manager:</span>
              <a
                href="https://t.me/Alina_1xretailo"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-400 transition-colors flex items-center gap-1 text-slate-300"
              >
                Telegram: <strong className="text-white">@Alina_1xretailo</strong>
              </a>
              <span aria-hidden="true" className="text-slate-700">·</span>
              <a
                href="tel:+33753813248"
                className="hover:text-emerald-400 transition-colors flex items-center gap-1 text-slate-300"
              >
                Phone: <strong className="text-white">+33753813248</strong>
              </a>
              <span aria-hidden="true" className="text-slate-700">·</span>
              <a
                href="mailto:xbetcompany@gmail.com"
                className="hover:text-amber-400 transition-colors flex items-center gap-1 text-slate-300"
              >
                Email: <strong className="text-white">xbetcompany@gmail.com</strong>
              </a>
            </div>
          </div>

          {/* Right Column: Hero Visual Stadium & Live Analytics Frame */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-[#0c1427] shadow-2xl group">
              <img
                src="/src/assets/images/hero_stadium_platform_1792269647805.jpg"
                alt="1XBET Sports Betting Analytics Arena"
                referrerPolicy="no-referrer"
                className="w-full h-72 sm:h-84 object-cover object-center group-hover:scale-[1.02] transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070c18] via-[#070c18]/30 to-transparent" />

              {/* Floating Real-time Telemetry Card */}
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-slate-950/85 backdrop-blur-md border border-slate-800/90 shadow-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs font-bold text-white uppercase tracking-wider">Live Agent Telemetry</span>
                  </div>
                  <span className="text-[11px] font-mono text-cyan-400">24/7 Processing</span>
                </div>
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-800/80 text-center">
                  <div>
                    <div className="text-[10px] text-slate-400 uppercase">Avg Cash In</div>
                    <div className="text-sm font-bold font-mono text-white tabular-nums">+3.5%</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400 uppercase">Avg Cash Out</div>
                    <div className="text-sm font-bold font-mono text-emerald-400 tabular-nums">+2.0%</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400 uppercase">Payout Speed</div>
                    <div className="text-sm font-bold font-mono text-cyan-300 tabular-nums">&lt; 60s</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column KPI Trust Strip below hero */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 p-5 rounded-xl bg-slate-900/60 border border-slate-800/80">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0">
              <DollarSign className="w-5 h-5 text-[#0084ff]" />
            </div>
            <div>
              <div className="text-lg font-bold font-mono text-white tabular-nums">2% – 5%</div>
              <div className="text-xs text-slate-400">Cashier Commission</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <div className="text-lg font-bold font-mono text-white tabular-nums">$3,480+</div>
              <div className="text-xs text-slate-400">Avg Monthly Revenue</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shrink-0">
              <Users className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <div className="text-lg font-bold font-mono text-white tabular-nums">12,500+</div>
              <div className="text-xs text-slate-400">Global Wallet Agents</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-lg font-bold font-mono text-amber-300 tabular-nums">$1,000</div>
              <div className="text-xs text-slate-400">New Year Grand Prize</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
