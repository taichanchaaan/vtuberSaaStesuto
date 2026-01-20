'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { Table, TableContainer, TableHeader, TableBody, TableRow, TableCell, TableHead } from '@/components/ui/Table';
import { MockService } from '@/services/mockData';
import { RevenueItem } from '@/types';
import { Upload, FileText, Check, AlertCircle } from 'lucide-react';
import styles from './page.module.css';

export default function ImportPage() {
    const router = useRouter();
    const [step, setStep] = useState<'upload' | 'preview'>('upload');
    const [platform, setPlatform] = useState('youtube');
    const [month, setMonth] = useState('2026-02');
    const [previewData, setPreviewData] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    const handleSimulateUpload = () => {
        setLoading(true);
        // Simulate Parsing
        setTimeout(() => {
            const mockParsed = [
                { id: '1', date: '2026-02-01', talentName: 'Hoshimachi Suisei', amount: 50000, category: 'SUPERCHAT' },
                { id: '2', date: '2026-02-02', talentName: 'Usada Pekora', amount: 30000, category: 'MEMBERSHIP' },
                { id: '3', date: '2026-02-03', talentName: 'Unknown Liver', amount: 10000, category: 'SUPERCHAT', error: 'Unlinked ID' },
            ];
            setPreviewData(mockParsed);
            setStep('preview');
            setLoading(false);
        }, 1500);
    };

    const handleCommit = async () => {
        setLoading(true);
        // Transform to RevenueItems
        const validItems: RevenueItem[] = previewData
            .filter(p => !p.error)
            .map((p, i) => ({
                id: `imp-${Date.now()}-${i}`,
                talentId: p.talentName === 'Hoshimachi Suisei' ? 't-1' : 't-2', // Mock mapping
                date: p.date,
                amount: p.amount,
                category: p.category,
                platform: platform.toUpperCase(),
            }));

        await MockService.addRevenue(validItems);
        setLoading(false);
        router.push('/dashboard'); // Or to Check Screen
    };

    return (
        <div className="animate-fade-in">
            <div className={styles.titleSection}>
                <h1>Import Revenue Data</h1>
                <p className="text-gray-500">Upload CSV from platforms to calculate distribution</p>
            </div>

            <Card>
                <CardContent className="p-6">
                    <div className={styles.controls}>
                        <div className={styles.controlGroup}>
                            <label className={styles.label}>Target Month</label>
                            <input
                                type="month"
                                className={styles.select}
                                value={month}
                                onChange={(e) => setMonth(e.target.value)}
                            />
                        </div>
                        <div className={styles.controlGroup}>
                            <label className={styles.label}>Platform</label>
                            <select className={styles.select} value={platform} onChange={(e) => setPlatform(e.target.value)}>
                                <option value="youtube">YouTube (CSV)</option>
                                <option value="twitch">Twitch</option>
                                <option value="booth">BOOTH</option>
                                <option value="manual">Manual Entry Template</option>
                            </select>
                        </div>
                    </div>

                    {step === 'upload' && (
                        <div className={styles.dropZone} onClick={handleSimulateUpload}>
                            <div className="flex justify-center">
                                <Upload size={48} className={styles.dropIcon} />
                            </div>
                            <h3 className="text-lg font-medium mb-2">Click to Upload CSV</h3>
                            <p className="text-sm text-gray-500">or drag and drop file here</p>
                            {loading && <div className="mt-4 text-primary">Parsing file...</div>}
                        </div>
                    )}

                    {step === 'preview' && (
                        <div className={styles.previewSection}>
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="font-semibold flex items-center gap-2">
                                    <FileText size={18} /> Preview: youtube_feb2026.csv
                                </h3>
                                <div className="flex gap-2">
                                    <Button variant="outline" onClick={() => setStep('upload')}>Cancel</Button>
                                    <Button onClick={handleCommit} isLoading={loading}>Confirm Import</Button>
                                </div>
                            </div>

                            <div className="bg-yellow-50 p-4 rounded-md mb-4 flex items-start gap-3">
                                <AlertCircle size={20} className="text-yellow-600 mt-0.5" />
                                <div>
                                    <div className="font-medium text-yellow-800">Validation Warning</div>
                                    <div className="text-sm text-yellow-700">1 row contains errors (Unlinked Talent ID) and will be skipped.</div>
                                </div>
                            </div>

                            <TableContainer>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Date</TableHead>
                                            <TableHead>Talent (Mapped)</TableHead>
                                            <TableHead>Category</TableHead>
                                            <TableHead>Amount</TableHead>
                                            <TableHead>Status</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {previewData.map((row) => (
                                            <TableRow key={row.id}>
                                                <TableCell>{row.date}</TableCell>
                                                <TableCell>
                                                    {row.error ? <span className="text-red-500 font-medium">{row.talentName}</span> : row.talentName}
                                                </TableCell>
                                                <TableCell>{row.category}</TableCell>
                                                <TableCell>¥{row.amount.toLocaleString()}</TableCell>
                                                <TableCell>
                                                    {row.error ? (
                                                        <span className="flex items-center gap-1 text-red-500 text-xs font-bold"><AlertCircle size={12} /> ERROR</span>
                                                    ) : (
                                                        <span className="flex items-center gap-1 text-green-600 text-xs font-bold"><Check size={12} /> OK</span>
                                                    )}
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </div>
                    )}
                </CardContent>
            </Card>

            <div className="mt-8">
                <h2 className="text-lg font-semibold mb-4 text-gray-400">Past Imports</h2>
                {/* Placeholder for import history */}
            </div>
        </div>
    );
}
