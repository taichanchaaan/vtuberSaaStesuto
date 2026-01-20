import { Organization, User, Talent, Contract, RevenueItem, DeductionItem, MonthlySettlement, LiverStats } from '@/types';

// Initial Mock Data (Preserved)
const MOCK_ORG: Organization = {
    id: 'org-1',
    name: 'Holostar Agency (Demo)',
    plan: 'STARTER',
};

// ... Users (Same as before, preserving brevity)
const MOCK_USERS: User[] = [
    { id: 'u-1', orgId: 'org-1', name: 'Admin Manager', email: 'admin@demo.com', role: 'ADMIN' },
    { id: 'u-2', orgId: 'org-1', name: 'Keiri-san', email: 'accounting@demo.com', role: 'ACCOUNTING' },
    { id: 'u-3', orgId: 'org-1', name: 'Yamada Manager', email: 'manager@demo.com', role: 'MANAGER' },
];

let talents: Talent[] = [
    { id: 't-1', orgId: 'org-1', name: 'Hoshimachi Suisei', activityName: 'Suisei-chan', email: 'suisei@demo.com', status: 'ACTIVE', startDate: '2023-01-01', managerId: 'u-3', memo: 'Top earner' },
    { id: 't-2', orgId: 'org-1', name: 'Usada Pekora', activityName: 'Peko-chan', email: 'peko@demo.com', status: 'ACTIVE', startDate: '2023-02-01', managerId: 'u-3' },
    { id: 't-3', orgId: 'org-1', name: 'Retired Liver', activityName: 'Old-chan', email: 'old@demo.com', status: 'RETIRED', startDate: '2022-01-01', managerId: 'u-1' },
];

let contracts: Contract[] = [
    { id: 'c-1', talentId: 't-1', startDate: '2023-01-01', rewardRate: 0.50, contractType: 'TEMPLATE_A', deductionRules: {} },
    { id: 'c-2', talentId: 't-2', startDate: '2023-02-01', rewardRate: 0.40, contractType: 'TEMPLATE_B', deductionRules: {} },
];

let revenues: RevenueItem[] = [];
let deductions: DeductionItem[] = [];
let settlements: MonthlySettlement[] = [];

// Helper to simulate delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const MockService = {
    getOrg: async () => { await delay(200); return MOCK_ORG; },
    getUsers: async () => { await delay(200); return MOCK_USERS; },

    getTalents: async () => { await delay(300); return talents; }, // Changed to use dynamic var
    getTalentById: async (id: string) => { await delay(100); return talents.find(t => t.id === id); },

    addTalent: async (talent: Talent, contract: Contract) => {
        await delay(500);
        talents = [...talents, talent];
        contracts = [...contracts, contract];
        return talent;
    },

    updateTalent: async (talentId: string, updates: Partial<Talent>) => {
        await delay(300);
        talents = talents.map(t => t.id === talentId ? { ...t, ...updates } : t);
        return talents.find(t => t.id === talentId);
    },

    getContract: async (talentId: string) => { await delay(100); return contracts.find(c => c.talentId === talentId); },

    // Revenue
    addRevenue: async (items: RevenueItem[]) => {
        await delay(500);
        revenues = [...revenues, ...items];
        return items;
    },
    getRevenuesByMonth: async (month: string) => {
        await delay(300);
        return revenues.filter(r => r.date.startsWith(month));
    },

    // Deductions
    addDeduction: async (item: DeductionItem) => {
        await delay(200);
        deductions.push(item);
        return item;
    },

    // Settlement
    calculateSettlement: async (month: string) => {
        await delay(800);
        const results: MonthlySettlement[] = talents.map(t => {
            if (t.status === 'RETIRED') return null;
            const tRev = revenues.filter(r => r.talentId === t.id && r.date.startsWith(month));
            const tDed = deductions.filter(d => d.talentId === t.id && d.targetMonth === month);

            const totalSales = tRev.reduce((sum, r) => sum + r.amount, 0);
            const totalDeductions = tDed.reduce((sum, d) => sum + d.amount, 0);
            const contract = contracts.find(c => c.talentId === t.id);
            const rate = contract ? contract.rewardRate : 0.5; // Default 50%

            const reward = Math.max(0, (totalSales * rate) - totalDeductions);

            return {
                id: `set-${month}-${t.id}`,
                talentId: t.id,
                targetMonth: month,
                totalSales,
                totalDeductions,
                rewardAmount: Math.floor(reward),
                status: 'DRAFT',
            } as MonthlySettlement;
        }).filter(Boolean) as MonthlySettlement[];

        return results;
    }
};
