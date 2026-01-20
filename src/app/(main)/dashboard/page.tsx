'use client';

import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { MockService } from '@/services/mockData';
import { Organization, MonthlySettlement } from '@/types';
import styles from './page.module.css';
import { DollarSign, Users, TrendingUp, AlertCircle } from 'lucide-react';

export default function DashboardPage() {
    const [org, setOrg] = useState<Organization | null>(null);
    const [stats, setStats] = useState({
        monthlySales: 0,
        totalPayout: 0,
        activeLivers: 0,
        pendingIssues: 0
    });

    useEffect(() => {
        const fetchData = async () => {
            const orgData = await MockService.getOrg();
            setOrg(orgData);

            const talents = await MockService.getTalents();
            const activeCount = talents.filter(t => t.status === 'ACTIVE').length;

            // Simulate aggregated stats
            setStats({
                monthlySales: 12500000, // 12.5M JPY
                totalPayout: 6200000,   // 6.2M JPY
                activeLivers: activeCount,
                pendingIssues: 2
            });
        };
        fetchData();
    }, []);

    const formatCurrency = (val: number) => {
        return new Intl.NumberFormat('ja-JP', { style: 'currency', currency: 'JPY' }).format(val);
    };

    return (
        <div>
            <div className={styles.header}>
                <h1 className={styles.title}>
                    Welcome back, <span className="heading-gradient">Manager</span>
                </h1>
                <p className={styles.subtitle}>{org?.name} - February 2026 Overview</p>
            </div>

            <div className={styles.grid}>
                <Card>
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between mb-2">
                            <span className={styles.statLabel}>Monthly Sales (Est.)</span>
                            <DollarSign className="text-primary h-5 w-5" style={{ color: 'hsl(var(--primary))' }} />
                        </div>
                        <div className={styles.statValue}>{formatCurrency(stats.monthlySales)}</div>
                        <div className="text-sm text-green-600 flex items-center gap-1">
                            <TrendingUp size={14} /> +12% from last month
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between mb-2">
                            <span className={styles.statLabel}>Est. Payout</span>
                            <Users className="text-primary h-5 w-5" style={{ color: 'hsl(var(--primary))' }} />
                        </div>
                        <div className={styles.statValue}>{formatCurrency(stats.totalPayout)}</div>
                        <div className="text-sm text-gray-500">
                            Pending Validation
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between mb-2">
                            <span className={styles.statLabel}>Active Talents</span>
                            <Users className="text-primary h-5 w-5" style={{ color: 'hsl(var(--secondary))' }} />
                        </div>
                        <div className={styles.statValue}>{stats.activeLivers}</div>
                        <div className="text-sm text-gray-500">
                            2 on hiatus
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between mb-2">
                            <span className={styles.statLabel}>Action Items</span>
                            <AlertCircle className="text-orange-500 h-5 w-5" color="orange" />
                        </div>
                        <div className={styles.statValue} style={{ color: 'orange' }}>{stats.pendingIssues}</div>
                        <div className="text-sm text-gray-500">
                            Contract renewals, Missing tax info
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem' }}>
                <Card>
                    <CardHeader>
                        <CardTitle>Revenue Trend</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className={styles.chartPlaceholder}>
                            Chart Area (Sales vs Payout Comparison)
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Recent Activity</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {[1, 2, 3].map(i => (
                                <div key={i} style={{ display: 'flex', gap: '1rem', paddingBottom: '1rem', borderBottom: '1px solid hsl(var(--border))' }}>
                                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'hsl(var(--primary))', marginTop: '6px' }} />
                                    <div>
                                        <div style={{ fontWeight: 500 }}>Revenue Import Completed</div>
                                        <div style={{ fontSize: '0.85rem', opacity: 0.7 }}>Imported YouTube data for Jan 2026</div>
                                        <div style={{ fontSize: '0.75rem', opacity: 0.5 }}>2 hours ago</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
