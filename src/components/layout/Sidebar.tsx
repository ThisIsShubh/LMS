import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Wallet, Calculator, LogOut, X } from 'lucide-react';

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
        { icon: Wallet, label: 'My Loans', path: '/loans' },
        { icon: Calculator, label: 'Simulator', path: '/simulator' },
    ];

    return (
        <>
            {/* Mobile Overlay */}
            <div
                className={`sidebar-overlay ${isOpen ? 'open' : ''}`}
                onClick={onClose}
            />

            {/* Sidebar Container */}
            <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '40px', paddingLeft: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ width: 32, height: 32, backgroundColor: 'var(--color-primary)', borderRadius: '8px' }} />
                        <h1 style={{ fontSize: '20px', fontWeight: 700, margin: 0 }}>LMS</h1>
                    </div>
                    <button
                        onClick={onClose}
                        className="mobile-close-btn"
                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)' }}
                    >
                        <X size={24} />
                    </button>
                </div>

                <nav style={{ flex: 1 }}>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {navItems.map((item) => (
                            <li key={item.path}>
                                <NavLink
                                    to={item.path}
                                    onClick={() => {
                                        if (window.innerWidth < 1024) onClose();
                                    }}
                                    className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
                                    style={({ isActive }) => ({
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '12px',
                                        padding: '12px',
                                        borderRadius: 'var(--radius-md)',
                                        textDecoration: 'none',
                                        color: isActive ? 'var(--color-primary)' : 'var(--color-text-muted)',
                                        backgroundColor: isActive ? 'rgba(34, 197, 94, 0.1)' : 'transparent',
                                        fontWeight: isActive ? 600 : 500,
                                        transition: 'all 0.2s ease'
                                    })}
                                >
                                    <item.icon size={20} />
                                    <span>{item.label}</span>
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '20px' }}>
                    <button style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '12px',
                        width: '100%',
                        border: 'none',
                        background: 'none',
                        color: '#ef4444',
                        cursor: 'pointer',
                        fontWeight: 500
                    }}>
                        <LogOut size={20} />
                        <span>Logout</span>
                    </button>
                </div>
            </aside>

            <style>{`
                .sidebar {
                    width: 240px;
                    background-color: var(--color-surface);
                    border-right: 1px solid var(--color-border);
                    height: 100vh;
                    position: sticky;
                    top: 0;
                    display: flex;
                    flex-direction: column;
                    padding: 24px;
                    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    z-index: 50;
                }

                .sidebar-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background-color: rgba(0, 0, 0, 0.5);
                    z-index: 40;
                    display: none;
                    opacity: 0;
                    transition: opacity 0.3s ease;
                }

                .mobile-close-btn {
                    display: none;
                }

                @media (max-width: 1024px) {
                    .sidebar {
                        position: fixed;
                        top: 0;
                        left: 0;
                        bottom: 0;
                        transform: translateX(-100%);
                        box-shadow: 4px 0 24px rgba(0,0,0,0.1);
                    }
                    
                    .sidebar.open {
                        transform: translateX(0);
                    }

                    .sidebar-overlay {
                        display: block; /* But hidden by opacity if not open? No, display: none is safer for clicks */
                        display: none;
                    }
                    .sidebar-overlay.open {
                        display: block;
                        opacity: 1;
                    }

                    .mobile-close-btn {
                        display: block;
                    }
                }
            `}</style>
        </>
    );
};

export default Sidebar;
