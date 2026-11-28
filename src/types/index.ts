export type TransactionType = 'deposit' | 'withdrawal';

export interface WalletTransaction {
  id: string;
  playerId: string;
  playerName: string;
  type: TransactionType;
  amount: number;
  commissionRate: number; // e.g. 0.035 for 3.5%
  commissionAmount: number;
  paymentMethod: 'Bank Transfer' | 'Mobile Money' | 'USDT Crypto' | 'Cash at Retail';
  status: 'pending' | 'approved' | 'rejected' | 'flagged';
  timestamp: string;
  isFraud?: boolean;
  fraudReason?: string;
  otpCode: string;
}

export interface AgentStats {
  floatBalance: number;
  totalVolume: number;
  totalCommissions: number;
  processedCount: number;
  accuracyRate: number;
  reputationScore: number;
}

export interface LeaderboardEntry {
  rank: number;
  agentName: string;
  country: string;
  countryFlag: string;
  volumeProcessed: number;
  points: number;
  currentPrize: string;
}

export interface AgentApplication {
  contactType: 'telegram' | 'email';
  contactValue: string;
  fullName: string;
  country: string;
  city: string;
  startingFloat: string;
  notes?: string;
}

export type PeriodType = 'daily' | 'weekly' | 'monthly';

export interface ConfirmedTransaction {
  id: string;
  referenceCode: string;
  playerId: string;
  playerName: string;
  type: TransactionType;
  amount: number;
  commissionRate: number; // e.g. 0.035 for 3.5%
  commissionEarned: number;
  paymentMethod: 'Bank Transfer' | 'Mobile Money' | 'USDT Crypto' | 'Cash at Retail';
  status: 'confirmed' | 'settled';
  timestamp: string; // ISO date or readable string
  completedAtTime: string; // formatted time e.g. "13:42:10"
  cashierTerminalId: string;
}

export interface PeriodSummary {
  period: PeriodType;
  title: string;
  dateRangeLabel: string;
  totalEarnings: number;
  depositEarnings: number;
  withdrawalEarnings: number;
  subAffiliateEarnings: number;
  totalVolume: number;
  depositVolume: number;
  withdrawalVolume: number;
  transactionCount: number;
  depositCount: number;
  withdrawalCount: number;
  avgCommissionRate: number;
  avgTicketSize: number;
  growthPercentage: number;
  trendData: Array<{
    label: string;
    date: string;
    earnings: number;
    depositEarnings: number;
    withdrawalEarnings: number;
    volume: number;
    count: number;
  }>;
}
