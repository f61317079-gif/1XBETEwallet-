import React from 'react';
import { UserCheck, Wallet, RefreshCw, BadgePercent, ArrowRight } from 'lucide-react';

interface HowItWorksSectionProps {
  onOpenApplyModal: () => void;
}

export const HowItWorksSection: React.FC<HowItWorksSectionProps> = ({ onOpenApplyModal }) => {
  const steps = [
    {
      step: '01',
      title: 'Submit Application & KYC',
      description: 'Apply using your email or Telegram ID (@Alina_1xretailo). Official management conducts verification and issues your secure retail credentials within 30 minutes.',
      icon: UserCheck,
      highlight: 'No registration fees'
    },
    {
      step: '02',
      title: 'Setup Your Cash Float',
      description: 'Fund your initial agent float wallet via local bank transfer, mobile money, or USDT. Your float serves as liquidity to service player withdrawal requests.',
      icon: Wallet,
      highlight: '100% principal protected'
    },
    {
      step: '03',
      title: 'Confirm Deposits & Withdrawals',
      description: 'Players in your region generate deposit and withdrawal requests. Input the player ID and 6-digit confirmation code in the 1XBET wallet agent app to complete transactions.',
      icon: RefreshCw,
      highlight: 'Instant confirmation'
    },
    {
      step: '04',
      title: 'Collect Commission & Bonuses',
      description: 'Earn 2% to 5% commission on every cash-in and cash-out processed, plus revenue share on sub-affiliate referrals and eligibility for the $1,000 New Year’s Race.',
      icon: BadgePercent,
      highlight: 'Daily automated payouts'
    }
  ];

  return (
    <section id="how-it-works" className="py-16 lg:py-24 bg-[#0a1122] border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-xs font-bold uppercase tracking-wider text-[#0084ff] mb-2">
            Clear Four-Step Pathway
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            How the 1XBET Wallet Agent System Works
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            From registration to your first cashier commission in under one hour. Join an international network of over 12,000 active retail payment nodes.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="relative rounded-2xl bg-[#0d1629] border border-slate-800 p-6 flex flex-col justify-between hover:border-slate-700 transition-all group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-black text-[#0084ff] tracking-widest">
                      STEP {item.step}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-[#0084ff] group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs text-slate-400 leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800/60 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-emerald-400">
                    {item.highlight}
                  </span>
                  <span className="text-slate-600 text-xs font-mono">0{idx + 1}/04</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Fast Action Prompt */}
        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-blue-900/40 via-slate-900 to-slate-900 border border-blue-500/30 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="text-lg font-bold text-white">Ready to activate your agent territory?</h4>
            <p className="text-xs text-slate-300 mt-1">
              Managers are online 24/7 to approve applications. Contact <strong className="text-white">@Alina_1xretailo</strong> on Telegram or email <strong className="text-white">xbetcompany@gmail.com</strong>.
            </p>
          </div>
          <button
            onClick={onOpenApplyModal}
            className="px-6 py-3 bg-[#0084ff] hover:bg-[#0072de] active:scale-[0.98] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-all flex items-center gap-2 shrink-0 cursor-pointer shadow-md"
          >
            <span>Start Registration</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
