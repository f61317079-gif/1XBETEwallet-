import React, { useState } from 'react';
import { BarChart3, Globe, Shield, Activity, ArrowUpRight } from 'lucide-react';

export const AnalyticsPreview: React.FC = () => {
  const [selectedRange, setSelectedRange] = useState<'24h' | '7d' | '30d'>('7d');

  const paymentChannels = [
    { name: 'Mobile Money (MTN / Orange / M-Pesa)', share: 44, volume: '$184,200', color: 'bg-[#0084ff]' },
    { name: 'USDT Crypto (TRC-20 / ERC-20)', share: 28, volume: '$117,600', color: 'bg-emerald-400' },
    { name: 'Local Bank Wire / Pix', share: 18, volume: '$75,600', color: 'bg-amber-400' },
    { name: 'Counter Cash / Physical POS', share: 10, volume: '$42,000', color: 'bg-purple-400' },
  ];

  const regionalNodes = [
    { region: 'West Africa (NG, GH, CM, CI)', nodes: '5,280 active', speed: '38s avg' },
    { region: 'East Africa (KE, UG, TZ)', nodes: '3,840 active', speed: '44s avg' },
    { region: 'Latin America (BR, CO, PE)', nodes: '2,150 active', speed: '32s avg' },
    { region: 'Central Asia & Europe', nodes: '1,230 active', speed: '29s avg' },
  ];

  return (
    <section className="py-16 lg:py-24 bg-[#0a1122] border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0084ff] mb-2">
              <BarChart3 className="w-4 h-4 text-[#0084ff]" />
              <span>Institutional Grade Infrastructure</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Real-Time Affiliate &amp; Liquidity Analytics
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-2xl">
              Track your cash in / cash out throughput, sub-affiliate commissions, and liquidity float in a unified dashboard designed for professional betting retail operators.
            </p>
          </div>

          <div className="flex items-center p-1 bg-slate-900 rounded-lg border border-slate-800">
            {(['24h', '7d', '30d'] as const).map((range) => (
              <button
                key={range}
                onClick={() => setSelectedRange(range)}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                  selectedRange === range
                    ? 'bg-[#0084ff] text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {range === '24h' ? 'Last 24 Hours' : range === '7d' ? 'Last 7 Days' : 'Last 30 Days'}
              </button>
            ))}
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Volume by Payment Gateway */}
          <div className="lg:col-span-7 bg-[#0d1629] rounded-2xl border border-slate-800 p-6 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-[#0084ff]" />
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                    Volume Distribution by Payment Gateway
                  </h3>
                </div>
                <span className="text-xs font-mono text-emerald-400">99.8% Success Rate</span>
              </div>

              {/* Stacked Progress Bar */}
              <div className="h-4 w-full bg-slate-800 rounded-full overflow-hidden flex mb-6">
                {paymentChannels.map((c, i) => (
                  <div
                    key={i}
                    style={{ width: `${c.share}%` }}
                    className={`${c.color} h-full transition-all duration-500`}
                    title={`${c.name}: ${c.share}%`}
                  />
                ))}
              </div>

              {/* Channel list */}
              <div className="space-y-4">
                {paymentChannels.map((c, i) => (
                  <div key={i} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-3 h-3 rounded-full ${c.color} shrink-0`} />
                      <span className="text-slate-200 font-medium">{c.name}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-slate-400 tabular-nums">{c.share}% share</span>
                      <span className="font-mono text-white font-bold tabular-nums">{c.volume}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-800 text-xs text-slate-400 flex items-center justify-between">
              <span>Automatic dynamic routing to lowest latency cashier</span>
              <span className="font-mono text-cyan-300">Live API v3.4</span>
            </div>
          </div>

          {/* Right Column: Global Agent Network Nodes */}
          <div className="lg:col-span-5 bg-[#0d1629] rounded-2xl border border-slate-800 p-6 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-emerald-400" />
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                    Regional Agent Mesh
                  </h3>
                </div>
                <span className="text-xs font-mono text-slate-400">12,500+ Terminals</span>
              </div>

              <div className="space-y-3 mt-4">
                {regionalNodes.map((reg, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800/80 flex items-center justify-between text-xs"
                  >
                    <div>
                      <div className="font-bold text-white">{reg.region}</div>
                      <div className="text-[11px] text-slate-400">{reg.nodes}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono text-emerald-400 font-semibold">{reg.speed}</div>
                      <div className="text-[10px] text-slate-500 uppercase">Payout Latency</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-blue-400" />
                Anti-Fraud Engine Active
              </span>
              <a href="#how-it-works" className="text-[#0084ff] hover:underline flex items-center gap-0.5 font-medium">
                <span>View Specs</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
