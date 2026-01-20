'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { MockService } from '@/services/mockData';
import { Talent, Contract } from '@/types';
import { Button } from '@/components/ui/Button';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableHeader, TableRow, Avatar, StatusBadge } from '@/components/ui/Table';
import { Modal } from '@/components/ui/Modal';
import { Plus, Search } from 'lucide-react';
import styles from './page.module.css';

export default function LiversPage() {
    const router = useRouter();
    const [talents, setTalents] = useState<Talent[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Form State
    const [newName, setNewName] = useState('');
    const [newActivityName, setNewActivityName] = useState('');
    const [newEmail, setNewEmail] = useState('');
    const [newRate, setNewRate] = useState(0.5);

    const fetchData = async () => {
        setLoading(true);
        const data = await MockService.getTalents();
        setTalents(data);
        setLoading(false);
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleAddTalent = async (e: React.FormEvent) => {
        e.preventDefault();
        const newTalent: Talent = {
            id: `t-${Date.now()}`,
            orgId: 'org-1',
            name: newName,
            activityName: newActivityName,
            email: newEmail,
            status: 'ACTIVE',
            startDate: new Date().toISOString().split('T')[0],
            managerId: 'u-3'
        };

        // Default Contract
        const newContract: Contract = {
            id: `c-${Date.now()}`,
            talentId: newTalent.id,
            startDate: newTalent.startDate,
            rewardRate: newRate,
            contractType: 'CUSTOM',
            deductionRules: {}
        };

        await MockService.addTalent(newTalent, newContract);

        alert(`Success! Added ${newActivityName}.`);
        setIsModalOpen(false);
        fetchData(); // Refresh list

        // Reset form
        setNewName('');
        setNewActivityName('');
        setNewEmail('');
    };

    return (
        <div>
            <div className={styles.header}>
                <div>
                    <h1 className="text-2xl font-bold mb-1">Talent Management</h1>
                    <p className="text-sm text-gray-500">Manage profiles and contracts</p>
                </div>
                <Button onClick={() => setIsModalOpen(true)}>
                    <Plus size={18} /> Add Talent
                </Button>
            </div>

            <div className="mb-6 flex gap-4">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                    <input
                        className={styles.searchBar}
                        placeholder="Search by name..."
                        style={{ paddingLeft: '2.5rem' }}
                    />
                </div>
            </div>

            <TableContainer>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Avatar</TableHead>
                            <TableHead>Name</TableHead>
                            <TableHead>Activity Name</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Start Date</TableHead>
                            <TableHead>Manager</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {loading ? (
                            <TableRow><TableCell>Loading...</TableCell></TableRow>
                        ) : talents.map((t) => (
                            <TableRow key={t.id} onClick={() => router.push(`/livers/${t.id}`)}>
                                <TableCell><Avatar name={t.activityName} /></TableCell>
                                <TableCell>
                                    <div className="font-medium">{t.name}</div>
                                    <div className="text-xs text-gray-500">{t.email}</div>
                                </TableCell>
                                <TableCell>{t.activityName}</TableCell>
                                <TableCell><StatusBadge status={t.status} /></TableCell>
                                <TableCell>{t.startDate}</TableCell>
                                <TableCell>
                                    <span className="text-sm bg-gray-100 px-2 py-1 rounded">Yamada MG</span>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Talent">
                <form onSubmit={handleAddTalent} className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1">
                        <label className="text-sm font-medium">Activity Name</label>
                        <input
                            className="p-2 border rounded"
                            value={newActivityName}
                            onChange={e => setNewActivityName(e.target.value)}
                            placeholder="e.g. Hoshimachi Suisei"
                            required
                        />
                    </div>
                    <div className="flex flex-col gap-1">
                        <label className="text-sm font-medium">Legal Name</label>
                        <input
                            className="p-2 border rounded"
                            value={newName}
                            onChange={e => setNewName(e.target.value)}
                            placeholder="e.g. Suisei Hoshimachi"
                            required
                        />
                    </div>
                    <div className="flex flex-col gap-1">
                        <label className="text-sm font-medium">Email</label>
                        <input
                            type="email"
                            className="p-2 border rounded"
                            value={newEmail}
                            onChange={e => setNewEmail(e.target.value)}
                            placeholder="liver@agency.com"
                            required
                        />
                    </div>
                    <div className="flex flex-col gap-1">
                        <label className="text-sm font-medium">Initial Reward Rate</label>
                        <select
                            className="p-2 border rounded"
                            value={newRate}
                            onChange={e => setNewRate(parseFloat(e.target.value))}
                        >
                            <option value={0.5}>50% (Standard)</option>
                            <option value={0.4}>40% (Junior)</option>
                            <option value={0.6}>60% (Senior)</option>
                            <option value={1.0}>100% (External)</option>
                        </select>
                    </div>
                    <div className="flex justify-end gap-2 mt-4">
                        <Button type="button" variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                        <Button type="submit">Create Profile</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
}
