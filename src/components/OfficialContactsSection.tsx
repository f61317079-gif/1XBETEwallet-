import React, { useState } from 'react';
import { Send, Phone, Mail, Check, Copy, ShieldAlert, ArrowUpRight } from 'lucide-react';
import { sfx } from '../utils/audio';

export const OfficialContactsSection: React.FC = () => {
  const [copiedItem, setCopiedItem] = useState<string | null>(null);

  const copyToClipboard = (text: string, label: string) => {
    sfx.playClick();
    navigator.clipboard.writeText(text);
    setCopiedItem(label);
    setTimeout(() => setCopiedItem(null), 2500);
  };

  return (
    <section id="contacts" className="py-16 lg:py-24 bg-[#070c18] border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="text-xs font-bold uppercase tracking-wider text-[#0084ff] mb-2">
            Verified Support &amp; Onboarding
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Official 1XBET Agent Verification Hub
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            Connect directly with authorized retail onboarding managers to complete registration, configure terminal credentials, and enter the New Year&apos;s Race.
          </p>
        </div>

        {/* 3 Primary Official Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Telegram */}
          <div className="p-6 rounded-2xl bg-[#0c1426] border border-blue-500/30 hover:border-blue-500/60 transition-all flex flex-col justify-between group shadow-xl">
            <div>
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-[#0084ff] mb-5 group-hover:scale-105 transition-transform">
                <Send className="w-6 h-6" />
              </div>

              <div className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-1">
                Official Telegram Desk
              </div>
              <h3 className="text-xl font-bold text-white mb-2">@Alina_1xretailo</h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-6">
                Fastest response channel. Available 24/7 for agent application reviews, KYC approvals, and New Year&apos;s Race entry confirmation.
              </p>
            </div>

            <div className="space-y-2 pt-4 border-t border-slate-800">
              <a
                href="https://t.me/Alina_1xretailo"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 bg-[#0084ff] hover:bg-[#0072de] active:scale-[0.98] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-all flex items-center justify-center gap-1.5 shadow-sm"
              >
                <span>Open in Telegram</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <button
                onClick={() => copyToClipboard('@Alina_1xretailo', 'telegram')}
                className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-medium rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {copiedItem === 'telegram' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied @Alina_1xretailo</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Telegram Username</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Card 2: Phone & WhatsApp */}
          <div className="p-6 rounded-2xl bg-[#0c1426] border border-emerald-500/30 hover:border-emerald-500/60 transition-all flex flex-col justify-between group shadow-xl">
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-5 group-hover:scale-105 transition-transform">
                <Phone className="w-6 h-6" />
              </div>

              <div className="text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-1">
                Direct Phone &amp; WhatsApp
              </div>
              <h3 className="text-xl font-bold text-white mb-2">+33753813248</h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-6">
                Official international retail telephone hotline and verified WhatsApp business communication line.
              </p>
            </div>

            <div className="space-y-2 pt-4 border-t border-slate-800">
              <a
                href="https://wa.me/33753813248"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 active:scale-[0.98] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-all flex items-center justify-center gap-1.5 shadow-sm"
              >
                <span>Message on WhatsApp</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="tel:+33753813248"
                className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-medium rounded-lg transition-colors flex items-center justify-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call +33753813248</span>
              </a>
            </div>
          </div>

          {/* Card 3: Email */}
          <div className="p-6 rounded-2xl bg-[#0c1426] border border-amber-500/30 hover:border-amber-500/60 transition-all flex flex-col justify-between group shadow-xl">
            <div>
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-5 group-hover:scale-105 transition-transform">
                <Mail className="w-6 h-6" />
              </div>

              <div className="text-xs font-semibold uppercase tracking-wider text-amber-400 mb-1">
                Official Corporate Gmail
              </div>
              <h3 className="text-xl font-bold text-white mb-2 break-all">xbetcompany@gmail.com</h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-6">
                Official partnership documentation, corporate retail agreements, large volume float settlement, and general inquiries.
              </p>
            </div>

            <div className="space-y-2 pt-4 border-t border-slate-800">
              <a
                href="mailto:xbetcompany@gmail.com"
                className="w-full py-2.5 bg-amber-500 hover:bg-amber-400 active:scale-[0.98] text-slate-950 text-xs font-bold uppercase tracking-wider rounded-lg transition-all flex items-center justify-center gap-1.5 shadow-sm"
              >
                <span>Compose Email</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <button
                onClick={() => copyToClipboard('xbetcompany@gmail.com', 'email')}
                className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-medium rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {copiedItem === 'email' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied Email Address</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Anti-Scam Verification Notice */}
        <div className="mt-10 p-5 rounded-2xl bg-slate-900/90 border border-amber-500/40 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div className="flex-1 text-xs">
            <div className="font-bold text-white mb-0.5">Official Security &amp; Anti-Phishing Advisory</div>
            <div className="text-slate-400 leading-relaxed">
              Ensure you only communicate via the verified credentials above: Telegram <strong className="text-white">@Alina_1xretailo</strong>, phone <strong className="text-white">+33753813248</strong>, and email <strong className="text-white">xbetcompany@gmail.com</strong>. The official retail onboarding team will NEVER ask for your private password or seed phrase.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
