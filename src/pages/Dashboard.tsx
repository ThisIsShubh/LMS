import React, { useMemo } from 'react';
import { useLoans } from '../context/LoanContext';
import { useNavigate } from 'react-router-dom';
import { PlusCircle, TrendingUp, AlertCircle } from 'lucide-react';
import SummaryChart from '../components/charts/SummaryChart';
import { calculateEMI, formatCurrency, getNextEMIDate, evaluateLoanState } from '../utils/calculator';
import type { Loan } from '../types';

const Dashboard: React.FC = () => {
    const { loans } = useLoans();
    const navigate = useNavigate();

    const metrics = useMemo(() => {
        let totalOutstanding = 0;
        let totalMonthlyEMI = 0;
        let totalPrincipalPaid = 0;
        let totalInterestPaid = 0;
        let totalOriginalPrincipal = 0;

        loans.forEach((loan: Loan) => {
            const emi = calculateEMI(loan.principalAmount, loan.interestRate, loan.tenureMonths);
            // Dynamic Calculation
            const state = evaluateLoanState(loan.principalAmount, loan.interestRate, loan.payments);

            totalOutstanding += state.outstandingBalance;
            totalPrincipalPaid += state.paidPrincipal;
            totalInterestPaid += state.paidInterest;
            totalMonthlyEMI += emi; // This assumes strictly monthly regular EMI
            totalOriginalPrincipal += loan.principalAmount;
        });

        return {
            outstanding: totalOutstanding,
            monthlyEMI: totalMonthlyEMI,
            principalPaid: totalPrincipalPaid,
            interestPaid: totalInterestPaid,
            originalPrincipal: totalOriginalPrincipal
        };
    }, [loans]);

    const reminders = useMemo(() => {
        const today = new Date();
        const urgentLoans: { name: string, days: number }[] = [];

        loans.forEach(loan => {
            const nextDate = getNextEMIDate(loan.emiDate);
            const diffTime = nextDate.getTime() - today.getTime();
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

            if (diffDays >= 0 && diffDays <= 3) {
                urgentLoans.push({ name: loan.name, days: diffDays });
            }
        });
        return urgentLoans;
    }, [loans]);

    if (loans.length === 0) {
        return (
            <div style={{ textAlign: 'center', padding: '100px 0' }}>
                <h2 style={{ marginBottom: '16px', color: 'var(--color-primary)' }}>Welcome to LMS</h2>
                <p style={{ color: 'var(--color-text-muted)', marginBottom: '32px' }}>
                    Take control of your loans with our professional tracking system.<br />
                    Add your first loan to get started.
                </p>
                <button
                    onClick={() => navigate('/add-loan')}
                    style={{
                        backgroundColor: 'var(--color-primary)',
                        color: 'white',
                        border: 'none',
                        padding: '12px 24px',
                        borderRadius: 'var(--radius-lg)',
                        fontSize: '16px',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px'
                    }}
                >
                    <PlusCircle size={20} />
                    Add First Loan
                </button>
            </div>
        );
    }

    return (
        <div>
            <header style={{ marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h2 style={{ fontSize: '28px', fontWeight: 700, margin: 0 }}>Dashboard</h2>
                    <p style={{ color: 'var(--color-text-muted)', margin: '4px 0 0 0' }}>Overview of your financial health</p>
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
                    New Loan
                </button>
            </header>

            {reminders.length > 0 && (
                <div style={{
                    backgroundColor: '#FEF2F2',
                    color: '#991B1B',
                    padding: '16px',
                    borderRadius: 'var(--radius-md)',
                    marginBottom: '32px',
                    border: '1px solid #FECACA',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px'
                }}>
                    <AlertCircle size={24} />
                    <div>
                        <div style={{ fontWeight: 600 }}>Action Required</div>
                        <div style={{ fontSize: '14px' }}>
                            {reminders.map((r, i) => (
                                <span key={i} style={{ marginRight: '16px' }}>
                                    <strong>{r.name}</strong> is due {r.days === 0 ? 'TODAY' : `in ${r.days} days`}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Metrics Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '24px',
                marginBottom: '32px'
            }}>
                {/* Outstanding Balance */}
                <div className="gradient-card" style={{ padding: '24px', borderRadius: 'var(--radius-lg)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', opacity: 0.9 }}>
                        <TrendingUp size={20} />
                        <span style={{ fontSize: '14px', fontWeight: 600, letterSpacing: '0.5px' }}>TOTAL OUTSTANDING</span>
                    </div>
                    <div style={{ fontSize: '40px', fontWeight: 700 }}>
                        {formatCurrency(metrics.outstanding)}
                    </div>
                    <div style={{ marginTop: '16px', fontSize: '14px', opacity: 0.9 }}>
                        Original Principal: {formatCurrency(metrics.originalPrincipal)}
                    </div>
                </div>

                {/* Monthly Commitments */}
                <div className="glass-card" style={{ padding: '24px', borderRadius: 'var(--radius-lg)' }}>
                    <div style={{ fontSize: '14px', color: 'var(--color-text-muted)', marginBottom: '8px', fontWeight: 600, textTransform: 'uppercase' }}>Monthly Commitments</div>
                    <div style={{ fontSize: '32px', fontWeight: 700, color: 'var(--color-text-main)', marginBottom: '16px' }}>
                        {formatCurrency(metrics.monthlyEMI)}
                    </div>
                    <div style={{ fontSize: '14px', color: 'var(--color-text-muted)' }}>
                        Total across {loans.length} active loans
                    </div>
                </div>

                {/* Interest Paid */}
                <div className="glass-card" style={{ padding: '24px', borderRadius: 'var(--radius-lg)' }}>
                    <div style={{ fontSize: '14px', color: 'var(--color-text-muted)', marginBottom: '8px', fontWeight: 600, textTransform: 'uppercase' }}>Interest Paid So Far</div>
                    <div style={{ fontSize: '32px', fontWeight: 700, color: '#f59e0b', marginBottom: '16px' }}>
                        {formatCurrency(metrics.interestPaid)}
                    </div>
                    <div style={{ fontSize: '14px', color: 'var(--color-text-muted)' }}>
                        Principal Paid: {formatCurrency(metrics.principalPaid)}
                    </div>
                </div>
            </div>

            {/* Visuals Grid */}
            <div className="visuals-grid">
                <div className="glass-card" style={{ padding: '24px', borderRadius: 'var(--radius-lg)' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '24px' }}>Debt Structure</h3>
                    <SummaryChart principal={metrics.outstanding} interest={metrics.interestPaid} />
                </div>

                {/* Active Loans List (Compact) */}
                <div className="glass-card" style={{ padding: '24px', borderRadius: 'var(--radius-lg)', maxHeight: '400px', overflowY: 'auto' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '24px' }}>Your Loans</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {loans.map(loan => (
                            <div key={loan.id} style={{
                                padding: '12px',
                                border: '1px solid var(--color-border)',
                                borderRadius: 'var(--radius-md)',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease'
                            }} onClick={() => navigate(`/loan/${loan.id}`)}>
                                <div style={{ fontWeight: 600, marginBottom: '4px' }}>{loan.name}</div>
                                <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>
                                    {formatCurrency(loan.principalAmount)} • {loan.interestRate}%
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <style>{`
                .visuals-grid {
                    display: grid;
                    grid-template-columns: minmax(300px, 2fr) minmax(300px, 1fr);
                    gap: 24px;
                    margin-bottom: 32px;
                }
                
                @media (max-width: 900px) {
                    .visuals-grid {
                        grid-template-columns: 1fr;
                    }
                }
            `}</style>
        </div>
    );
};

export default Dashboard;
