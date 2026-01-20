'use client';

import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Table, TableContainer, TableHeader, TableBody, TableRow, TableCell, TableHead, Avatar } from '@/components/ui/Table';
import { MockService } from '@/services/mockData';
import { MonthlySettlement } from '@/types';
import { Calculator, Download, Lock, ChevronDown, ChevronRight, FileText } from 'lucide-react';
import styles from './page.module.css';

export default function SettlementPreviewPage() {
    const [data, setData] = useState<MonthlySettlement[]>([]);
    const [loading, setLoading] = useState(true);
    const [month, setMonth] = useState('2026-02');
    const [totals, setTotals] = useState({ sales: 0, payout: 0 });
    const [expandedRow, setExpandedRow] = useState<string | null>(null);

    const fetchCalculation = async () => {
        setLoading(true);
        const results = await MockService.calculateSettlement(month);
        setData(results);

        // Aggregates
        const tSales = results.reduce((sum, r) => sum + r.totalSales, 0);
        const tPayout = results.reduce((sum, r) => sum + r.rewardAmount, 0);
        setTotals({ sales: tSales, payout: tPayout });

        setLoading(false);
    };

    useEffect(() => {
        fetchCalculation();
    }, [month]);

    const handleFinalize = () => {
        if (confirm('Are you sure you want to finalize and lock this month? This will generate statements.')) {
            alert('Month Finalized! PDFs would be generated here.');
        }
    };

    const generateStatement = (item: MonthlySettlement) => {
        const html = `
      <html>
        <head><title>Statement - ${item.talentId}</title></head>
        <body style="font-family: sans-serif; padding: 2rem;">
          <h1>Payment Statement</h1>
          <p>Target Month: ${month}</p>
          <hr/>
          <h3>Total Sales: ¥${item.totalSales.toLocaleString()}</h3>
          <h3>Deductions: ¥${item.totalDeductions.toLocaleString()}</h3>
          <h2>Net Payout: ¥${item.rewardAmount.toLocaleString()}</h2>
        </body>
      </html>
    `;
        const blob = new Blob([html], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        window.open(url, '_blank');
    };

    return (
        <div className="animate-fade-in">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold">Monthly Settlement</h1>
                    <p className="text-sm text-gray-500">Calculate and review distribution amounts</p>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">Target Month:</span>
                    <input
                        type="month"
                        className="px-3 py-1.5 border rounded-md"
                        value={month}
                        onChange={(e) => setMonth(e.target.value)}
                    />
                    <Button variant="outline" size="sm" onClick={fetchCalculation} isLoading={loading}>
                        <Calculator size={14} className="mr-1" /> Recalculate
                    </Button>
                </div>
            </div>

            <div className={styles.summaryBar}>
                <div className={styles.summaryItem}>
                    <span className={styles.summaryLabel}>Total Sales</span>
                    <span className={styles.summaryValue}>¥{totals.sales.toLocaleString()}</span>
                </div>
                <div className={styles.summaryItem}>
                    <span className={styles.summaryLabel}>Total Payout</span>
                    <span className={styles.summaryValue}>¥{totals.payout.toLocaleString()}</span>
                </div>
                <div className={styles.summaryItem}>
                    <span className={styles.summaryLabel}>Gross Margin</span>
                    <span className={styles.summaryValue} style={{ color: 'hsl(var(--success))' }}>
                        ¥{(totals.sales - totals.payout).toLocaleString()}
                    </span>
                </div>
                <div className={styles.actions}>
                    <Button variant="outline"><Download size={16} /> Export Preview</Button>
                    <Button onClick={handleFinalize}><Lock size={16} /> Finalize & Close</Button>
                </div>
            </div>

            <TableContainer>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Details</TableHead>
                            <TableHead>Talent</TableHead>
                            <TableHead>Total Sales</TableHead>
                            <TableHead>Deductions</TableHead>
                            <TableHead>Reward Amount (Net)</TableHead>
                            <TableHead>Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {loading ? (
                            <TableRow><TableCell>Calculating...</TableCell></TableRow>
                        ) : data.map((row) => (
                            <React.Fragment key={row.id}>
                                <TableRow onClick={() => setExpandedRow(expandedRow === row.id ? null : row.id)}>
                                    <TableCell>
                                        {expandedRow === row.id ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <Avatar name={row.talentId} />
                                            <span className="font-medium">{row.talentId.startsWith('t-') ? `Liver ${row.talentId}` : row.talentId}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>¥{row.totalSales.toLocaleString()}</TableCell>
                                    <TableCell className="text-red-500">-¥{row.totalDeductions.toLocaleString()}</TableCell>
                                    <TableCell className="font-bold text-primary">¥{row.rewardAmount.toLocaleString()}</TableCell>
                                    <TableCell>
                                        <Button size="sm" variant="ghost" onClick={(e) => { e.stopPropagation(); generateStatement(row); }}>
                                            <FileText size={14} /> Statement
                                        </Button>
                                    </TableCell>
                                </TableRow>
                                {expandedRow === row.id && (
                                    <TableRow>
                                        <TableCell> </TableCell>
                                        <TableCell colSpan={5}>
                                            <div className="p-4 bg-gray-50 rounded-md text-sm">
                                                <div className="font-semibold mb-2">Calculation Breakdown</div>
                                                <div className="grid grid-cols-2 gap-4">
                                                    <div>
                                                        <div className="text-gray-500">Sales Source</div>
                                                        <div>YouTube SuperChat: ¥{(row.totalSales * 0.8).toLocaleString()}</div>
                                                        <div>YouTube Membership: ¥{(row.totalSales * 0.2).toLocaleString()}</div>
                                                    </div>
                                                    <div>
                                                        <div className="text-gray-500">Contract Rate</div>
                                                        <div>50% Applied</div>
                                                        <div className="text-red-500 mt-1">Deductions: None recorded</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                )}
                            </React.Fragment>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </div>
    );
}
