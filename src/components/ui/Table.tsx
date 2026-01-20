import React from 'react';
import styles from './Table.module.css';

export const TableContainer: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className={styles.container}>{children}</div>
);

export const Table: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <table className={styles.table}>{children}</table>
);

export const TableHeader: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <thead className={styles.thead}>{children}</thead>
);

export const TableBody: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <tbody>{children}</tbody>
);

export const TableRow: React.FC<{ children: React.ReactNode; onClick?: () => void }> = ({ children, onClick }) => (
    <tr className={styles.tr} onClick={onClick} style={onClick ? { cursor: 'pointer' } : {}}>{children}</tr>
);

export const TableHead: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <th className={styles.th}>{children}</th>
);

export const TableCell: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <td className={styles.td}>{children}</td>
);

export const Avatar: React.FC<{ name: string; url?: string }> = ({ name, url }) => {
    const initials = name.slice(0, 2).toUpperCase();
    return (
        <div className={styles.avatar}>
            {url ? <img src={url} alt={name} style={{ width: '100%', height: '100%', borderRadius: '50%' }} /> : initials}
        </div>
    );
};

export const StatusBadge: React.FC<{ status: 'ACTIVE' | 'HIATUS' | 'RETIRED' }> = ({ status }) => {
    const map = {
        'ACTIVE': styles.statusActive,
        'HIATUS': styles.statusHiatus,
        'RETIRED': styles.statusRetired,
    };
    return <span className={`${styles.statusBadge} ${map[status]}`}>{status}</span>;
}
