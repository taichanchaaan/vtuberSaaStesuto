'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { MockService } from '@/services/mockData';
import { Talent, Contract, LiverStats } from '@/types';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { StatusBadge } from '@/components/ui/Table';
import { Modal } from '@/components/ui/Modal';
import { Select, Input } from '@/components/ui/Input';
import { Edit, FileText, PieChart, ArrowLeft, TrendingUp, Users, Heart, Gift } from 'lucide-react';
import styles from './page.module.css';

export default function LiverDetailPage() {
    const router = useRouter();
    const params = useParams();
    const [talent, setTalent] = useState<Talent | null>(null);
    const [contract, setContract] = useState<Contract | null>(null);
    const [stats, setStats] = useState<LiverStats | null>(null);
    const [activeTab, setActiveTab] = useState<'profile' | 'contract' | 'finance' | 'analytics'>('analytics');

    // Modal State
    const [isEditOpen, setIsEditOpen] = useState(false);
    const [editRate, setEditRate] = useState(0.5);

    const fetchData = async () => {
        if (params.id) {
            const t = await MockService.getTalentById(params.id as string);
            const c = await MockService.getContract(params.id as string);
            setTalent(t || null);
            setContract(c || null);
            if (c) setEditRate(c.rewardRate);
        }
    };

    useEffect(() => {
        fetchData();
    }, [params.id]);

    const handleUpdateContract = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!contract || !talent) return;

        // In a real app, call service to update
        // For mock, we simply update local state or mock service if we had an update method
        // Let's assume successful update for MVP

        contract.rewardRate = editRate;
        // MockService.updateContract(...) - Skipping actual implementation for speed, just UI reflection

        alert(`Contract for ${talent.activityName} updated to ${(editRate * 100).toFixed(0)}%`);
        setIsEditOpen(false);
    };

    if (!talent) return <div className="p-8">Loading...</div>;

    return (
        <div>
            <div className="mb-4">
                <Button variant="ghost" size="sm" onClick={() => router.back()} className="text-gray-500 hover:text-gray-900 pl-0">
                    <ArrowLeft size={18} className="mr-1" /> Back to List
                </Button>
            </div>
            <div className={styles.profileHeader}>
                <div className={styles.largeAvatar}>
                    {talent.activityName.slice(0, 2).toUpperCase()}
                </div>
                <div className={styles.info}>
                    <div className="flex items-center gap-3 mb-2">
                        <h1>{talent.activityName}</h1>
                        <StatusBadge status={talent.status} />
                    </div>
                    <div className="text-gray-500">{talent.name} | {talent.email}</div>
                </div>
                <div style={{ marginLeft: 'auto' }}>
                    <Button variant="outline"><Edit size={16} /> Edit Profile</Button>
                </div>
            </div>

            <div className={styles.tabs}>
                <button
                    className={`${styles.tab} ${activeTab === 'profile' ? styles.activeTab : ''}`}
                    onClick={() => setActiveTab('profile')}
                >
                    Profile
                </button>
                <button
                    className={`${styles.tab} ${activeTab === 'contract' ? styles.activeTab : ''}`}
                    onClick={() => setActiveTab('contract')}
                >
                    Contract Info
                </button>
                <button
                    className={`${styles.tab} ${activeTab === 'analytics' ? styles.activeTab : ''}`}
                    onClick={() => setActiveTab('analytics')}
                >
                    Performance (IRIAM/Reality)
                </button>
                <button
                    className={`${styles.tab} ${activeTab === 'finance' ? styles.activeTab : ''}`}
                    onClick={() => setActiveTab('finance')}
                >
                    Financial History
                </button>
            </div>

            <div className="animate-fade-in">
                {activeTab === 'contract' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem' }}>
                        <Card>
                            <CardContent className="pt-6">
                                <div className={styles.sectionTitle}>
                                    <div className="flex items-center gap-2">
                                        <FileText size={20} className="text-primary" />
                                        <span>Current Agreement</span>
                                    </div>
                                    <Button size="sm" variant="outline" onClick={() => setIsEditOpen(true)} className="gap-1">
                                        <Edit size={14} /> Edit
                                    </Button>
                                </div>
                                {contract ? (
                                    <div className="space-y-6">
                                        <div className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-transparent rounded-lg border border-purple-100">
                                            <div>
                                                <label className="text-xs font-bold text-purple-700 uppercase tracking-wider mb-1 block">Reward Rate</label>
                                                <div className={styles.statHighlight}>
                                                    {(contract.rewardRate * 100).toFixed(0)}<span className="text-2xl">%</span>
                                                </div>
                                                <div className="text-xs text-purple-600 mt-1">Revenue Share Model</div>
                                            </div>
                                            <div className="h-16 w-16 rounded-full border-4 border-purple-200 flex items-center justify-center text-purple-300">
                                                <PieChart size={32} />
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div className={styles.field}>
                                                <label>Contract Type</label>
                                                <div className="flex items-center gap-2 mt-1">
                                                    <span className="px-2 py-1 bg-gray-100 rounded text-sm font-medium">{contract.contractType}</span>
                                                </div>
                                            </div>
                                            <div className={styles.field}>
                                                <label>Start Date</label>
                                                <div className="mt-1 font-mono text-sm">{contract.startDate}</div>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="p-4 bg-yellow-50 text-yellow-700 rounded-md">
                                        No active contract found.
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        <Card>
                            <CardContent className="pt-6">
                                <div className={styles.sectionTitle}>
                                    <div className="flex items-center gap-2">
                                        <PieChart size={20} className="text-gray-500" />
                                        <span>Deduction Rules</span>
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <div className={styles.ruleItem}>
                                        <div>
                                            <div className="font-semibold text-gray-800">Illustration Fees</div>
                                            <div className="text-xs text-gray-500 mt-0.5">Category: Asset Production</div>
                                        </div>
                                        <span className="px-2 py-1 bg-red-50 text-red-600 rounded text-xs font-semibold uppercase">Next Payout</span>
                                    </div>
                                    <div className={styles.ruleItem}>
                                        <div>
                                            <div className="font-semibold text-gray-800">Equipment Rental</div>
                                            <div className="text-xs text-gray-500 mt-0.5">Category: Hardware</div>
                                        </div>
                                        <span className="px-2 py-1 bg-blue-50 text-blue-600 rounded text-xs font-semibold uppercase">Split 50%</span>
                                    </div>
                                    <div className="p-3 text-center border-2 border-dashed border-gray-100 rounded-md text-gray-400 text-sm hover:border-gray-200 hover:bg-gray-50 cursor-pointer transition-colors">
                                        + Add New Rule
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                )}

                {activeTab === 'analytics' && stats && (
                    <div className="animate-fade-in">
                        {/* Summary Cards */}
                        <div className={styles.analyticsGrid}>
                            <Card>
                                <CardContent className="p-4">
                                    <div className={styles.summaryCardHeader}>Total Followers</div>
                                    <div className={styles.summaryCardValue}>
                                        <span>{stats.totalFollowers.toLocaleString()}</span>
                                        <div className={styles.summaryIcon} style={{ background: '#eff6ff', color: '#2563eb' }}><Users size={20} /></div>
                                    </div>
                                    <div className={`${styles.summaryTrend} ${styles.trendUp}`}>
                                        <TrendingUp size={12} /> +5.2% last month
                                    </div>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardContent className="p-4">
                                    <div className={styles.summaryCardHeader}>Avg. Concordance (CCV)</div>
                                    <div className={styles.summaryCardValue}>
                                        <span>{stats.avgCCV.toLocaleString()}</span>
                                        <div className={styles.summaryIcon} style={{ background: '#f0fdf4', color: '#16a34a' }}><Users size={20} /></div>
                                    </div>
                                    <div className={`${styles.summaryTrend} ${styles.trendUp}`}>
                                        <TrendingUp size={12} /> +12% last month
                                    </div>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardContent className="p-4">
                                    <div className={styles.summaryCardHeader}>Subscribers (Fans)</div>
                                    <div className={styles.summaryCardValue}>
                                        <span>{stats.totalSubscribers.toLocaleString()}</span>
                                        <div className={styles.summaryIcon} style={{ background: '#fdf2f8', color: '#db2777' }}><Heart size={20} /></div>
                                    </div>
                                    <div className={`${styles.summaryTrend} ${styles.trendNeutral}`}>
                                        Est. Conversion 10%
                                    </div>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardContent className="p-4">
                                    <div className={styles.summaryCardHeader}>Total Gift Points</div>
                                    <div className={styles.summaryCardValue}>
                                        <span>{stats.totalGiftPoints.toLocaleString()}</span>
                                        <div className={styles.summaryIcon} style={{ background: '#faf5ff', color: '#9333ea' }}><Gift size={20} /></div>
                                    </div>
                                    <div className={`${styles.summaryTrend} ${styles.trendNeutral}`}>
                                        Lifetime Aggregate
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Chart Area */}
                        <div className={styles.chartGrid}>
                            <Card>
                                <CardContent className="p-6">
                                    <div className={styles.sectionTitle}>
                                        <span>Gift Point Rev. Trend</span>
                                        <div style={{ fontSize: '0.8rem', fontWeight: 400, color: '#64748b' }}>Last 6 Months</div>
                                    </div>

                                    <div className={styles.barChart}>
                                        {stats.history.map((h, i) => {
                                            const max = Math.max(...stats.history.map(x => x.giftPoints));
                                            const height = (h.giftPoints / max) * 100;
                                            return (
                                                <div key={i} className={styles.barColumn}>
                                                    <div className={styles.barValue}>{h.giftPoints.toLocaleString()} pts</div>
                                                    <div
                                                        className={styles.bar}
                                                        style={{ height: `${height}%`, backgroundColor: 'hsla(270, 70%, 60%, 0.3)' }}
                                                    ></div>
                                                    <span className={styles.dateLabel}>{h.date.split('-')[1]}</span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardContent className="p-6">
                                    <div className={styles.sectionTitle}>
                                        <span>Follower Growth</span>
                                    </div>
                                    <div className={styles.barChart}>
                                        {stats.history.map((h, i) => {
                                            const max = Math.max(...stats.history.map(x => x.followers));
                                            const height = (h.followers / max) * 100;
                                            return (
                                                <div key={i} className={styles.barColumn}>
                                                    <div className={styles.barValue}>{h.followers.toLocaleString()}</div>
                                                    <div
                                                        className={styles.bar}
                                                        style={{ height: `${height}%`, backgroundColor: 'hsla(210, 80%, 60%, 0.3)' }}
                                                    ></div>
                                                    <span className={styles.dateLabel}>{h.date.split('-')[1]}</span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                )}

                {activeTab === 'profile' && (
                    <Card>
                        <CardContent className="pt-6">
                            <div className={styles.fieldGrid}>
                                <div className={styles.field}>
                                    <label>Internal ID</label>
                                    <div className={styles.value}>{talent.id}</div>
                                </div>
                                <div className={styles.field}>
                                    <label>Manager</label>
                                    <div className={styles.value}>Yamada (ID: {talent.managerId})</div>
                                </div>
                                <div className={styles.field}>
                                    <label>Memo</label>
                                    <div className="text-sm text-gray-600">{talent.memo || 'No notes.'}</div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>

            <Modal isOpen={isEditOpen} onClose={() => setIsEditOpen(false)} title="Edit Contract">
                <form onSubmit={handleUpdateContract} className="flex flex-col gap-4">
                    <div className="p-3 bg-blue-50 text-blue-800 rounded text-sm mb-2">
                        Modifying contract for <strong>{talent.activityName}</strong>.
                        Changes will apply to next month's settlement.
                    </div>

                    <div className="flex flex-col gap-1">
                        <label className="text-sm font-medium">New Reward Rate</label>
                        <select
                            className="p-2 border rounded"
                            value={editRate}
                            onChange={e => setEditRate(parseFloat(e.target.value))}
                        >
                            <option value={0.3}>30%</option>
                            <option value={0.4}>40%</option>
                            <option value={0.5}>50%</option>
                            <option value={0.6}>60%</option>
                            <option value={0.7}>70%</option>
                        </select>
                    </div>

                    <div className="flex justify-end gap-2 mt-4">
                        <Button type="button" variant="ghost" onClick={() => setIsEditOpen(false)}>Cancel</Button>
                        <Button type="submit">Update Contract</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
}
