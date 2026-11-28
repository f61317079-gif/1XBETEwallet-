import React, { useState } from 'react';
import { Trophy, Flame, Sparkles, Send, CheckCircle2 } from 'lucide-react';
import { LeaderboardEntry } from '../types';
import { sfx } from '../utils/audio';

const INITIAL_LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, agentName: 'GoldenFalcon_Retail', country: 'Nigeria', countryFlag: '🇳🇬', volumeProcessed: 48950, points: 1958, currentPrize: '$1,000 Cash' },
  { rank: 2, agentName: 'Safari_Pay_Agent', country: 'Kenya', countryFlag: '🇰🇪', volumeProcessed: 42100, points: 1684, currentPrize: '$500 Cash' },
  { rank: 3, agentName: 'Rio_BetExpress', country: 'Brazil', countryFlag: '🇧🇷', volumeProcessed: 37400, points: 1496, currentPrize: '$250 Cash' },
  { rank: 4, agentName: 'Douala_ExpressCash', country: 'Cameroon', countryFlag: '🇨🇲', volumeProcessed: 29800, points: 1192, currentPrize: '$100 Bonus' },
  { rank: 5, agentName: 'Lagos_DirectWallet', country: 'Nigeria', countryFlag: '🇳🇬', volumeProcessed: 26500, points: 1060, currentPrize: '$100 Bonus' },
  { rank: 6, agentName: 'Accra_SpeedPay', country: 'Ghana', countryFlag: '🇬🇭', volumeProcessed: 23100, points: 924, currentPrize: '$50 Bonus' },
];

interface NewYearRaceSectionProps {
  onOpenApplyModal: () => void;
}

export const NewYearRaceSection: React.FC<NewYearRaceSectionProps> = ({ onOpenApplyModal }) => {
  const [leaderboard] = useState<LeaderboardEntry[]>(INITIAL_LEADERBOARD);
  const [joinedRace, setJoinedRace] = useState(false);
  const [agentHandle, setAgentHandle] = useState('');

  const handleJoinRace = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agentHandle.trim()) return;
    sfx.playLevelUpFanfare();
    setJoinedRace(true);
  };

  return (
    <section id="new-year-race" className="py-16 lg:py-24 bg-[#0a1020] border-b border-slate-800/80 relative overflow-hidden">
      {/* Decorative gradient glow */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-amber-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-blue-500/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Official 1XBET Seasonal Campaign</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-emerald-400">Limited Promotion</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Join the <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-200">New Year&apos;s Race</span> &amp; Win Up to $1,000!
            </h2>
            <p className="mt-3 text-slate-300 max-w-2xl text-sm sm:text-base">
              Process customer deposits and withdrawals via the 1XBET wallet agent app during the tournament window. Top performing agents receive direct cash bonuses up to $1,000 into their agent master wallet!
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="https://t.me/Alina_1xretailo"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-lg bg-blue-600/20 border border-blue-500/40 text-blue-300 hover:text-white hover:bg-blue-600/30 text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5"
            >
              <span>Ask Manager on Telegram</span>
              <Send className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Banner & Race Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Visual Banner */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="rounded-2xl overflow-hidden border border-amber-500/30 bg-[#0d1629] shadow-2xl relative flex-1 flex flex-col">
              <div className="relative h-64 sm:h-72 w-full overflow-hidden">
                <img
                  src="/src/assets/images/new_year_race_promo_1792269647768.jpg"
                  alt="1XBET New Year Race Tournament $1000 Prize"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1629] via-[#0d1629]/20 to-transparent" />
                <div className="absolute top-4 right-4 bg-amber-500 text-slate-950 font-black text-xs uppercase px-2.5 py-1 rounded-md shadow-lg flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5" />
                  $1,000 Grand Prize
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Race Mechanics &amp; Multipliers</h3>
                  <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                    Every deposit and withdrawal confirmed through the official agent app earns sprint points on the real-time leaderboard.
                  </p>

                  <div className="space-y-2.5 text-xs text-slate-300">
                    <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
                      <span>Every $50 Processed</span>
                      <strong className="text-amber-400 font-mono">+2 Sprint Points</strong>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
                      <span>99%+ Fast Approval Rate (&lt;60s)</span>
                      <strong className="text-emerald-400 font-mono">+100 Daily Bonus</strong>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
                      <span>Sub-Agent Team Turnover</span>
                      <strong className="text-blue-400 font-mono">+5% Point Pass-Through</strong>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/80">
                  <p className="text-[11px] text-slate-500 italic">
                    *The promotion is limited. Ask official manager @Alina_1xretailo (+33753813248) for complete terms and registration.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Live Leaderboard Standings */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="rounded-2xl border border-slate-800 bg-[#0d1629] p-6 flex-1 flex flex-col justify-between shadow-xl">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-amber-400" />
                    <h3 className="text-lg font-bold text-white">Current Race Leaderboard</h3>
                  </div>
                  <div className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Live Standings</span>
                  </div>
                </div>

                {/* Leaderboard Table */}
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="text-slate-400 border-b border-slate-800/60">
                        <th className="pb-3 font-semibold">Rank</th>
                        <th className="pb-3 font-semibold">Agent Node</th>
                        <th className="pb-3 font-semibold">Country</th>
                        <th className="pb-3 font-semibold text-right">Volume</th>
                        <th className="pb-3 font-semibold text-right">Sprint Points</th>
                        <th className="pb-3 font-semibold text-right">Prize</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/40">
                      {leaderboard.map((agent) => (
                        <tr key={agent.rank} className="hover:bg-slate-800/30 transition-colors">
                          <td className="py-3 font-bold font-mono">
                            {agent.rank === 1 && <span className="text-amber-400">🥇 1</span>}
                            {agent.rank === 2 && <span className="text-slate-300">🥈 2</span>}
                            {agent.rank === 3 && <span className="text-amber-600">🥉 3</span>}
                            {agent.rank > 3 && <span className="text-slate-500">{agent.rank}</span>}
                          </td>
                          <td className="py-3 font-medium text-white">{agent.agentName}</td>
                          <td className="py-3 text-slate-400">
                            <span className="mr-1">{agent.countryFlag}</span> {agent.country}
                          </td>
                          <td className="py-3 text-right font-mono text-slate-300 tabular-nums">
                            ${agent.volumeProcessed.toLocaleString()}
                          </td>
                          <td className="py-3 text-right font-mono text-amber-400 font-bold tabular-nums">
                            {agent.points.toLocaleString()}
                          </td>
                          <td className="py-3 text-right font-bold text-emerald-400">
                            {agent.currentPrize}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Enter the Race Interactive Form */}
              <div className="mt-6 pt-5 border-t border-slate-800">
                {joinedRace ? (
                  <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                      <div>
                        <div className="text-xs font-bold text-white">Race Entry Submitted for @{agentHandle}!</div>
                        <div className="text-[11px] text-emerald-300">Manager @Alina_1xretailo is syncing your agent ID to the New Year&apos;s sprint pool.</div>
                      </div>
                    </div>
                    <button
                      onClick={onOpenApplyModal}
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded text-xs font-bold uppercase transition-colors shrink-0"
                    >
                      Complete Setup
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleJoinRace} className="flex flex-col sm:flex-row gap-2.5 items-center">
                    <div className="relative flex-1 w-full">
                      <input
                        type="text"
                        value={agentHandle}
                        onChange={(e) => setAgentHandle(e.target.value)}
                        placeholder="Enter your Agent ID or Telegram to join the Race"
                        className="w-full px-3.5 py-2.5 text-xs bg-[#080d1a] text-white placeholder-slate-500 rounded-lg border border-slate-700 focus:border-amber-400 focus:outline-none transition-all"
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full sm:w-auto px-4 py-2.5 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-950 text-xs font-black uppercase tracking-wider rounded-lg transition-all shadow-md shrink-0 cursor-pointer"
                    >
                      Enter $1,000 Race
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
