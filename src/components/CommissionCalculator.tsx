import React, { useState } from 'react';
import { Calculator, ArrowRight, ShieldCheck, DollarSign } from 'lucide-react';
import { sfx } from '../utils/audio';

interface CommissionCalculatorProps {
  onOpenApplyModal: () => void;
}

export const CommissionCalculator: React.FC<CommissionCalculatorProps> = ({ onOpenApplyModal }) => {
  const [currency, setCurrency] = useState<'USD' | 'EUR' | 'NGN' | 'XAF'>('USD');
  const [dailyDepositVolume, setDailyDepositVolume] = useState<number>(3000);
  const [dailyWithdrawalVolume, setDailyWithdrawalVolume] = useState<number>(2000);
  const [agentTier, setAgentTier] = useState<'standard' | 'gold' | 'super'>('gold');
  const [subAffiliates, setSubAffiliates] = useState<number>(10);

  const currencySymbols: Record<string, string> = {
    USD: '$',
    EUR: '€',
    NGN: '₦',
    XAF: 'FCFA'
  };

  // Commission rates by tier
  const tierRates = {
    standard: { inRate: 0.025, outRate: 0.015, name: 'Standard Agent' },
    gold: { inRate: 0.035, outRate: 0.02, name: 'Gold Agent (High Volume)' },
    super: { inRate: 0.045, outRate: 0.025, name: 'Super Retail Node' }
  };

  const selectedTier = tierRates[agentTier];

  // Daily commission from turnover
  const dailyInCommission = dailyDepositVolume * selectedTier.inRate;
  const dailyOutCommission = dailyWithdrawalVolume * selectedTier.outRate;
  const dailySubCommission = subAffiliates * 4.5; // ~$4.50 avg daily revshare per active referral

  const totalDailyCommission = dailyInCommission + dailyOutCommission + dailySubCommission;
  const totalMonthlyCommission = totalDailyCommission * 30;
  const projectedRacePoints = Math.round((dailyDepositVolume + dailyWithdrawalVolume) / 25 * 30);

  const sym = currencySymbols[currency];

  return (
    <section id="calculator" className="py-16 lg:py-24 bg-[#070c18] border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0084ff] mb-2">
            <Calculator className="w-4 h-4 text-[#0084ff]" />
            <span>Interactive Profit Estimator</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Calculate Your Agent Earnings &amp; Commissions
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            Adjust your expected daily customer deposit and payout volumes to see your projected daily, monthly, and New Year&apos;s Race rewards.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Input Controls */}
          <div className="lg:col-span-7 bg-[#0c1426] rounded-2xl border border-slate-800 p-6 sm:p-8 shadow-xl flex flex-col justify-between">
            <div className="space-y-6">
              {/* Currency Selector */}
              <div>
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2">
                  Operating Currency
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {(['USD', 'EUR', 'NGN', 'XAF'] as const).map((c) => (
                    <button
                      key={c}
                      onClick={() => { sfx.playClick(); setCurrency(c); }}
                      className={`py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                        currency === c
                          ? 'bg-[#0084ff] text-white shadow-sm'
                          : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                      }`}
                    >
                      {c} ({currencySymbols[c]})
                    </button>
                  ))}
                </div>
              </div>

              {/* Tier Selection */}
              <div>
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2">
                  Agent Commission Level
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => { sfx.playClick(); setAgentTier('standard'); }}
                    className={`p-3 rounded-xl text-left border transition-all ${
                      agentTier === 'standard'
                        ? 'border-[#0084ff] bg-blue-950/30'
                        : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                    }`}
                  >
                    <div className="text-xs font-bold text-white">Standard</div>
                    <div className="text-[11px] text-slate-400">2.5% In / 1.5% Out</div>
                  </button>

                  <button
                    onClick={() => { sfx.playClick(); setAgentTier('gold'); }}
                    className={`p-3 rounded-xl text-left border transition-all relative ${
                      agentTier === 'gold'
                        ? 'border-amber-400 bg-amber-950/30'
                        : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                    }`}
                  >
                    <div className="text-xs font-bold text-amber-300">Gold Agent</div>
                    <div className="text-[11px] text-slate-400">3.5% In / 2.0% Out</div>
                  </button>

                  <button
                    onClick={() => { sfx.playClick(); setAgentTier('super'); }}
                    className={`p-3 rounded-xl text-left border transition-all ${
                      agentTier === 'super'
                        ? 'border-cyan-400 bg-cyan-950/30'
                        : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                    }`}
                  >
                    <div className="text-xs font-bold text-cyan-300">Super Node</div>
                    <div className="text-[11px] text-slate-400">4.5% In / 2.5% Out</div>
                  </button>
                </div>
              </div>

              {/* Slider 1: Daily Deposit Volume */}
              <div>
                <div className="flex justify-between items-center text-xs font-semibold mb-2">
                  <span className="text-slate-300">Daily Customer Deposits Processed</span>
                  <span className="font-mono text-white font-bold tabular-nums">
                    {sym}{dailyDepositVolume.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min={500}
                  max={25000}
                  step={500}
                  value={dailyDepositVolume}
                  onChange={(e) => setDailyDepositVolume(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#0084ff]"
                />
                <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                  <span>{sym}500 / day</span>
                  <span>{sym}25,000 / day</span>
                </div>
              </div>

              {/* Slider 2: Daily Withdrawal Volume */}
              <div>
                <div className="flex justify-between items-center text-xs font-semibold mb-2">
                  <span className="text-slate-300">Daily Customer Payouts Disbursed</span>
                  <span className="font-mono text-white font-bold tabular-nums">
                    {sym}{dailyWithdrawalVolume.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min={500}
                  max={20000}
                  step={500}
                  value={dailyWithdrawalVolume}
                  onChange={(e) => setDailyWithdrawalVolume(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#0084ff]"
                />
                <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                  <span>{sym}500 / day</span>
                  <span>{sym}20,000 / day</span>
                </div>
              </div>

              {/* Slider 3: Sub-Affiliates / Referred Bettors */}
              <div>
                <div className="flex justify-between items-center text-xs font-semibold mb-2">
                  <span className="text-slate-300">Active Referred Players / Sub-Affiliates</span>
                  <span className="font-mono text-cyan-300 font-bold tabular-nums">
                    {subAffiliates} Players
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={50}
                  step={1}
                  value={subAffiliates}
                  onChange={(e) => setSubAffiliates(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                />
                <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                  <span>0 players</span>
                  <span>50 active bettors</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 text-xs text-slate-400 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Commissions are credited in real time and settled daily with no hold periods.</span>
            </div>
          </div>

          {/* Right: Projected Yield Card */}
          <div className="lg:col-span-5 bg-gradient-to-b from-[#0e172e] to-[#0a1122] rounded-2xl border-2 border-slate-800 p-6 sm:p-8 shadow-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Projected Revenue Breakdown
                </span>
                <span className="text-xs font-mono text-emerald-400">Net Profit</span>
              </div>

              {/* Monthly Hero Number */}
              <div className="mb-6 p-5 rounded-xl bg-slate-900/90 border border-slate-800/90 text-center">
                <div className="text-xs text-slate-400 uppercase tracking-wider mb-1">
                  Estimated Monthly Net Earnings
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold font-mono text-emerald-400 tabular-nums">
                  {sym}{totalMonthlyCommission.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
                <div className="text-[11px] text-slate-500 mt-1">
                  Approx. {sym}{(totalMonthlyCommission * 12).toLocaleString()} per annum
                </div>
              </div>

              {/* Detailed Breakdown Rows */}
              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between p-3 rounded-lg bg-slate-900/60 border border-slate-800">
                  <span className="text-slate-300">Daily Deposit Commission</span>
                  <span className="font-mono text-white font-bold tabular-nums">
                    +{sym}{dailyInCommission.toFixed(2)}
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-slate-900/60 border border-slate-800">
                  <span className="text-slate-300">Daily Withdrawal Commission</span>
                  <span className="font-mono text-white font-bold tabular-nums">
                    +{sym}{dailyOutCommission.toFixed(2)}
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-slate-900/60 border border-slate-800">
                  <span className="text-slate-300">Player RevShare Pass-through</span>
                  <span className="font-mono text-cyan-300 font-bold tabular-nums">
                    +{sym}{dailySubCommission.toFixed(2)}
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-amber-950/30 border border-amber-500/30">
                  <span className="text-amber-300">New Year&apos;s Race Sprint Points</span>
                  <span className="font-mono text-amber-400 font-bold tabular-nums">
                    +{projectedRacePoints.toLocaleString()} pts / mo
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-800">
              <button
                onClick={onOpenApplyModal}
                className="w-full py-3.5 bg-[#0084ff] hover:bg-[#0072de] active:scale-[0.98] text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-blue-500/20"
              >
                <span>Lock In This Agent Tier</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
