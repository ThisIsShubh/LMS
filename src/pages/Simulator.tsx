import React, { useState, useMemo } from 'react';
import { useLoans } from '../context/LoanContext';
import { calculateEMI, calculateTenure, calculateTotalPayable, calculateTotalInterest, formatCurrency } from '../utils/calculator';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Calculator } from 'lucide-react';

const Simulator: React.FC = () => {
    const { loans } = useLoans();
    const navigate = useNavigate();
    const [selectedLoanId, setSelectedLoanId] = useState<string>(loans.length > 0 ? loans[0].id : '');
    const [prepayment, setPrepayment] = useState<string>('');

    const loan = loans.find(l => l.id === selectedLoanId);

    const simulation = useMemo(() => {
        if (!loan) return null;

        const amount = Number(prepayment);
        if (amount <= 0) return null;

        const currentEMI = calculateEMI(loan.principalAmount, loan.interestRate, loan.tenureMonths);

        // Calculations without prepayment
        const currentTotalPayable = calculateTotalPayable(currentEMI, loan.tenureMonths);
        const currentTotalInterest = calculateTotalInterest(currentTotalPayable, loan.principalAmount);

        // Calculations with prepayment
        // Assumption: Prepayment happens immediately, reducing principal
        const newPrincipal = loan.principalAmount - amount;
        if (newPrincipal <= 0) return { saved: currentTotalInterest, monthsSaved: loan.tenureMonths };

        const newTenure = calculateTenure(newPrincipal, loan.interestRate, currentEMI);
        const newTotalPayable = calculateTotalPayable(currentEMI, newTenure) + amount; // + amount paid now
        const newTotalInterest = newTotalPayable - loan.principalAmount; // Total money went out - Initial Principal

        const saved = currentTotalInterest - newTotalInterest;
        const monthsSaved = loan.tenureMonths - newTenure;

        return {
            saved,
            monthsSaved,
            newTenure,
            newTotalInterest
        };
    }, [loan, prepayment]);

    if (loans.length === 0) {
        return <div style={{ padding: '24px' }}>Please add a loan first.</div>;
    }

    return (
        <div>
            <header style={{ display: 'flex', alignItems: 'center', marginBottom: '24px', gap: '16px' }}>
                <button onClick={() => navigate('/')} style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}>
                    <ChevronLeft color="var(--color-text-main)" />
                </button>
                <h2>Prepayment Simulator</h2>
            </header>

            <div style={{ marginBottom: '24px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: 'var(--color-text-muted)' }}>Select Loan</label>
                <select
                    value={selectedLoanId}
                    onChange={e => setSelectedLoanId(e.target.value)}
                    style={{
                        width: '100%',
                        padding: '12px',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid var(--color-border)',
                        background: 'white',
                        fontSize: '16px'
                    }}
                >
                    {loans.map(l => (
                        <option key={l.id} value={l.id}>{l.name}</option>
                    ))}
                </select>
            </div>

            <div style={{ marginBottom: '32px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: 'var(--color-text-muted)' }}>Extra Payment Amount (₹)</label>
                <input
                    type="number"
                    value={prepayment}
                    onChange={e => setPrepayment(e.target.value)}
                    placeholder="e.g. 50000"
                    style={{
                        width: '100%',
                        padding: '12px',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid var(--color-border)',
                        fontSize: '16px'
                    }}
                />
            </div>

            {simulation ? (
                <div style={{
                    padding: '24px',
                    backgroundColor: 'var(--color-surface)',
                    borderRadius: 'var(--radius-lg)',
                    boxShadow: 'var(--shadow-md)',
                    border: '1px solid var(--color-primary)'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: 'var(--color-primary)' }}>
                        <Calculator size={20} />
                        <h3 style={{ fontSize: '18px', margin: 0 }}>Simulation Results</h3>
                    </div>

                    <div style={{ marginBottom: '16px' }}>
                        <div style={{ fontSize: '14px', color: 'var(--color-text-muted)' }}>Interest Saved</div>
                        <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--color-primary)' }}>
                            {simulation.saved > 0 ? formatCurrency(simulation.saved) : '₹0'}
                        </div>
                    </div>

                    <div>
                        <div style={{ fontSize: '14px', color: 'var(--color-text-muted)' }}>Tenure Reduced By</div>
                        <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--color-text-main)' }}>
                            {Math.max(0, Math.round(simulation.monthsSaved))} Months
                        </div>
                    </div>
                </div>
            ) : (
                <div style={{ textAlign: 'center', color: 'var(--color-text-muted)', marginTop: '40px' }}>
                    Enter an amount to see savings.
                </div>
            )}
        </div>
    );
};

export default Simulator;
