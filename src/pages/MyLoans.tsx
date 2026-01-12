import React, { useMemo, useState } from 'react';
import { useLoans } from '../context/LoanContext';
import { useNavigate } from 'react-router-dom';
import LoanCard from '../components/loans/LoanCard';
import { PlusCircle, Search, Filter } from 'lucide-react';
import { formatCurrency } from '../utils/calculator';
import type { Loan } from '../types';

const MyLoans: React.FC = () => {
    const { loans } = useLoans();
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');

    const filteredLoans = useMemo(() => {
        return loans.filter(loan =>
            loan.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [loans, searchTerm]);

    const totalPrincipal = loans.reduce((acc, loan) => acc + loan.principalAmount, 0);

    return (
        <div>
            <header style={{ marginBottom: '32px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h2 style={{ fontSize: '28px', fontWeight: 700, margin: 0 }}>My Loans</h2>
                        <p style={{ color: 'var(--color-text-muted)', margin: '4px 0 0 0' }}>
                            {loans.length} active loan{loans.length !== 1 && 's'} • Total Principal: {formatCurrency(totalPrincipal)}
                        </p>
                    </div>
                    <button
                        onClick={() => navigate('/add-loan')}
                        style={{
                            backgroundColor: 'var(--color-primary)',
                            color: 'white',
                            border: 'none',
                            padding: '10px 20px',
                            borderRadius: 'var(--radius-md)',
                            fontSize: '14px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            fontWeight: 600
                        }}
                    >
                        <PlusCircle size={18} />
                        <span className="hide-mobile">Add New Loan</span>
                    </button>
                </div>

                {/* Search & Filter Bar */}
                <div className="glass-card" style={{ padding: '12px 16px', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <Search size={20} color="var(--color-text-muted)" />
                    <input
                        type="text"
                        placeholder="Search loans..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{
                            border: 'none',
                            background: 'transparent',
                            outline: 'none',
                            fontSize: '16px',
                            flex: 1,
                            color: 'var(--color-text-main)'
                        }}
                    />
                    <div style={{ width: '1px', height: '24px', backgroundColor: 'var(--color-border)' }} />
                    <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Filter size={20} />
                        <span style={{ fontSize: '14px' }} className="hide-mobile">Filter</span>
                    </button>
                </div>
            </header>

            {filteredLoans.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--color-text-muted)' }}>
                    {searchTerm ? 'No loans found matching your search.' : 'You have no active loans.'}
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
                    {filteredLoans.map((loan: Loan) => (
                        <LoanCard key={loan.id} loan={loan} />
                    ))}
                </div>
            )}

            <style>{`
                @media (max-width: 600px) {
                    .hide-mobile {
                        display: none;
                    }
                }
            `}</style>
        </div>
    );
};

export default MyLoans;
