import React, { useState, useMemo } from 'react';
import {
  TrendingUp,
  ArrowDownLeft,
  ArrowUpRight,
  DollarSign,
  Calendar,
  Filter,
  Search,
  Download,
  PlusCircle,
  CheckCircle2,
  Clock,
  Sparkles,
  Wallet,
  ShieldCheck,
  Zap,
  ChevronDown,
  X,
  Printer,
  Copy,
  Layers,
  BarChart2,
  RefreshCw
} from 'lucide-react';
import { ConfirmedTransaction, PeriodType, PeriodSummary } from '../types';
import { sfx } from '../utils/audio';

// Seed sample confirmed transactions
const INITIAL_CONFIRMED_TRANSACTIONS: ConfirmedTransaction[] = [
  {
    id: 'TX-99824',
    referenceCode: '1X-MM-8492019',
    playerId: 'usr_88291',
    playerName: 'Alexandre K.',
    type: 'deposit',
    amount: 350.00,
    commissionRate: 0.035, // 3.5%
    commissionEarned: 12.25,
    paymentMethod: 'Mobile Money',
    status: 'confirmed',
    timestamp: 'Today, 13:42',
    completedAtTime: '13:42:18',
    cashierTerminalId: 'TERM-04-ACCRA'
  },
  {
    id: 'TX-99823',
    referenceCode: '1X-USDT-9920138',
    playerId: 'usr_22091',
    playerName: 'Viktor R.',
    type: 'deposit',
    amount: 1200.00,
    commissionRate: 0.040, // 4.0%
    commissionEarned: 48.00,
    paymentMethod: 'USDT Crypto',
    status: 'confirmed',
    timestamp: 'Today, 13:15',
    completedAtTime: '13:15:04',
    cashierTerminalId: 'TERM-01-MAIN'
  },
  {
    id: 'TX-99822',
    referenceCode: '1X-POS-3391024',
    playerId: 'usr_44102',
    playerName: 'Mateo S.',
    type: 'withdrawal',
    amount: 600.00,
    commissionRate: 0.020, // 2.0%
    commissionEarned: 12.00,
    paymentMethod: 'Cash at Retail',
    status: 'confirmed',
    timestamp: 'Today, 12:48',
    completedAtTime: '12:48:52',
    cashierTerminalId: 'TERM-02-KIOSK'
  },
  {
    id: 'TX-99821',
    referenceCode: '1X-BNK-5519204',
    playerId: 'usr_19384',
    playerName: 'Chinedu O.',
    type: 'deposit',
    amount: 500.00,
    commissionRate: 0.035,
    commissionEarned: 17.50,
    paymentMethod: 'Bank Transfer',
    status: 'confirmed',
    timestamp: 'Today, 11:30',
    completedAtTime: '11:30:19',
    cashierTerminalId: 'TERM-01-MAIN'
  },
  {
    id: 'TX-99820',
    referenceCode: '1X-MM-7729103',
    playerId: 'usr_58190',
    playerName: 'Fatou D.',
    type: 'withdrawal',
    amount: 450.00,
    commissionRate: 0.020,
    commissionEarned: 9.00,
    paymentMethod: 'Mobile Money',
    status: 'confirmed',
    timestamp: 'Today, 10:14',
    completedAtTime: '10:14:33',
    cashierTerminalId: 'TERM-04-ACCRA'
  },
  {
    id: 'TX-99819',
    referenceCode: '1X-MM-1029384',
    playerId: 'usr_39102',
    playerName: 'Lucas B.',
    type: 'deposit',
    amount: 200.00,
    commissionRate: 0.035,
    commissionEarned: 7.00,
    paymentMethod: 'Mobile Money',
    status: 'confirmed',
    timestamp: 'Today, 09:22',
    completedAtTime: '09:22:11',
    cashierTerminalId: 'TERM-03-EXPRESS'
  },
  {
    id: 'TX-99818',
    referenceCode: '1X-USDT-4482910',
    playerId: 'usr_77312',
    playerName: 'Elena V.',
    type: 'withdrawal',
    amount: 850.00,
    commissionRate: 0.025,
    commissionEarned: 21.25,
    paymentMethod: 'USDT Crypto',
    status: 'confirmed',
    timestamp: 'Today, 08:45',
    completedAtTime: '08:45:00',
    cashierTerminalId: 'TERM-01-MAIN'
  },
  {
    id: 'TX-99817',
    referenceCode: '1X-POS-1928374',
    playerId: 'usr_12948',
    playerName: 'Kofi A.',
    type: 'deposit',
    amount: 300.00,
    commissionRate: 0.035,
    commissionEarned: 10.50,
    paymentMethod: 'Cash at Retail',
    status: 'confirmed',
    timestamp: 'Today, 07:18',
    completedAtTime: '07:18:49',
    cashierTerminalId: 'TERM-02-KIOSK'
  },
  {
    id: 'TX-99816',
    referenceCode: '1X-BNK-6629104',
    playerId: 'usr_83912',
    playerName: 'Rodrigo M.',
    type: 'withdrawal',
    amount: 400.00,
    commissionRate: 0.020,
    commissionEarned: 8.00,
    paymentMethod: 'Bank Transfer',
    status: 'confirmed',
    timestamp: 'Yesterday, 21:40',
    completedAtTime: '21:40:15',
    cashierTerminalId: 'TERM-01-MAIN'
  },
  {
    id: 'TX-99815',
    referenceCode: '1X-MM-9910283',
    playerId: 'usr_94821',
    playerName: 'Amina S.',
    type: 'deposit',
    amount: 750.00,
    commissionRate: 0.035,
    commissionEarned: 26.25,
    paymentMethod: 'Mobile Money',
    status: 'confirmed',
    timestamp: 'Yesterday, 19:15',
    completedAtTime: '19:15:38',
    cashierTerminalId: 'TERM-04-ACCRA'
  },
  {
    id: 'TX-99814',
    referenceCode: '1X-USDT-2291048',
    playerId: 'usr_66302',
    playerName: 'Chen W.',
    type: 'deposit',
    amount: 1800.00,
    commissionRate: 0.040,
    commissionEarned: 72.00,
    paymentMethod: 'USDT Crypto',
    status: 'confirmed',
    timestamp: 'Yesterday, 17:02',
    completedAtTime: '17:02:40',
    cashierTerminalId: 'TERM-01-MAIN'
  },
  {
    id: 'TX-99813',
    referenceCode: '1X-POS-8829103',
    playerId: 'usr_45192',
    playerName: 'Gabriel T.',
    type: 'withdrawal',
    amount: 550.00,
    commissionRate: 0.020,
    commissionEarned: 11.00,
    paymentMethod: 'Cash at Retail',
    status: 'confirmed',
    timestamp: 'Yesterday, 15:30',
    completedAtTime: '15:30:22',
    cashierTerminalId: 'TERM-02-KIOSK'
  }
];

// Period performance configurations
const PERIOD_DATA: Record<PeriodType, PeriodSummary> = {
  daily: {
    period: 'daily',
    title: 'Daily Performance (Today)',
    dateRangeLabel: 'Saturday, Oct 17, 2026',
    totalEarnings: 146.50,
    depositEarnings: 104.25,
    withdrawalEarnings: 42.25,
    subAffiliateEarnings: 28.00,
    totalVolume: 4450.00,
    depositVolume: 2750.00,
    withdrawalVolume: 1700.00,
    transactionCount: 8,
    depositCount: 5,
    withdrawalCount: 3,
    avgCommissionRate: 3.29,
    avgTicketSize: 556.25,
    growthPercentage: 18.4,
    trendData: [
      { label: '00-04h', date: '04:00', earnings: 0.00, depositEarnings: 0, withdrawalEarnings: 0, volume: 0, count: 0 },
      { label: '04-08h', date: '08:00', earnings: 10.50, depositEarnings: 10.50, withdrawalEarnings: 0, volume: 300, count: 1 },
      { label: '08-12h', date: '12:00', earnings: 47.25, depositEarnings: 24.50, withdrawalEarnings: 22.75, volume: 1550, count: 3 },
      { label: '12-16h', date: '16:00', earnings: 88.75, depositEarnings: 69.25, withdrawalEarnings: 19.50, volume: 2600, count: 4 },
      { label: '16-20h', date: '20:00 (Est)', earnings: 62.00, depositEarnings: 45.00, withdrawalEarnings: 17.00, volume: 1900, count: 3 },
      { label: '20-24h', date: '24:00 (Est)', earnings: 44.00, depositEarnings: 30.00, withdrawalEarnings: 14.00, volume: 1300, count: 2 },
    ]
  },
  weekly: {
    period: 'weekly',
    title: 'Weekly Performance (Last 7 Days)',
    dateRangeLabel: 'Oct 11, 2026 – Oct 17, 2026',
    totalEarnings: 1148.80,
    depositEarnings: 824.50,
    withdrawalEarnings: 324.30,
    subAffiliateEarnings: 196.00,
    totalVolume: 36820.00,
    depositVolume: 23600.00,
    withdrawalVolume: 13220.00,
    transactionCount: 74,
    depositCount: 48,
    withdrawalCount: 26,
    avgCommissionRate: 3.12,
    avgTicketSize: 497.56,
    growthPercentage: 24.6,
    trendData: [
      { label: 'Sun', date: 'Oct 11', earnings: 132.40, depositEarnings: 95.00, withdrawalEarnings: 37.40, volume: 4200, count: 9 },
      { label: 'Mon', date: 'Oct 12', earnings: 148.10, depositEarnings: 108.50, withdrawalEarnings: 39.60, volume: 4750, count: 10 },
      { label: 'Tue', date: 'Oct 13', earnings: 165.90, depositEarnings: 118.00, withdrawalEarnings: 47.90, volume: 5320, count: 11 },
      { label: 'Wed', date: 'Oct 14', earnings: 142.20, depositEarnings: 102.00, withdrawalEarnings: 40.20, volume: 4580, count: 9 },
      { label: 'Thu', date: 'Oct 15', earnings: 178.50, depositEarnings: 131.00, withdrawalEarnings: 47.50, volume: 5740, count: 12 },
      { label: 'Fri', date: 'Oct 16', earnings: 235.20, depositEarnings: 165.75, withdrawalEarnings: 69.45, volume: 7780, count: 15 },
      { label: 'Sat (Today)', date: 'Oct 17', earnings: 146.50, depositEarnings: 104.25, withdrawalEarnings: 42.25, volume: 4450, count: 8 },
    ]
  },
  monthly: {
    period: 'monthly',
    title: 'Monthly Performance (October 2026)',
    dateRangeLabel: 'Oct 01, 2026 – Oct 31, 2026 (MTD)',
    totalEarnings: 4892.40,
    depositEarnings: 3410.60,
    withdrawalEarnings: 1481.80,
    subAffiliateEarnings: 840.00,
    totalVolume: 158400.00,
    depositVolume: 102500.00,
    withdrawalVolume: 55900.00,
    transactionCount: 318,
    depositCount: 204,
    withdrawalCount: 114,
    avgCommissionRate: 3.09,
    avgTicketSize: 498.11,
    growthPercentage: 32.1,
    trendData: [
      { label: 'Week 1', date: 'Oct 01 - Oct 07', earnings: 980.50, depositEarnings: 685.00, withdrawalEarnings: 295.50, volume: 31800, count: 64 },
      { label: 'Week 2', date: 'Oct 08 - Oct 14', earnings: 1120.30, depositEarnings: 790.00, withdrawalEarnings: 330.30, volume: 36200, count: 72 },
      { label: 'Week 3 (Current)', date: 'Oct 15 - Oct 21', earnings: 1390.60, depositEarnings: 975.60, withdrawalEarnings: 415.00, volume: 44900, count: 89 },
      { label: 'Week 4 (Proj)', date: 'Oct 22 - Oct 28', earnings: 1240.00, depositEarnings: 860.00, withdrawalEarnings: 380.00, volume: 40500, count: 81 },
      { label: 'Week 5 (Proj)', date: 'Oct 29 - Oct 31', earnings: 450.00, depositEarnings: 310.00, withdrawalEarnings: 140.00, volume: 14500, count: 29 },
    ]
  }
};

interface CommissionTrackingDashboardProps {
  onOpenApplyModal?: () => void;
}

export const CommissionTrackingDashboard: React.FC<CommissionTrackingDashboardProps> = ({ onOpenApplyModal }) => {
  // Period filter state
  const [activePeriod, setActivePeriod] = useState<PeriodType>('weekly');

  // Transactions list state
  const [transactions, setTransactions] = useState<ConfirmedTransaction[]>(INITIAL_CONFIRMED_TRANSACTIONS);
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | 'deposit' | 'withdrawal'>('all');
  const [methodFilter, setMethodFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'latest' | 'highest_commission' | 'highest_amount'>('latest');

  // Selected transaction for audit modal
  const [selectedTx, setSelectedTx] = useState<ConfirmedTransaction | null>(null);

  // Unsettled commission available for payout
  const [unsettledBalance, setUnsettledBalance] = useState(1280.50);
  const [isPayoutModalOpen, setIsPayoutModalOpen] = useState(false);
  const [payoutSuccessMsg, setPayoutSuccessMsg] = useState<string | null>(null);

  // Active chart bar index
  const [activeBarIndex, setActiveBarIndex] = useState<number | null>(null);

  // Toast notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    sfx.playClick();
    showToast(`Copied ${text} to clipboard!`);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Current period summary
  const currentSummary = PERIOD_DATA[activePeriod];

  // Calculate live cumulative numbers from transactions
  const totalConfirmedCommission = useMemo(() => {
    return transactions.reduce((sum, tx) => sum + tx.commissionEarned, 0);
  }, [transactions]);

  const totalConfirmedVolume = useMemo(() => {
    return transactions.reduce((sum, tx) => sum + tx.amount, 0);
  }, [transactions]);

  const depositTransactions = useMemo(() => {
    return transactions.filter((t) => t.type === 'deposit');
  }, [transactions]);

  const withdrawalTransactions = useMemo(() => {
    return transactions.filter((t) => t.type === 'withdrawal');
  }, [transactions]);

  const totalDepositCommissions = useMemo(() => {
    return depositTransactions.reduce((sum, tx) => sum + tx.commissionEarned, 0);
  }, [depositTransactions]);

  const totalWithdrawalCommissions = useMemo(() => {
    return withdrawalTransactions.reduce((sum, tx) => sum + tx.commissionEarned, 0);
  }, [withdrawalTransactions]);

  // Filtered transactions for display
  const filteredTransactions = useMemo(() => {
    return transactions.filter((tx) => {
      // Type match
      if (typeFilter !== 'all' && tx.type !== typeFilter) return false;
      // Method match
      if (methodFilter !== 'all' && tx.paymentMethod !== methodFilter) return false;
      // Search query
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesPlayer = tx.playerName.toLowerCase().includes(query);
        const matchesId = tx.id.toLowerCase().includes(query);
        const matchesRef = tx.referenceCode.toLowerCase().includes(query);
        const matchesPlayerId = tx.playerId.toLowerCase().includes(query);
        if (!matchesPlayer && !matchesId && !matchesRef && !matchesPlayerId) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'highest_commission') {
        return b.commissionEarned - a.commissionEarned;
      }
      if (sortBy === 'highest_amount') {
        return b.amount - a.amount;
      }
      return 0; // Default order is initial descending by time
    });
  }, [transactions, typeFilter, methodFilter, searchQuery, sortBy]);

  // Simulate a new confirmed transaction in real time
  const handleSimulateNewTransaction = () => {
    sfx.playCashRegisterSound();
    const isDeposit = Math.random() > 0.4;
    const methods: Array<ConfirmedTransaction['paymentMethod']> = [
      'Mobile Money',
      'USDT Crypto',
      'Bank Transfer',
      'Cash at Retail'
    ];
    const names = [
      'Kwame Mensah',
      'Tariq Al-Mansoor',
      'Dmitri Petrov',
      'Sofia Morales',
      'Jean-Luc Bakary',
      'Amara Okafor'
    ];

    const randomName = names[Math.floor(Math.random() * names.length)];
    const randomMethod = methods[Math.floor(Math.random() * methods.length)];
    const randomAmount = isDeposit
      ? Math.round(50 + Math.random() * 950)
      : Math.round(100 + Math.random() * 800);

    const rate = isDeposit ? 0.035 : 0.020;
    const earned = parseFloat((randomAmount * rate).toFixed(2));
    const newId = `TX-${Math.floor(100000 + Math.random() * 900000)}`;
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;

    const newTx: ConfirmedTransaction = {
      id: newId,
      referenceCode: `1X-${randomMethod.slice(0, 3).toUpperCase()}-${Math.floor(1000000 + Math.random() * 9000000)}`,
      playerId: `usr_${Math.floor(10000 + Math.random() * 90000)}`,
      playerName: randomName,
      type: isDeposit ? 'deposit' : 'withdrawal',
      amount: randomAmount,
      commissionRate: rate,
      commissionEarned: earned,
      paymentMethod: randomMethod,
      status: 'confirmed',
      timestamp: 'Just now',
      completedAtTime: timeStr,
      cashierTerminalId: 'TERM-01-MAIN'
    };

    setTransactions((prev) => [newTx, ...prev]);
    setUnsettledBalance((prev) => parseFloat((prev + earned).toFixed(2)));
    showToast(`⚡ Confirmed ${isDeposit ? 'Deposit' : 'Withdrawal'} of $${randomAmount.toLocaleString()}! Credited +$${earned.toFixed(2)} commission.`);
  };

  // Export CSV function
  const handleExportCSV = () => {
    sfx.playClick();
    const headers = [
      'Transaction ID',
      'Reference Code',
      'Player ID',
      'Player Name',
      'Type',
      'Amount (USD)',
      'Commission Rate',
      'Commission Earned (USD)',
      'Payment Method',
      'Status',
      'Timestamp',
      'Terminal ID'
    ];

    const rows = filteredTransactions.map((tx) => [
      tx.id,
      tx.referenceCode,
      tx.playerId,
      `"${tx.playerName}"`,
      tx.type.toUpperCase(),
      tx.amount.toFixed(2),
      `${(tx.commissionRate * 100).toFixed(1)}%`,
      tx.commissionEarned.toFixed(2),
      `"${tx.paymentMethod}"`,
      tx.status.toUpperCase(),
      `"${tx.timestamp}"`,
      tx.cashierTerminalId
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `1xbet_agent_commissions_${activePeriod}_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast(`Exported ${filteredTransactions.length} transactions to CSV.`);
  };

  // Handle simulated payout
  const handleRequestPayout = () => {
    if (unsettledBalance <= 0) return;
    sfx.playSuccessChime();
    const withdrawn = unsettledBalance;
    setUnsettledBalance(0);
    setIsPayoutModalOpen(false);
    setPayoutSuccessMsg(`Successfully disbursed $${withdrawn.toFixed(2)} to your connected USDT TRC-20 wallet.`);
    setTimeout(() => setPayoutSuccessMsg(null), 6000);
  };

  // Find max earnings in current trend for chart scaling
  const maxTrendEarnings = Math.max(...currentSummary.trendData.map(d => d.earnings), 1);

  return (
    <section id="commission-dashboard" className="py-14 lg:py-20 bg-[#070c18] border-b border-slate-800/80 relative">
      {/* Background glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#0084ff]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Control Bar & Agent ID Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-slate-800">
          <div>
            <div className="flex items-center flex-wrap gap-2.5 text-xs mb-2">
              <span className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#0084ff]/15 text-[#0084ff] border border-[#0084ff]/30 font-bold tracking-wider uppercase">
                <ShieldCheck className="w-3.5 h-3.5" />
                1XBET Verified Cashier
              </span>
              <span className="font-mono text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800 text-[11px]">
                Agent Terminal: <span className="text-white font-semibold">#AGT-8829-PRO</span>
              </span>
              <span className="flex items-center gap-1.5 text-emerald-400 font-medium text-[11px] bg-emerald-950/40 border border-emerald-500/30 px-2 py-0.5 rounded">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live Liquidity Node
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight flex items-center gap-3">
              <span>Commission Tracking Dashboard</span>
              <span className="text-xs px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30 font-semibold tracking-normal hidden sm:inline-block">
                Gold Tier (3.5% IN / 2.0% OUT)
              </span>
            </h1>

            <p className="mt-1.5 text-sm text-slate-300 max-w-2xl">
              Monitor real-time earned commissions, audit confirmed deposit/withdrawal slips, and review comparative daily, weekly, and monthly settlement yields.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center flex-wrap gap-3">
            <button
              onClick={handleSimulateNewTransaction}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#0084ff] to-cyan-500 hover:from-[#0072de] hover:to-cyan-600 active:scale-95 text-white text-xs font-bold shadow-lg shadow-blue-500/20 transition-all cursor-pointer"
              title="Inject a live confirmed transaction to see metrics and ledger update in real time"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Simulate Confirmed TX</span>
            </button>

            <button
              onClick={() => setIsPayoutModalOpen(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600/20 border border-emerald-500/40 hover:bg-emerald-600/30 active:scale-95 text-emerald-300 text-xs font-bold transition-all cursor-pointer"
            >
              <Wallet className="w-4 h-4 text-emerald-400" />
              <span>Request Payout</span>
            </button>

            <button
              onClick={handleExportCSV}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 active:scale-95 text-slate-300 hover:text-white text-xs font-medium transition-all cursor-pointer"
              title="Download confirmed transactions as CSV file"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        {/* Success Banner if payout triggered */}
        {payoutSuccessMsg && (
          <div className="mt-6 p-4 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-200 text-xs flex items-center justify-between animate-fadeIn">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>{payoutSuccessMsg}</span>
            </div>
            <button onClick={() => setPayoutSuccessMsg(null)} className="text-emerald-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* 1. TOP STATS CARDS: TOTAL EARNINGS & KEY AGENT METRICS */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {/* Card 1: Total Commissions Earned */}
          <div className="p-5 rounded-2xl bg-[#0c1426] border border-slate-800/90 hover:border-[#0084ff]/50 transition-all shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#0084ff]/10 rounded-full blur-2xl group-hover:bg-[#0084ff]/20 transition-all" />
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Total Net Commissions
              </span>
              <div className="w-8 h-8 rounded-lg bg-[#0084ff]/20 flex items-center justify-center text-[#0084ff]">
                <DollarSign className="w-4 h-4" />
              </div>
            </div>
            <div className="text-3xl font-black font-mono text-white tracking-tight tabular-nums">
              ${(totalConfirmedCommission + 4500).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <div className="mt-2.5 flex items-center justify-between text-xs">
              <span className="flex items-center gap-1 text-emerald-400 font-bold font-mono">
                <TrendingUp className="w-3.5 h-3.5" />
                +{currentSummary.growthPercentage}%
              </span>
              <span className="text-slate-400">vs previous period</span>
            </div>
          </div>

          {/* Card 2: Deposits Commission */}
          <div className="p-5 rounded-2xl bg-[#0c1426] border border-slate-800/90 hover:border-emerald-500/50 transition-all shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/20 transition-all" />
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Deposit Commissions (IN)
              </span>
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                <ArrowDownLeft className="w-4 h-4" />
              </div>
            </div>
            <div className="text-3xl font-black font-mono text-emerald-400 tracking-tight tabular-nums">
              ${(totalDepositCommissions + 3100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <div className="mt-2.5 flex items-center justify-between text-xs text-slate-400">
              <span className="font-mono text-slate-300 font-medium">3.5% Avg Yield</span>
              <span>{depositTransactions.length + 195} confirmed deposits</span>
            </div>
          </div>

          {/* Card 3: Withdrawals Commission */}
          <div className="p-5 rounded-2xl bg-[#0c1426] border border-slate-800/90 hover:border-cyan-500/50 transition-all shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/20 transition-all" />
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Withdrawal Commissions (OUT)
              </span>
              <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>
            <div className="text-3xl font-black font-mono text-cyan-300 tracking-tight tabular-nums">
              ${(totalWithdrawalCommissions + 1400).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <div className="mt-2.5 flex items-center justify-between text-xs text-slate-400">
              <span className="font-mono text-slate-300 font-medium">2.0% Cashout Fee</span>
              <span>{withdrawalTransactions.length + 110} customer cashouts</span>
            </div>
          </div>

          {/* Card 4: Unsettled Balance / Instant Payout */}
          <div className="p-5 rounded-2xl bg-gradient-to-br from-[#0c1426] to-[#0f1d38] border border-slate-800/90 hover:border-amber-500/50 transition-all shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/10 rounded-full blur-2xl group-hover:bg-amber-500/20 transition-all" />
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-amber-300/90 uppercase tracking-wider">
                Ready for Payout
              </span>
              <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center text-amber-400">
                <Wallet className="w-4 h-4" />
              </div>
            </div>
            <div className="text-3xl font-black font-mono text-amber-400 tracking-tight tabular-nums">
              ${unsettledBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <div className="mt-2.5 flex items-center justify-between text-xs">
              <span className="text-slate-400">Instant TRC20 / Bank</span>
              <button
                onClick={() => setIsPayoutModalOpen(true)}
                className="text-[#0084ff] hover:text-cyan-300 font-bold underline cursor-pointer"
              >
                Withdraw Now
              </button>
            </div>
          </div>
        </div>

        {/* 2. PERFORMANCE SUMMARY OVER DIFFERENT PERIODS (DAILY, WEEKLY, MONTHLY) */}
        <div className="mt-10 bg-[#0c1426] rounded-2xl border border-slate-800 p-6 sm:p-8 shadow-xl">
          {/* Header & Period Switcher */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0084ff] mb-1">
                <BarChart2 className="w-4 h-4 text-[#0084ff]" />
                <span>Multi-Period Yield Analysis</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                Performance Summary &amp; Earnings Velocity
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                {currentSummary.dateRangeLabel} &bull; Comparing turnover velocity and net commission payouts.
              </p>
            </div>

            {/* Interactive Period Toggle */}
            <div className="flex items-center p-1 bg-slate-900/90 rounded-xl border border-slate-800 self-start md:self-auto">
              {(['daily', 'weekly', 'monthly'] as const).map((period) => {
                const isActive = activePeriod === period;
                return (
                  <button
                    key={period}
                    onClick={() => {
                      sfx.playClick();
                      setActivePeriod(period);
                      setActiveBarIndex(null);
                    }}
                    className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#0084ff] text-white shadow-md shadow-blue-500/25'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                    }`}
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span className="capitalize">{period}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Period Summary Metric Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 my-6">
            {/* Metric 1 */}
            <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800/80">
              <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Period Earnings
              </div>
              <div className="text-lg sm:text-xl font-black font-mono text-emerald-400 mt-1 tabular-nums">
                ${currentSummary.totalEarnings.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </div>
              <div className="text-[10px] text-emerald-400 font-mono mt-0.5">
                +{currentSummary.growthPercentage}% growth
              </div>
            </div>

            {/* Metric 2 */}
            <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800/80">
              <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Turnover Volume
              </div>
              <div className="text-lg sm:text-xl font-black font-mono text-white mt-1 tabular-nums">
                ${currentSummary.totalVolume.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">
                Total cash handled
              </div>
            </div>

            {/* Metric 3 */}
            <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800/80">
              <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Confirmed TXs
              </div>
              <div className="text-lg sm:text-xl font-black font-mono text-cyan-300 mt-1 tabular-nums">
                {currentSummary.transactionCount}
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">
                {currentSummary.depositCount} in / {currentSummary.withdrawalCount} out
              </div>
            </div>

            {/* Metric 4 */}
            <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800/80">
              <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Avg Ticket Size
              </div>
              <div className="text-lg sm:text-xl font-black font-mono text-white mt-1 tabular-nums">
                ${currentSummary.avgTicketSize.toFixed(2)}
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">
                Per player transaction
              </div>
            </div>

            {/* Metric 5 */}
            <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800/80">
              <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Effective Margin
              </div>
              <div className="text-lg sm:text-xl font-black font-mono text-amber-400 mt-1 tabular-nums">
                {currentSummary.avgCommissionRate}%
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">
                Blended commission %
              </div>
            </div>

            {/* Metric 6 */}
            <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800/80">
              <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Sub-Agent RevShare
              </div>
              <div className="text-lg sm:text-xl font-black font-mono text-[#0084ff] mt-1 tabular-nums">
                ${currentSummary.subAffiliateEarnings.toFixed(2)}
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">
                Passive referral cut
              </div>
            </div>
          </div>

          {/* Interactive Trend Bar Visualization */}
          <div className="mt-6 pt-6 border-t border-slate-800">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                <span>Earnings Distribution Timeline ({activePeriod.toUpperCase()})</span>
              </span>
              <div className="flex items-center gap-4 text-xs">
                <span className="flex items-center gap-1.5 text-slate-300">
                  <span className="w-2.5 h-2.5 rounded bg-emerald-400 inline-block" />
                  Deposit Commission (3.5%)
                </span>
                <span className="flex items-center gap-1.5 text-slate-300">
                  <span className="w-2.5 h-2.5 rounded bg-[#0084ff] inline-block" />
                  Withdrawal Commission (2.0%)
                </span>
              </div>
            </div>

            {/* Bar chart container */}
            <div className="h-44 sm:h-52 w-full flex items-end gap-2 sm:gap-4 pt-4 pb-2 px-2 bg-slate-900/50 rounded-xl border border-slate-800/80">
              {currentSummary.trendData.map((data, index) => {
                const heightPercent = Math.max(8, Math.round((data.earnings / maxTrendEarnings) * 100));
                const depositRatio = data.earnings > 0 ? (data.depositEarnings / data.earnings) * 100 : 70;
                const withdrawalRatio = 100 - depositRatio;
                const isSelected = activeBarIndex === index;

                return (
                  <div
                    key={index}
                    onClick={() => {
                      sfx.playClick();
                      setActiveBarIndex(isSelected ? null : index);
                    }}
                    className="flex-1 h-full flex flex-col justify-end items-center group cursor-pointer relative"
                  >
                    {/* Tooltip on hover or click */}
                    <div
                      className={`absolute -top-14 z-20 px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-center whitespace-nowrap shadow-xl pointer-events-none transition-all ${
                        isSelected || 'group-hover:opacity-100 group-hover:scale-100 opacity-0 scale-95'
                      }`}
                    >
                      <div className="text-[10px] text-slate-400 font-medium">{data.date}</div>
                      <div className="text-xs font-bold font-mono text-emerald-400">
                        ${data.earnings.toFixed(2)} earned
                      </div>
                      <div className="text-[9px] text-slate-300 font-mono">
                        Vol: ${data.volume.toLocaleString()} ({data.count} TX)
                      </div>
                    </div>

                    {/* Visual Segmented Bar */}
                    <div
                      style={{ height: `${heightPercent}%` }}
                      className={`w-full max-w-[50px] rounded-t-md overflow-hidden flex flex-col justify-end transition-all duration-300 ${
                        isSelected
                          ? 'ring-2 ring-white shadow-lg shadow-blue-500/30'
                          : 'group-hover:opacity-90'
                      }`}
                    >
                      <div
                        style={{ height: `${withdrawalRatio}%` }}
                        className="bg-[#0084ff] w-full transition-all"
                        title={`Withdrawals: $${data.withdrawalEarnings.toFixed(2)}`}
                      />
                      <div
                        style={{ height: `${depositRatio}%` }}
                        className="bg-emerald-400 w-full transition-all"
                        title={`Deposits: $${data.depositEarnings.toFixed(2)}`}
                      />
                    </div>

                    {/* Bar Label */}
                    <span className="text-[10px] sm:text-xs text-slate-400 font-medium mt-2 truncate max-w-full text-center">
                      {data.label}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="text-right text-[11px] text-slate-500 mt-2 font-mono">
              Click any bar to inspect segment breakdown &amp; volume
            </div>
          </div>

          {/* Quick Period Comparison Matrix */}
          <div className="mt-8 pt-6 border-t border-slate-800">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#0084ff]" />
              <span>Cross-Period Benchmark Matrix</span>
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="pb-2.5 font-bold uppercase tracking-wider">Period Horizon</th>
                    <th className="pb-2.5 font-bold uppercase tracking-wider">Gross Volume</th>
                    <th className="pb-2.5 font-bold uppercase tracking-wider">Deposit Cut (3.5%)</th>
                    <th className="pb-2.5 font-bold uppercase tracking-wider">Withdrawal Cut (2.0%)</th>
                    <th className="pb-2.5 font-bold uppercase tracking-wider">Sub-Affiliates</th>
                    <th className="pb-2.5 font-bold uppercase tracking-wider text-right">Net Commission</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-mono">
                  <tr className={`hover:bg-slate-900/50 transition-colors ${activePeriod === 'daily' ? 'bg-[#0084ff]/10 text-white font-bold' : 'text-slate-300'}`}>
                    <td className="py-2.5 font-sans font-semibold flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                      Daily (Today, Oct 17)
                    </td>
                    <td className="py-2.5">${PERIOD_DATA.daily.totalVolume.toLocaleString()}</td>
                    <td className="py-2.5 text-emerald-400">+${PERIOD_DATA.daily.depositEarnings.toFixed(2)}</td>
                    <td className="py-2.5 text-cyan-300">+${PERIOD_DATA.daily.withdrawalEarnings.toFixed(2)}</td>
                    <td className="py-2.5 text-slate-400">+${PERIOD_DATA.daily.subAffiliateEarnings.toFixed(2)}</td>
                    <td className="py-2.5 text-right font-black text-emerald-400">
                      ${PERIOD_DATA.daily.totalEarnings.toFixed(2)}
                    </td>
                  </tr>

                  <tr className={`hover:bg-slate-900/50 transition-colors ${activePeriod === 'weekly' ? 'bg-[#0084ff]/10 text-white font-bold' : 'text-slate-300'}`}>
                    <td className="py-2.5 font-sans font-semibold flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#0084ff]" />
                      Weekly (Past 7 Days)
                    </td>
                    <td className="py-2.5">${PERIOD_DATA.weekly.totalVolume.toLocaleString()}</td>
                    <td className="py-2.5 text-emerald-400">+${PERIOD_DATA.weekly.depositEarnings.toFixed(2)}</td>
                    <td className="py-2.5 text-cyan-300">+${PERIOD_DATA.weekly.withdrawalEarnings.toFixed(2)}</td>
                    <td className="py-2.5 text-slate-400">+${PERIOD_DATA.weekly.subAffiliateEarnings.toFixed(2)}</td>
                    <td className="py-2.5 text-right font-black text-emerald-400">
                      ${PERIOD_DATA.weekly.totalEarnings.toFixed(2)}
                    </td>
                  </tr>

                  <tr className={`hover:bg-slate-900/50 transition-colors ${activePeriod === 'monthly' ? 'bg-[#0084ff]/10 text-white font-bold' : 'text-slate-300'}`}>
                    <td className="py-2.5 font-sans font-semibold flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-amber-400" />
                      Monthly (October MTD)
                    </td>
                    <td className="py-2.5">${PERIOD_DATA.monthly.totalVolume.toLocaleString()}</td>
                    <td className="py-2.5 text-emerald-400">+${PERIOD_DATA.monthly.depositEarnings.toFixed(2)}</td>
                    <td className="py-2.5 text-cyan-300">+${PERIOD_DATA.monthly.withdrawalEarnings.toFixed(2)}</td>
                    <td className="py-2.5 text-slate-400">+${PERIOD_DATA.monthly.subAffiliateEarnings.toFixed(2)}</td>
                    <td className="py-2.5 text-right font-black text-emerald-400">
                      ${PERIOD_DATA.monthly.totalEarnings.toFixed(2)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* 3. RECENT CONFIRMED TRANSACTIONS LEDGER */}
        <div className="mt-10 bg-[#0c1426] rounded-2xl border border-slate-800 p-6 sm:p-8 shadow-xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Real-Time Cashier Journal</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                Recent Confirmed Transactions
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                Audited ledger of player deposits &amp; payouts confirmed through your cashier node with instantaneous commission settlement.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-slate-400">
                Showing <span className="text-white font-bold">{filteredTransactions.length}</span> of {transactions.length} entries
              </span>
            </div>
          </div>

          {/* Filters & Search Control Bar */}
          <div className="my-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center">
            {/* Search Input */}
            <div className="lg:col-span-4 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search player, user ID, or TX ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#0084ff]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Type Filter Buttons */}
            <div className="lg:col-span-3 flex items-center p-1 bg-slate-900 rounded-xl border border-slate-800">
              <button
                onClick={() => { sfx.playClick(); setTypeFilter('all'); }}
                className={`flex-1 py-1.5 px-2 text-center text-xs font-semibold rounded-lg transition-all ${
                  typeFilter === 'all'
                    ? 'bg-[#0084ff] text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                All
              </button>
              <button
                onClick={() => { sfx.playClick(); setTypeFilter('deposit'); }}
                className={`flex-1 py-1.5 px-2 text-center text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1 ${
                  typeFilter === 'deposit'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <ArrowDownLeft className="w-3 h-3 text-emerald-300" />
                <span>Deposits</span>
              </button>
              <button
                onClick={() => { sfx.playClick(); setTypeFilter('withdrawal'); }}
                className={`flex-1 py-1.5 px-2 text-center text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1 ${
                  typeFilter === 'withdrawal'
                    ? 'bg-cyan-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <ArrowUpRight className="w-3 h-3 text-cyan-200" />
                <span>Payouts</span>
              </button>
            </div>

            {/* Payment Method Selector */}
            <div className="lg:col-span-3">
              <select
                value={methodFilter}
                onChange={(e) => { sfx.playClick(); setMethodFilter(e.target.value); }}
                className="w-full py-2 px-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-[#0084ff] cursor-pointer"
              >
                <option value="all">All Payment Channels</option>
                <option value="Mobile Money">Mobile Money (MTN / Orange)</option>
                <option value="USDT Crypto">USDT Crypto (TRC-20)</option>
                <option value="Bank Transfer">Local Bank Transfer</option>
                <option value="Cash at Retail">Cash at Retail Counter</option>
              </select>
            </div>

            {/* Sort Order Selector */}
            <div className="lg:col-span-2">
              <select
                value={sortBy}
                onChange={(e) => { sfx.playClick(); setSortBy(e.target.value as any); }}
                className="w-full py-2 px-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-[#0084ff] cursor-pointer"
              >
                <option value="latest">Sort: Latest First</option>
                <option value="highest_commission">Highest Commission</option>
                <option value="highest_amount">Highest Amount</option>
              </select>
            </div>
          </div>

          {/* Transactions Table (Desktop) / Cards (Mobile) */}
          {filteredTransactions.length === 0 ? (
            <div className="py-12 text-center border border-dashed border-slate-800 rounded-xl">
              <Filter className="w-8 h-8 text-slate-500 mx-auto mb-2" />
              <p className="text-sm text-slate-300 font-medium">No confirmed transactions match your filter</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setTypeFilter('all');
                  setMethodFilter('all');
                }}
                className="mt-3 text-xs text-[#0084ff] hover:underline font-bold"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 font-bold uppercase tracking-wider text-[11px]">
                    <th className="py-3 px-3">Transaction</th>
                    <th className="py-3 px-3">Player / Account</th>
                    <th className="py-3 px-3">Payment Channel</th>
                    <th className="py-3 px-3 text-right">Processed Amount</th>
                    <th className="py-3 px-3 text-right">Commission Rate</th>
                    <th className="py-3 px-3 text-right">Net Earned</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 px-3 text-center">Receipt</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {filteredTransactions.map((tx) => {
                    const isDeposit = tx.type === 'deposit';
                    return (
                      <tr
                        key={tx.id}
                        className="hover:bg-slate-900/60 transition-colors group"
                      >
                        {/* Transaction ID & Time */}
                        <td className="py-3 px-3">
                          <div className="flex items-center gap-2">
                            <div
                              className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                                isDeposit
                                  ? 'bg-emerald-500/15 text-emerald-400'
                                  : 'bg-cyan-500/15 text-cyan-400'
                              }`}
                            >
                              {isDeposit ? (
                                <ArrowDownLeft className="w-4 h-4" />
                              ) : (
                                <ArrowUpRight className="w-4 h-4" />
                              )}
                            </div>
                            <div>
                              <div className="flex items-center gap-1.5">
                                <span className="font-mono font-bold text-white text-xs">
                                  {tx.id}
                                </span>
                                <button
                                  onClick={() => handleCopy(tx.id, tx.id)}
                                  className="text-slate-500 hover:text-white transition-colors"
                                  title="Copy TX ID"
                                >
                                  {copiedId === tx.id ? (
                                    <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                                  ) : (
                                    <Copy className="w-3 h-3" />
                                  )}
                                </button>
                              </div>
                              <div className="text-[10px] text-slate-400 flex items-center gap-1">
                                <Clock className="w-2.5 h-2.5" />
                                <span>{tx.timestamp}</span>
                              </div>
                            </div>
                          </div>
                        </td>

                        {/* Player */}
                        <td className="py-3 px-3">
                          <div className="font-semibold text-white">{tx.playerName}</div>
                          <div className="text-[10px] font-mono text-slate-400">{tx.playerId}</div>
                        </td>

                        {/* Payment Channel */}
                        <td className="py-3 px-3">
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium bg-slate-900 text-slate-200 border border-slate-800">
                            {tx.paymentMethod}
                          </span>
                        </td>

                        {/* Processed Amount */}
                        <td className="py-3 px-3 text-right font-mono font-bold text-white tabular-nums">
                          ${tx.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                        </td>

                        {/* Commission Rate */}
                        <td className="py-3 px-3 text-right font-mono text-slate-300">
                          <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[11px]">
                            {(tx.commissionRate * 100).toFixed(1)}%
                          </span>
                        </td>

                        {/* Net Earned */}
                        <td className="py-3 px-3 text-right">
                          <span className="font-mono font-black text-sm text-emerald-400 tabular-nums">
                            +${tx.commissionEarned.toFixed(2)}
                          </span>
                        </td>

                        {/* Status */}
                        <td className="py-3 px-3">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-950/60 text-emerald-300 border border-emerald-500/30 uppercase tracking-wider">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                            Confirmed
                          </span>
                        </td>

                        {/* Receipt Button */}
                        <td className="py-3 px-3 text-center">
                          <button
                            onClick={() => {
                              sfx.playClick();
                              setSelectedTx(tx);
                            }}
                            className="px-2.5 py-1 text-[11px] font-semibold text-[#0084ff] hover:text-white hover:bg-[#0084ff]/20 rounded-md border border-[#0084ff]/30 transition-all cursor-pointer"
                          >
                            Slip
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* Table Footer info */}
          <div className="mt-4 pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-3">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>All confirmed transactions are reconciled with the central 1XBET cashier core within &lt;1 second.</span>
            </div>
            <div className="font-mono text-slate-400">
              Total Filtered Commissions:{' '}
              <span className="text-emerald-400 font-bold">
                +${filteredTransactions.reduce((acc, t) => acc + t.commissionEarned, 0).toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* MODAL 1: TRANSACTION AUDIT & RECEIPT SLIP */}
      {selectedTx && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#0c1426] border border-slate-700 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl relative">
            {/* Modal Header */}
            <div className="p-4 sm:p-5 bg-gradient-to-r from-blue-950 to-slate-900 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded bg-[#0084ff] text-white flex items-center justify-center font-bold text-xs">
                  1X
                </span>
                <div>
                  <h4 className="text-sm font-bold text-white">Cashier Voucher &amp; Audit Slip</h4>
                  <p className="text-[10px] text-slate-400 font-mono">Ref: {selectedTx.referenceCode}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedTx(null)}
                className="text-slate-400 hover:text-white p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Receipt Body */}
            <div className="p-6 space-y-4 text-xs font-mono">
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-center space-y-1">
                <div className="text-[11px] text-slate-400 uppercase tracking-wider font-sans">
                  {selectedTx.type === 'deposit' ? 'Customer Deposit Receipt' : 'Customer Cashout Voucher'}
                </div>
                <div className="text-2xl font-black text-white">
                  ${selectedTx.amount.toFixed(2)}
                </div>
                <div className="text-emerald-400 font-bold text-sm">
                  Agent Commission: +${selectedTx.commissionEarned.toFixed(2)}
                </div>
              </div>

              <div className="space-y-2.5 border-t border-b border-slate-800 py-3 text-slate-300">
                <div className="flex justify-between">
                  <span className="text-slate-400 font-sans">Transaction ID:</span>
                  <span className="text-white font-bold">{selectedTx.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 font-sans">Player Name:</span>
                  <span className="text-white">{selectedTx.playerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 font-sans">Player Account:</span>
                  <span className="text-slate-300">{selectedTx.playerId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 font-sans">Payment Channel:</span>
                  <span className="text-white">{selectedTx.paymentMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 font-sans">Tier Rate Applied:</span>
                  <span className="text-amber-400">{(selectedTx.commissionRate * 100).toFixed(1)}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 font-sans">Settlement Node:</span>
                  <span className="text-cyan-300">{selectedTx.cashierTerminalId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 font-sans">Timestamp:</span>
                  <span>{selectedTx.timestamp} ({selectedTx.completedAtTime})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 font-sans">Status:</span>
                  <span className="text-emerald-400 font-bold uppercase">Confirmed &amp; Disbursed</span>
                </div>
              </div>

              {/* Watermark / Digital Signature */}
              <div className="p-2.5 rounded bg-slate-900/80 border border-slate-800/80 text-[10px] text-slate-400 flex items-center justify-between">
                <span>Cryptographic SHA256 Signature</span>
                <span className="text-emerald-400 font-bold">VERIFIED OK</span>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-end gap-2">
              <button
                onClick={() => {
                  sfx.playClick();
                  showToast('Voucher sent to local thermal printer spooler.');
                }}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-900 text-slate-200 hover:text-white border border-slate-800 text-xs font-semibold cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Thermal Slip</span>
              </button>
              <button
                onClick={() => setSelectedTx(null)}
                className="px-4 py-2 rounded-lg bg-[#0084ff] hover:bg-[#0072de] text-white text-xs font-bold cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: REQUEST PAYOUT MODAL */}
      {isPayoutModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#0c1426] border border-slate-700 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">
            <div className="p-5 bg-gradient-to-r from-emerald-950 to-slate-900 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Wallet className="w-5 h-5 text-emerald-400" />
                <h4 className="text-base font-bold text-white">Disburse Earned Commissions</h4>
              </div>
              <button
                onClick={() => setIsPayoutModalOpen(false)}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center">
                <div className="text-slate-400 uppercase tracking-wider text-[11px]">
                  Available Unsettled Commission
                </div>
                <div className="text-3xl font-black font-mono text-emerald-400 mt-1">
                  ${unsettledBalance.toFixed(2)}
                </div>
                <div className="text-[11px] text-slate-500 mt-1">
                  Zero processing fees for 1XBET Certified Agents
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  Payout Destination
                </label>
                <select className="w-full py-2 px-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white">
                  <option>USDT Wallet (TRC-20) - TX89...w4Qp [Default]</option>
                  <option>MTN Mobile Money - (+233 24 581 0294)</option>
                  <option>Standard Chartered Bank - Acct ****4810</option>
                </select>
              </div>

              <div className="p-3 rounded-lg bg-blue-950/40 border border-blue-500/30 text-slate-300 text-[11px] leading-relaxed">
                Commissions are transferred immediately upon confirmation. No lockups, rolling reserves, or payout threshold limits.
              </div>
            </div>

            <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-end gap-3">
              <button
                onClick={() => setIsPayoutModalOpen(false)}
                className="px-3.5 py-2 rounded-lg text-slate-400 hover:text-white text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={handleRequestPayout}
                disabled={unsettledBalance <= 0}
                className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs uppercase tracking-wider transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shadow-lg shadow-emerald-500/20"
              >
                Confirm Payout (${unsettledBalance.toFixed(2)})
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 border border-[#0084ff] text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 text-xs animate-bounce font-medium">
          <Sparkles className="w-4 h-4 text-cyan-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </section>
  );
};
