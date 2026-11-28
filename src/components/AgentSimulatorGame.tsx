import React, { useState, useEffect, useCallback, useRef } from 'react';
import { 
  Smartphone, 
  Play, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  Trophy, 
  Zap, 
  History,
  Info,
  Clock
} from 'lucide-react';
import { WalletTransaction } from '../types';
import { sfx } from '../utils/audio';

// Seed sample tickets for the terminal
const INITIAL_TERMINAL_TICKETS: WalletTransaction[] = [
  {
    id: 'TX-78019',
    playerId: 'usr_88291',
    playerName: 'Alexandre K.',
    type: 'deposit',
    amount: 250,
    commissionRate: 0.035, // 3.5% = $8.75
    commissionAmount: 8.75,
    paymentMethod: 'Mobile Money',
    status: 'pending',
    timestamp: 'Just now',
    otpCode: '849201'
  },
  {
    id: 'TX-78020',
    playerId: 'usr_44102',
    playerName: 'Mateo S.',
    type: 'withdrawal',
    amount: 500,
    commissionRate: 0.025, // 2.5% = $12.50
    commissionAmount: 12.50,
    paymentMethod: 'Cash at Retail',
    status: 'pending',
    timestamp: '1 min ago',
    otpCode: '310492'
  },
  {
    id: 'TX-78021',
    playerId: 'usr_19384',
    playerName: 'Chinedu O.',
    type: 'deposit',
    amount: 120,
    commissionRate: 0.04, // 4.0% = $4.80
    commissionAmount: 4.80,
    paymentMethod: 'Bank Transfer',
    status: 'pending',
    timestamp: '2 mins ago',
    otpCode: '772910'
  }
];

const GAME_TICKET_POOL: Array<Omit<WalletTransaction, 'id' | 'timestamp' | 'status'>> = [
  { playerId: 'usr_39102', playerName: 'Lucas B.', type: 'deposit', amount: 150, commissionRate: 0.035, commissionAmount: 5.25, paymentMethod: 'Mobile Money', otpCode: '491028', isFraud: false },
  { playerId: 'usr_94821', playerName: 'Fatou D.', type: 'withdrawal', amount: 300, commissionRate: 0.025, commissionAmount: 7.50, paymentMethod: 'Cash at Retail', otpCode: '298104', isFraud: false },
  { playerId: 'usr_22091', playerName: 'Viktor R.', type: 'deposit', amount: 800, commissionRate: 0.04, commissionAmount: 32.00, paymentMethod: 'USDT Crypto', otpCode: '109284', isFraud: false },
  { playerId: 'usr_00912', playerName: 'Unknown / Spoofed', type: 'withdrawal', amount: 1200, commissionRate: 0.025, commissionAmount: 30.00, paymentMethod: 'Bank Transfer', otpCode: '000000', isFraud: true, fraudReason: 'Forged payment slip & mismatched KYC PIN' },
  { playerId: 'usr_58190', playerName: 'Emmanuel K.', type: 'deposit', amount: 90, commissionRate: 0.035, commissionAmount: 3.15, paymentMethod: 'Mobile Money', otpCode: '918204', isFraud: false },
  { playerId: 'usr_77312', playerName: 'Elena V.', type: 'withdrawal', amount: 450, commissionRate: 0.025, commissionAmount: 11.25, paymentMethod: 'Bank Transfer', otpCode: '648291', isFraud: false },
  { playerId: 'usr_66401', playerName: 'Bot_Duplicate_7', type: 'deposit', amount: 2500, commissionRate: 0.04, commissionAmount: 100.00, paymentMethod: 'USDT Crypto', otpCode: '888888', isFraud: true, fraudReason: 'Duplicate unconfirmed blockchain hash' },
  { playerId: 'usr_12948', playerName: 'Kofi A.', type: 'deposit', amount: 200, commissionRate: 0.035, commissionAmount: 7.00, paymentMethod: 'Mobile Money', otpCode: '381920', isFraud: false },
  { playerId: 'usr_83912', playerName: 'Rodrigo M.', type: 'withdrawal', amount: 600, commissionRate: 0.025, commissionAmount: 15.00, paymentMethod: 'Cash at Retail', otpCode: '502914', isFraud: false },
  { playerId: 'usr_99182', playerName: 'Fake_Receipt_Phish', type: 'deposit', amount: 1500, commissionRate: 0.035, commissionAmount: 52.50, paymentMethod: 'Bank Transfer', otpCode: '123456', isFraud: true, fraudReason: 'Manipulated bank transfer screenshot' },
];

export const AgentSimulatorGame: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'terminal' | 'game'>('terminal');
  const [isMuted, setIsMuted] = useState(sfx.isMuted);

  // Terminal state
  const [floatBalance, setFloatBalance] = useState(5400.00);
  const [earnedCommission, setEarnedCommission] = useState(384.50);
  const [terminalQueue, setTerminalQueue] = useState<WalletTransaction[]>(INITIAL_TERMINAL_TICKETS);
  const [processedHistory, setProcessedHistory] = useState<WalletTransaction[]>([]);
  const [notification, setNotification] = useState<string | null>(null);

  // Game state (Cashier Blitz)
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'gameover'>('idle');
  const [gameTimeLeft, setGameTimeLeft] = useState(45);
  const [gameScore, setGameScore] = useState(0);
  const [gameCommission, setGameCommission] = useState(0);
  const [gameStreak, setGameStreak] = useState(0);
  const [currentTicket, setCurrentTicket] = useState<WalletTransaction | null>(null);
  const [gameFeedback, setGameFeedback] = useState<{ text: string; positive: boolean } | null>(null);
  const [highScore, setHighScore] = useState(() => {
    return parseInt(localStorage.getItem('xbet_cashier_high_score') || '0', 10);
  });

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const toggleSound = () => {
    const muted = sfx.toggleMute();
    setIsMuted(muted);
  };

  const showTerminalNotice = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  // --- Terminal Handlers ---
  const handleTerminalApprove = (ticket: WalletTransaction) => {
    sfx.playCashRegisterSound();
    if (ticket.type === 'deposit') {
      // Agent receives player cash, gives player platform credits -> Float goes up
      setFloatBalance((prev) => prev + ticket.amount);
    } else {
      // Agent pays out cash to player -> Float decreases
      if (floatBalance < ticket.amount) {
        sfx.playBuzzerSound();
        showTerminalNotice('Insufficient float balance! Please top up agent wallet.');
        return;
      }
      setFloatBalance((prev) => prev - ticket.amount);
    }

    setEarnedCommission((prev) => prev + ticket.commissionAmount);
    setTerminalQueue((prev) => prev.filter((t) => t.id !== ticket.id));
    setProcessedHistory((prev) => [
      { ...ticket, status: 'approved', timestamp: 'Just now' },
      ...prev.slice(0, 7)
    ]);
    showTerminalNotice(`Approved ${ticket.type} of $${ticket.amount}. Earned +$${ticket.commissionAmount.toFixed(2)} commission!`);
  };

  const handleTerminalReject = (ticket: WalletTransaction) => {
    sfx.playClick();
    setTerminalQueue((prev) => prev.filter((t) => t.id !== ticket.id));
    setProcessedHistory((prev) => [
      { ...ticket, status: 'rejected', timestamp: 'Just now' },
      ...prev.slice(0, 7)
    ]);
    showTerminalNotice(`Declined request ${ticket.id}`);
  };

  const handleReplenishFloat = () => {
    sfx.playSuccessChime();
    setFloatBalance((prev) => prev + 2500);
    showTerminalNotice('Replenished $2,500 into Agent Master Float.');
  };

  const handleGenerateNewTicket = () => {
    sfx.playClick();
    const randomPool = GAME_TICKET_POOL[Math.floor(Math.random() * GAME_TICKET_POOL.length)];
    const newTx: WalletTransaction = {
      ...randomPool,
      id: `TX-${Math.floor(10000 + Math.random() * 90000)}`,
      status: 'pending',
      timestamp: 'Just now'
    };
    setTerminalQueue((prev) => [newTx, ...prev]);
    showTerminalNotice('New player request arrived in agent queue.');
  };

  // --- Game Mode (Cashier Blitz) Handlers ---
  const getRandomGameTicket = useCallback((): WalletTransaction => {
    const raw = GAME_TICKET_POOL[Math.floor(Math.random() * GAME_TICKET_POOL.length)];
    return {
      ...raw,
      id: `TX-${Math.floor(10000 + Math.random() * 90000)}`,
      status: 'pending',
      timestamp: 'Active'
    };
  }, []);

  const startGame = () => {
    sfx.playSuccessChime();
    setGameState('playing');
    setGameTimeLeft(45);
    setGameScore(0);
    setGameCommission(0);
    setGameStreak(0);
    setCurrentTicket(getRandomGameTicket());
    setGameFeedback(null);
  };

  useEffect(() => {
    if (gameState === 'playing') {
      timerRef.current = setInterval(() => {
        setGameTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            setGameState('gameover');
            sfx.playLevelUpFanfare();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [gameState]);

  // Update high score on gameover
  useEffect(() => {
    if (gameState === 'gameover') {
      if (gameScore > highScore) {
        setHighScore(gameScore);
        localStorage.setItem('xbet_cashier_high_score', String(gameScore));
      }
    }
  }, [gameState, gameScore, highScore]);

  const handleGameAction = (action: 'approve' | 'flag_fraud') => {
    if (!currentTicket || gameState !== 'playing') return;

    const isFraudTicket = !!currentTicket.isFraud;

    if (action === 'approve') {
      if (isFraudTicket) {
        // Mistake! Approved fraud
        sfx.playBuzzerSound();
        const penalty = Math.round(currentTicket.amount * 0.2);
        setGameScore((prev) => Math.max(0, prev - 150));
        setGameStreak(0);
        setGameFeedback({
          text: `FRAUD DETECTED! You approved forged ticket (-$${penalty})`,
          positive: false
        });
      } else {
        // Correct approval
        sfx.playCashRegisterSound();
        const multiplier = gameStreak >= 6 ? 3 : gameStreak >= 3 ? 2 : 1;
        const pts = Math.round((50 + currentTicket.amount * 0.2) * multiplier);
        setGameScore((prev) => prev + pts);
        setGameCommission((prev) => prev + currentTicket.commissionAmount);
        setGameStreak((prev) => prev + 1);
        setGameFeedback({
          text: `+$${currentTicket.commissionAmount.toFixed(2)} Commission! (+${pts} pts)`,
          positive: true
        });
      }
    } else {
      // Flagged as fraud
      if (isFraudTicket) {
        // Successfully caught fraud!
        sfx.playSuccessChime();
        const pts = 200 * (gameStreak >= 3 ? 2 : 1);
        setGameScore((prev) => prev + pts);
        setGameStreak((prev) => prev + 1);
        setGameFeedback({
          text: `FRAUD INTERCEPTED! Security Bonus +${pts} pts!`,
          positive: true
        });
      } else {
        // False accusation
        sfx.playBuzzerSound();
        setGameScore((prev) => Math.max(0, prev - 80));
        setGameStreak(0);
        setGameFeedback({
          text: `Legitimate player rejected! Customer satisfaction penalty (-80 pts)`,
          positive: false
        });
      }
    }

    // Load next ticket
    setCurrentTicket(getRandomGameTicket());
  };

  return (
    <section id="agent-simulator" className="py-16 lg:py-24 bg-[#070c18] border-b border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0084ff] mb-2">
              <Smartphone className="w-4 h-4 text-[#0084ff]" />
              <span>Interactive Simulator &amp; Mini-Game</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-emerald-400">1XBET Wallet Agent Engine</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Test the <span className="text-[#0084ff]">1XBET Wallet Agent App</span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-2xl">
              Experience the actual daily workflow of an official retail agent: confirm incoming deposits and withdrawals, protect liquidity, and earn commission payouts in real time.
            </p>
          </div>

          {/* Mode Switcher & Mute Control */}
          <div className="flex items-center gap-3">
            <div className="flex items-center p-1 bg-slate-900 rounded-lg border border-slate-800">
              <button
                onClick={() => { sfx.playClick(); setActiveTab('terminal'); }}
                className={`px-3.5 py-1.5 text-xs font-bold rounded-md transition-all whitespace-nowrap ${
                  activeTab === 'terminal'
                    ? 'bg-[#0084ff] text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Agent Terminal
              </button>
              <button
                onClick={() => { sfx.playClick(); setActiveTab('game'); }}
                className={`px-3.5 py-1.5 text-xs font-bold rounded-md transition-all whitespace-nowrap flex items-center gap-1.5 ${
                  activeTab === 'game'
                    ? 'bg-amber-500 text-slate-950 shadow-sm'
                    : 'text-amber-400 hover:text-amber-300'
                }`}
              >
                <Zap className="w-3.5 h-3.5" />
                Cashier Blitz Game
              </button>
            </div>

            <button
              onClick={toggleSound}
              title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
              className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors"
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
            </button>
          </div>
        </div>

        {/* ============================================================== */}
        {/* TAB 1: REALISTIC AGENT TERMINAL SIMULATOR */}
        {/* ============================================================== */}
        {activeTab === 'terminal' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Mobile App Screen Simulator */}
            <div className="lg:col-span-7 bg-[#0c1426] rounded-2xl border border-slate-800 p-5 sm:p-6 shadow-2xl relative">
              {/* Terminal Floating Notification */}
              {notification && (
                <div className="absolute top-4 left-4 right-4 z-20 p-3 bg-blue-600/90 backdrop-blur-md text-white text-xs font-bold rounded-lg border border-blue-400 flex items-center justify-between shadow-xl animate-fade-in">
                  <span>{notification}</span>
                  <CheckCircle2 className="w-4 h-4 text-white" />
                </div>
              )}

              {/* Terminal Top Bar */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded bg-[#0084ff] text-white flex items-center justify-center font-black text-sm">
                    1X
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">Wallet Agent Terminal #4802</div>
                    <div className="text-[11px] text-slate-400">Retail Desk · Online Status</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleGenerateNewTicket}
                    className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium rounded-md transition-colors"
                  >
                    + Simulate Incoming Request
                  </button>
                  <button
                    onClick={handleReplenishFloat}
                    className="px-3 py-1.5 bg-emerald-600/20 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-600/30 text-xs font-medium rounded-md transition-colors"
                  >
                    + Add Float
                  </button>
                </div>
              </div>

              {/* Float & Commission KPI Cards */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-4 rounded-xl bg-[#090e1b] border border-slate-800">
                  <div className="text-xs text-slate-400 mb-1">Agent Cash Float</div>
                  <div className="text-2xl font-extrabold font-mono text-white tabular-nums">
                    ${floatBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </div>
                  <div className="mt-1 text-[11px] text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Ready for Player Withdrawals
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#090e1b] border border-slate-800">
                  <div className="text-xs text-slate-400 mb-1">Today&apos;s Earned Commission</div>
                  <div className="text-2xl font-extrabold font-mono text-emerald-400 tabular-nums">
                    +${earnedCommission.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </div>
                  <div className="mt-1 text-[11px] text-slate-400">
                    Instant Payout Eligible
                  </div>
                </div>
              </div>

              {/* Queue of Incoming Player Requests */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                    <span>Pending Customer Tickets</span>
                    <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-blue-500/20 text-[#0084ff]">
                      {terminalQueue.length} Active
                    </span>
                  </h3>
                  <span className="text-[11px] text-slate-500">Auto-refresh active</span>
                </div>

                {terminalQueue.length === 0 ? (
                  <div className="text-center py-10 border border-dashed border-slate-800 rounded-xl">
                    <p className="text-sm text-slate-400">All player requests have been processed!</p>
                    <button
                      onClick={handleGenerateNewTicket}
                      className="mt-3 px-4 py-2 bg-[#0084ff] hover:bg-[#0072de] text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
                    >
                      Receive Next Player Ticket
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {terminalQueue.map((ticket) => (
                      <div
                        key={ticket.id}
                        className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 transition-all"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                          <div className="flex items-center gap-3">
                            <span
                              className={`px-2.5 py-1 rounded text-xs font-black uppercase tracking-wider ${
                                ticket.type === 'deposit'
                                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                                  : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                              }`}
                            >
                              {ticket.type === 'deposit' ? 'Deposit' : 'Withdrawal'}
                            </span>
                            <div>
                              <div className="text-sm font-bold text-white">{ticket.playerName}</div>
                              <div className="text-xs text-slate-400">
                                {ticket.playerId} · {ticket.paymentMethod} · PIN: <span className="font-mono text-slate-300">{ticket.otpCode}</span>
                              </div>
                            </div>
                          </div>

                          <div className="text-right">
                            <div className="text-lg font-bold font-mono text-white tabular-nums">
                              ${ticket.amount.toFixed(2)}
                            </div>
                            <div className="text-xs font-medium text-emerald-400">
                              +${ticket.commissionAmount.toFixed(2)} Comm ({(ticket.commissionRate * 100).toFixed(1)}%)
                            </div>
                          </div>
                        </div>

                        {/* Action buttons */}
                        <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-800/80">
                          <button
                            onClick={() => handleTerminalReject(ticket)}
                            className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                          >
                            Decline
                          </button>
                          <button
                            onClick={() => handleTerminalApprove(ticket)}
                            className="px-4.5 py-1.5 bg-[#0084ff] hover:bg-[#0072de] active:scale-[0.98] text-white text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Confirm &amp; Collect Comm</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Right: Agent Terminal Reference & Live Activity Audit */}
            <div className="lg:col-span-5 space-y-6">
              {/* Photo reference frame */}
              <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0c1426] p-4 shadow-xl">
                <div className="relative rounded-xl overflow-hidden mb-4">
                  <img
                    src="/src/assets/images/agent_wallet_terminal_1792269649029.jpg"
                    alt="Official 1XBET Agent Retail Terminal"
                    referrerPolicy="no-referrer"
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 text-xs font-bold text-white">
                    Official 1XBET Agent Mobile App Interface
                  </div>
                </div>

                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Info className="w-4 h-4 text-[#0084ff]" />
                  <span>How the Agent App Operates</span>
                </h4>
                <ul className="text-xs text-slate-400 space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-[#0084ff] font-bold">1.</span>
                    <span>Players in your area select your agent retail shop or mobile terminal for cash deposits and payouts.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#0084ff] font-bold">2.</span>
                    <span>Confirm the player&apos;s 6-digit one-time code to authorize balance loading or cash release.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#0084ff] font-bold">3.</span>
                    <span>Your agent commission (2%–5%) is credited immediately into your agent commission balance with weekly automated payouts.</span>
                  </li>
                </ul>
              </div>

              {/* Recent Audit Log */}
              <div className="p-5 rounded-2xl bg-[#0c1426] border border-slate-800 shadow-xl">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3">
                  <div className="flex items-center gap-2">
                    <History className="w-4 h-4 text-slate-400" />
                    <span className="text-xs font-bold text-white uppercase tracking-wider">Processed Settlement Log</span>
                  </div>
                  <span className="text-[11px] text-slate-500 font-mono">Real-time ledger</span>
                </div>

                {processedHistory.length === 0 ? (
                  <div className="text-xs text-slate-500 py-4 text-center">
                    No transactions processed in this session yet. Approve a pending request above!
                  </div>
                ) : (
                  <div className="space-y-2">
                    {processedHistory.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between text-xs py-1.5 border-b border-slate-800/40">
                        <div>
                          <span className="font-semibold text-slate-200">{item.playerName}</span>
                          <span className="text-slate-500 ml-1.5 text-[11px]">({item.type})</span>
                        </div>
                        <div className="text-right">
                          <span className="font-mono text-slate-300 mr-2">${item.amount}</span>
                          <span className="font-bold text-emerald-400 font-mono">
                            +${item.commissionAmount.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 2: CASHIER BLITZ ARCADE GAME (SPEED & FRAUD DETECTION) */}
        {/* ============================================================== */}
        {activeTab === 'game' && (
          <div className="max-w-4xl mx-auto bg-[#0a1122] rounded-2xl border border-slate-800 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
            {/* Game ambient lights */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 blur-[100px] pointer-events-none" />

            {/* Game Shell Header */}
            <div className="flex items-center justify-between pb-6 border-b border-slate-800 mb-6">
              <div>
                <div className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-amber-400" />
                  <h3 className="text-xl font-black text-white tracking-tight">Agent Cashier Blitz Challenge</h3>
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  Speed-process player requests and detect fraudulent transactions before the 45s timer runs out!
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className="text-[10px] text-slate-400 uppercase">High Score</div>
                  <div className="text-lg font-black font-mono text-amber-400 tabular-nums">
                    {highScore.toLocaleString()} pts
                  </div>
                </div>
              </div>
            </div>

            {/* Game Screen Content */}
            {gameState === 'idle' && (
              <div className="text-center py-12 px-4">
                <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mx-auto mb-4 text-amber-400">
                  <Trophy className="w-8 h-8" />
                </div>
                <h4 className="text-2xl font-black text-white mb-2">Ready to Prove Your Cashier Speed?</h4>
                <p className="text-sm text-slate-300 max-w-md mx-auto mb-6">
                  Verify authentic player tickets to stack commission and combos. Watch out for suspicious spoofed transactions and forged receipts!
                </p>

                <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto mb-8 text-xs text-left">
                  <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                    <span className="text-emerald-400 font-bold block mb-1">✓ Legit Ticket</span>
                    <span className="text-slate-400">Click &ldquo;APPROVE&rdquo; to bank commission &amp; streak points.</span>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                    <span className="text-rose-400 font-bold block mb-1">⚠ Fraud Ticket</span>
                    <span className="text-slate-400">Click &ldquo;FLAG FRAUD&rdquo; to intercept scammers for big bonuses.</span>
                  </div>
                </div>

                <button
                  onClick={startGame}
                  className="px-8 py-3.5 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-500 hover:from-amber-400 hover:to-yellow-400 text-slate-950 font-black text-sm uppercase tracking-wider rounded-xl transition-all shadow-lg shadow-amber-500/20 active:scale-95 cursor-pointer flex items-center gap-2 mx-auto"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Start 45s Blitz Game</span>
                </button>
              </div>
            )}

            {gameState === 'playing' && currentTicket && (
              <div>
                {/* Score & HUD Strip */}
                <div className="grid grid-cols-4 gap-3 p-4 rounded-xl bg-slate-900 border border-slate-800 mb-6 text-center">
                  <div>
                    <div className="text-[10px] text-slate-400 uppercase">Time Remaining</div>
                    <div className={`text-xl font-black font-mono tabular-nums ${gameTimeLeft <= 10 ? 'text-rose-400 animate-pulse' : 'text-white'}`}>
                      {gameTimeLeft}s
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400 uppercase">Score</div>
                    <div className="text-xl font-black font-mono text-amber-400 tabular-nums">
                      {gameScore}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400 uppercase">Commissions</div>
                    <div className="text-xl font-black font-mono text-emerald-400 tabular-nums">
                      +${gameCommission.toFixed(2)}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400 uppercase">Streak Combo</div>
                    <div className="text-xl font-black font-mono text-cyan-400 tabular-nums">
                      {gameStreak}x
                    </div>
                  </div>
                </div>

                {/* Feedback Banner */}
                {gameFeedback && (
                  <div
                    className={`p-3 rounded-lg text-xs font-bold text-center mb-4 transition-all ${
                      gameFeedback.positive
                        ? 'bg-emerald-950/60 border border-emerald-500/40 text-emerald-300'
                        : 'bg-rose-950/60 border border-rose-500/40 text-rose-300'
                    }`}
                  >
                    {gameFeedback.text}
                  </div>
                )}

                {/* Ticket Card to inspect */}
                <div className="p-6 rounded-2xl bg-gradient-to-b from-[#0e172e] to-[#0a1122] border-2 border-slate-700 shadow-2xl mb-6 relative">
                  {currentTicket.isFraud && (
                    <div className="absolute top-4 right-4 bg-rose-500/20 text-rose-400 border border-rose-500/40 px-2.5 py-1 rounded text-xs font-bold flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>Security Anomaly Detected</span>
                    </div>
                  )}

                  <div className="flex items-center gap-3 mb-4">
                    <span
                      className={`px-3 py-1 rounded-md text-xs font-black uppercase tracking-wider ${
                        currentTicket.type === 'deposit'
                          ? 'bg-emerald-500 text-slate-950'
                          : 'bg-amber-500 text-slate-950'
                      }`}
                    >
                      {currentTicket.type}
                    </span>
                    <span className="text-xs font-mono text-slate-400">{currentTicket.id}</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-slate-800">
                    <div>
                      <div className="text-xs text-slate-400">Player Profile</div>
                      <div className="text-base font-bold text-white">{currentTicket.playerName}</div>
                      <div className="text-xs text-slate-400 font-mono">{currentTicket.playerId}</div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">Payment Gateway</div>
                      <div className="text-base font-bold text-white">{currentTicket.paymentMethod}</div>
                      <div className="text-xs text-slate-400">
                        OTP Code: <span className="font-mono text-cyan-300 font-bold">{currentTicket.otpCode}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 flex items-center justify-between">
                    <div>
                      <div className="text-xs text-slate-400">Requested Amount</div>
                      <div className="text-2xl font-black font-mono text-white tabular-nums">
                        ${currentTicket.amount.toFixed(2)}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-slate-400">Potential Commission</div>
                      <div className="text-xl font-black font-mono text-emerald-400 tabular-nums">
                        +${currentTicket.commissionAmount.toFixed(2)}
                      </div>
                    </div>
                  </div>

                  {currentTicket.isFraud && currentTicket.fraudReason && (
                    <div className="mt-4 p-2.5 rounded bg-rose-950/40 border border-rose-800/50 text-[11px] text-rose-300 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                      <span>Fraud Indicator: {currentTicket.fraudReason}</span>
                    </div>
                  )}
                </div>

                {/* Dual Decision Controls */}
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => handleGameAction('flag_fraud')}
                    className="py-4 bg-rose-600/20 hover:bg-rose-600/30 active:bg-rose-600/40 border border-rose-500/40 text-rose-300 hover:text-white rounded-xl font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-95"
                  >
                    <XCircle className="w-5 h-5 text-rose-400" />
                    <span>Flag as Fraud</span>
                  </button>

                  <button
                    onClick={() => handleGameAction('approve')}
                    className="py-4 bg-gradient-to-r from-[#0084ff] to-cyan-500 hover:from-[#0070db] hover:to-cyan-400 active:scale-95 text-white rounded-xl font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-all shadow-lg shadow-blue-500/20"
                  >
                    <CheckCircle2 className="w-5 h-5 text-white" />
                    <span>Approve Ticket</span>
                  </button>
                </div>
              </div>
            )}

            {gameState === 'gameover' && (
              <div className="text-center py-10 px-4">
                <div className="w-16 h-16 rounded-full bg-amber-500/20 border border-amber-500 flex items-center justify-center mx-auto mb-4 text-amber-400">
                  <Trophy className="w-8 h-8" />
                </div>
                <h4 className="text-3xl font-black text-white mb-2">Round Finished!</h4>
                <p className="text-slate-300 text-sm max-w-md mx-auto mb-6">
                  Outstanding cashier performance! Your speed and security accuracy qualify you for top retail agent ranking in the New Year&apos;s Race!
                </p>

                <div className="grid grid-cols-3 gap-3 max-w-md mx-auto mb-8 text-center">
                  <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                    <div className="text-xs text-slate-400">Final Score</div>
                    <div className="text-xl font-black font-mono text-amber-400">{gameScore} pts</div>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                    <div className="text-xs text-slate-400">Simulated Comm</div>
                    <div className="text-xl font-black font-mono text-emerald-400">+${gameCommission.toFixed(2)}</div>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                    <div className="text-xs text-slate-400">New Year Points</div>
                    <div className="text-xl font-black font-mono text-cyan-400">+{Math.round(gameScore / 10)} pts</div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    onClick={startGame}
                    className="w-full sm:w-auto px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Play Another Round</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('terminal')}
                    className="w-full sm:w-auto px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer"
                  >
                    Return to Terminal
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
