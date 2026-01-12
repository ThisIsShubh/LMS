import React, { useState } from 'react';
import Sidebar from './Sidebar';
import { Menu } from 'lucide-react';

interface LayoutProps {
    children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--color-background)', flexDirection: 'column' }}>
            {/* Mobile Header */}
            <div className="mobile-header" style={{
                display: 'none', // Hidden by default on Desktop
                padding: '16px',
                backgroundColor: 'var(--color-surface)',
                borderBottom: '1px solid var(--color-border)',
                alignItems: 'center',
                justifyContent: 'space-between',
                position: 'sticky',
                top: 0,
                zIndex: 30
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <button
                        onClick={() => setIsSidebarOpen(true)}
                        style={{ border: 'none', background: 'none', cursor: 'pointer', padding: 0, color: 'var(--color-text-main)' }}
                    >
                        <Menu size={24} />
                    </button>
                    <div style={{ fontWeight: 700, fontSize: '18px' }}>LMS</div>
                </div>
            </div>

            <div style={{ display: 'flex', flex: 1 }}>
                <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
                <main style={{ flex: 1, padding: '32px', overflowY: 'auto' }}>
                    {children}
                </main>
            </div>

            <style>{`
                @media (max-width: 1024px) {
                    .mobile-header {
                        display: flex !important;
                    }
                    div > main {
                        padding: 16px !important;
                    }
                }
            `}</style>
        </div>
    );
};

export default Layout;
