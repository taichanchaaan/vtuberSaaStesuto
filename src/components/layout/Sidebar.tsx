'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Users, Upload, Calculator, LogOut } from 'lucide-react';
import styles from './Sidebar.module.css';

const MENU_ITEMS = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/livers', label: 'Talent Management', icon: Users },
    { href: '/revenue/import', label: 'Revenue Import', icon: Upload },
    { href: '/settlement/preview', label: 'Monthly Settlement', icon: Calculator },
];

export const Sidebar = () => {
    const pathname = usePathname();

    return (
        <aside className={styles.sidebar}>
            <div className={styles.brand}>
                <span className="heading-gradient">V-Manager</span>
            </div>

            <nav className={styles.nav}>
                {MENU_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname.startsWith(item.href);
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`${styles.link} ${isActive ? styles.active : ''}`}
                        >
                            <Icon className={styles.icon} />
                            {item.label}
                        </Link>
                    );
                })}
            </nav>

            <div className={styles.footer}>
                <div className={styles.userProfile}>
                    <div style={{
                        width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'hsl(var(--primary))',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold'
                    }}>
                        M
                    </div>
                    <div>
                        <div style={{ fontWeight: 600 }}>Manager</div>
                        <div style={{ fontSize: '0.75rem', opacity: 0.7 }}>Admin</div>
                    </div>
                    <Link href="/login" style={{ marginLeft: 'auto', opacity: 0.5 }}>
                        <LogOut size={16} />
                    </Link>
                </div>
            </div>
        </aside>
    );
};
