import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { sfx } from '../utils/audio';

export const FAQSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: 'What is a 1XBET Wallet Agent?',
      a: 'A 1XBET wallet agent is an authorized retail financial operator who confirms player deposit and withdrawal requests using the dedicated 1XBET wallet agent application. Agents receive cash or local transfers from players and credit their betting accounts, or disburse cash payouts when players withdraw.'
    },
    {
      q: 'How does an agent earn commission?',
      a: 'Agents earn an immediate percentage (2.0% to 5.0%) on every deposit loaded and every cash withdrawal disbursed. Additionally, agents earn up to 40% revenue share on players registered under their agency ID, plus competitive sprint bonuses in promotions like the $1,000 New Year’s Race.'
    },
    {
      q: 'How much capital/float is required to start?',
      a: 'Starter agents can begin with as little as $300 to $800 in cash float. High-volume retail desks and established betting shop counters typically operate with $2,500 to $10,000+ to satisfy high player payout demands.'
    },
    {
      q: 'How do I enter the $1,000 New Year’s Race?',
      a: 'All verified agents with active processing turnover during the promotion window are automatically enrolled. Every $50 in turnover earns sprint points. Contact manager @Alina_1xretailo on Telegram to verify your agent ID and track your position on the leaderboard.'
    },
    {
      q: 'How do I verify official retail managers?',
      a: 'Official communications are exclusively conducted through Telegram @Alina_1xretailo, direct telephone/WhatsApp +33753813248, and official corporate email xbetcompany@gmail.com. We never ask for your private passwords or seed phrases.'
    }
  ];

  const toggle = (idx: number) => {
    sfx.playClick();
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section className="py-16 lg:py-20 bg-[#070c18] border-b border-slate-800/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="text-xs font-bold uppercase tracking-wider text-[#0084ff] mb-2">
            Frequently Asked Questions
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            Agent Partnership Essentials
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="rounded-xl border border-slate-800 bg-[#0c1426] overflow-hidden transition-all"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-800/30 transition-colors"
                >
                  <span className="text-sm sm:text-base font-bold text-white">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform duration-200 shrink-0 ${
                      isOpen ? 'rotate-180 text-[#0084ff]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 sm:px-5 pb-5 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/60 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
