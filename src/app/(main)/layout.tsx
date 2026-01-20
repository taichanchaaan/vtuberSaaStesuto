import { Sidebar } from '@/components/layout/Sidebar';

export default function MainLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div style={{ minHeight: '100vh', backgroundColor: 'hsl(var(--background))' }}>
            <Sidebar />
            <main style={{
                marginLeft: '250px',
                padding: '2rem',
                minHeight: '100vh',
                width: 'calc(100% - 250px)'
            }}>
                <div className="animate-fade-in">
                    {children}
                </div>
            </main>
        </div>
    );
}
