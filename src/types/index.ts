export type Role = 'OWNER' | 'ADMIN' | 'MANAGER' | 'ACCOUNTING';
export type TalentStatus = 'ACTIVE' | 'HIATUS' | 'RETIRED';
export type ContractType = 'TEMPLATE_A' | 'TEMPLATE_B' | 'CUSTOM';
export type DeductionType = 'TAX' | 'EQUIPMENT' | 'ILLUSTRATION' | 'ADVANCE_PAY' | 'OTHER';
export type SettlementStatus = 'DRAFT' | 'FINALIZED' | 'PAID';

export interface LiverStats {
  talentId: string;
  totalFollowers: number;
  avgCCV: number;
  totalSubscribers: number;
  totalGiftPoints: number;
  history: {
    date: string;
    followers: number;
    ccv: number;
    giftPoints: number;
  }[];
}

export interface Organization {
  id: string;
  name: string;
  plan: 'FREE' | 'STARTER' | 'PRO';
}

export interface User {
  id: string;
  orgId: string;
  name: string;
  email: string;
  role: Role;
  avatarUrl?: string;
}

export interface Talent {
  id: string;
  orgId: string;
  name: string;
  activityName: string;
  email: string;
  status: TalentStatus;
  startDate: string; // ISO Date
  managerId: string;
  avatarUrl?: string; // Placeholder for UI
  memo?: string;
}

export interface Contract {
  id: string;
  talentId: string;
  startDate: string;
  endDate?: string;
  rewardRate: number; // e.g. 0.50 (50%)
  contractType: ContractType;
  // Simplified deduction rules for MVP (just text or basic JSON structure)
  deductionRules: {
    marketingSupport?: boolean;
    minPayout?: number;
  };
}

export interface RevenueItem {
  id: string;
  importId?: string; // Linked to a batch import
  talentId: string;
  date: string;
  amount: number;
  category: string; // 'SUPERCHAT', 'MEMBERSHIP', etc.
  platform: string; // 'YOUTUBE', 'TWITCH'
  memo?: string;
}

export interface DeductionItem {
  id: string;
  talentId: string;
  targetMonth: string; // YYYY-MM
  amount: number;
  type: DeductionType;
  description: string;
}

export interface MonthlySettlement {
  id: string;
  talentId: string;
  targetMonth: string; // YYYY-MM
  totalSales: number;
  totalDeductions: number;
  rewardAmount: number; // Final payout to liver
  status: SettlementStatus;
  generatedAt?: string;
}
