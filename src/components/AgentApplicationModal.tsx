import React, { useState, useEffect } from 'react';
import { X, Send, CheckCircle2, ShieldCheck, ArrowRight, Copy, Check } from 'lucide-react';
import { sfx } from '../utils/audio';

interface AgentApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialContact?: string;
}

export const AgentApplicationModal: React.FC<AgentApplicationModalProps> = ({
  isOpen,
  onClose,
  initialContact = ''
}) => {
  const [contactType, setContactType] = useState<'telegram' | 'email'>('telegram');
  const [contactValue, setContactValue] = useState(initialContact);
  const [fullName, setFullName] = useState('');
  const [country, setCountry] = useState('Nigeria');
  const [city, setCity] = useState('');
  const [startingFloat, setStartingFloat] = useState('$500 - $1,500');
  const [notes, setNotes] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [applicationRef, setApplicationRef] = useState('');
  const [copiedRef, setCopiedRef] = useState(false);

  useEffect(() => {
    if (initialContact) {
      setContactValue(initialContact);
      if (initialContact.includes('@') && !initialContact.startsWith('@')) {
        setContactType('email');
      } else {
        setContactType('telegram');
      }
    }
  }, [initialContact]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const refCode = `XBET-AG-${Math.floor(10000 + Math.random() * 90000)}`;
    setApplicationRef(refCode);
    sfx.playSuccessChime();
    setIsSubmitted(true);
  };

  const handleCopyRef = () => {
    sfx.playClick();
    navigator.clipboard.writeText(applicationRef);
    setCopiedRef(true);
    setTimeout(() => setCopiedRef(false), 2000);
  };

  const telegramDirectLink = `https://t.me/Alina_1xretailo?text=${encodeURIComponent(
    `Hello Alina, I have submitted my 1XBET Wallet Agent Application [Ref: ${applicationRef || 'NEW-AGENT'}] for ${fullName || 'Agent'} from ${country}. Please provide my agent credentials.`
  )}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#0c1426] border border-slate-800 rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-lg transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSubmitted ? (
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0084ff] mb-2">
              <ShieldCheck className="w-4 h-4 text-[#0084ff]" />
              <span>Official Retail Application</span>
            </div>
            <h3 className="text-2xl font-extrabold text-white tracking-tight mb-1">
              Become a 1XBET Wallet Agent
            </h3>
            <p className="text-xs text-slate-400 mb-6 leading-relaxed">
              Fill in your contact details below to initiate KYC verification with official manager <strong className="text-white">@Alina_1xretailo</strong>.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Contact Method Selector */}
              <div>
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1.5">
                  Primary Contact Method
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => { sfx.playClick(); setContactType('telegram'); }}
                    className={`py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                      contactType === 'telegram'
                        ? 'bg-[#0084ff] text-white'
                        : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                    }`}
                  >
                    Telegram ID (@username)
                  </button>
                  <button
                    type="button"
                    onClick={() => { sfx.playClick(); setContactType('email'); }}
                    className={`py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                      contactType === 'email'
                        ? 'bg-[#0084ff] text-white'
                        : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                    }`}
                  >
                    Email Address
                  </button>
                </div>
              </div>

              {/* Contact Value */}
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  {contactType === 'telegram' ? 'Your Telegram Username' : 'Your Email Address'}
                </label>
                <input
                  type={contactType === 'email' ? 'email' : 'text'}
                  value={contactValue}
                  onChange={(e) => setContactValue(e.target.value)}
                  placeholder={contactType === 'telegram' ? '@my_telegram_handle' : 'agent@example.com'}
                  required
                  className="w-full px-3.5 py-2.5 text-xs bg-[#080d1a] text-white placeholder-slate-500 rounded-lg border border-slate-700 focus:border-[#0084ff] focus:outline-none transition-all"
                />
              </div>

              {/* Full Name */}
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Full Name / Business Agency Name
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Chukwuemeka David / Apex Gaming Retail"
                  required
                  className="w-full px-3.5 py-2.5 text-xs bg-[#080d1a] text-white placeholder-slate-500 rounded-lg border border-slate-700 focus:border-[#0084ff] focus:outline-none transition-all"
                />
              </div>

              {/* Country & City */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Country</label>
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full px-3 py-2.5 text-xs bg-[#080d1a] text-white rounded-lg border border-slate-700 focus:border-[#0084ff] focus:outline-none transition-all"
                  >
                    <option value="Nigeria">Nigeria 🇳🇬</option>
                    <option value="Kenya">Kenya 🇰🇪</option>
                    <option value="Cameroon">Cameroon 🇨🇲</option>
                    <option value="Ghana">Ghana 🇬🇭</option>
                    <option value="Uganda">Uganda 🇺🇬</option>
                    <option value="Ivory Coast">Ivory Coast 🇨🇮</option>
                    <option value="Brazil">Brazil 🇧🇷</option>
                    <option value="India">India 🇮🇳</option>
                    <option value="Other">Other Region 🌍</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">City / Region</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Lagos, Douala, Nairobi"
                    required
                    className="w-full px-3.5 py-2.5 text-xs bg-[#080d1a] text-white placeholder-slate-500 rounded-lg border border-slate-700 focus:border-[#0084ff] focus:outline-none transition-all"
                  />
                </div>
              </div>

              {/* Starting Float Liquidity */}
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Estimated Starting Float Capital
                </label>
                <select
                  value={startingFloat}
                  onChange={(e) => setStartingFloat(e.target.value)}
                  className="w-full px-3 py-2.5 text-xs bg-[#080d1a] text-white rounded-lg border border-slate-700 focus:border-[#0084ff] focus:outline-none transition-all"
                >
                  <option value="$300 - $800">$300 - $800 (Starter Agent)</option>
                  <option value="$800 - $2,500">$800 - $2,500 (Standard Retail Desk)</option>
                  <option value="$2,500 - $10,000">$2,500 - $10,000 (Gold Node)</option>
                  <option value="$10,000+">$10,000+ (Master Regional Cashier)</option>
                </select>
              </div>

              {/* Additional Notes */}
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Additional Notes (Optional)
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Existing betting shop location, physical counter, or online payment network..."
                  rows={2}
                  className="w-full px-3.5 py-2 text-xs bg-[#080d1a] text-white placeholder-slate-500 rounded-lg border border-slate-700 focus:border-[#0084ff] focus:outline-none transition-all"
                />
              </div>

              {/* Submit */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 bg-[#0084ff] hover:bg-[#0072de] active:scale-[0.98] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-lg shadow-blue-500/20 cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>Submit Agent Registration</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>

            <div className="mt-4 text-center">
              <span className="text-[11px] text-slate-500">
                Official Telegram: <strong className="text-slate-300">@Alina_1xretailo</strong> · Phone: <strong className="text-slate-300">+33753813248</strong>
              </span>
            </div>
          </div>
        ) : (
          /* Confirmation State */
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mx-auto mb-4 text-emerald-400">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="text-2xl font-black text-white mb-2">Application Transmitted!</h3>
            <p className="text-xs text-slate-300 max-w-sm mx-auto mb-6 leading-relaxed">
              Your 1XBET Wallet Agent profile has been logged in our secure partner queue. Connect with Manager Alina to expedite credential provisioning.
            </p>

            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 mb-6 flex items-center justify-between">
              <div>
                <div className="text-[10px] text-slate-500 uppercase">Application Reference</div>
                <div className="text-lg font-mono font-bold text-[#0084ff]">{applicationRef}</div>
              </div>
              <button
                onClick={handleCopyRef}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                {copiedRef ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedRef ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="space-y-3">
              <a
                href={telegramDirectLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-[#0084ff] hover:bg-[#0072de] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20"
              >
                <Send className="w-4 h-4" />
                <span>Message Alina on Telegram Now</span>
              </a>

              <button
                onClick={onClose}
                className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold uppercase tracking-wider rounded-xl transition-colors cursor-pointer"
              >
                Close Window
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
