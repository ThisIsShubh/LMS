import React from 'react';
import type { Loan } from '../../types';
import { calculateEMI, formatCurrency, getNextEMIDate } from '../../utils/calculator';
import { Calendar, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface LoanCardProps {
    loan: Loan;
}

const LoanCard: React.FC<LoanCardProps> = ({ loan }) => {
    const navigate = useNavigate();
    const emi = calculateEMI(loan.principalAmount, loan.interestRate, loan.tenureMonths);
    const nextDate = getNextEMIDate(loan.emiDate);
    const formattedDate = nextDate.toLocaleDateString('en-US', { day: 'numeric', month: 'short' });

    return (
        <div
            onClick={() => navigate(`/loan/${loan.id}`)}
            style={{
                padding: '16px',
                backgroundColor: 'var(--color-surface)',
                borderRadius: 'var(--radius-md)',
                boxShadow: 'var(--shadow-sm)',
                border: '1px solid var(--color-border)',
                cursor: 'pointer',
                transition: 'transform 0.2s',
            }}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <div>
                    <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--color-text-main)', margin: 0 }}>{loan.name}</h3>
                    <span style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>
                        {loan.interestRate}% Interest • {loan.tenureMonths} Months
                    </span>
                </div>
                <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--color-text-main)' }}>
                        {formatCurrency(emi)}
                    </div>
                    <span style={{ fontSize: '10px', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Per Month</span>
                </div>
            </div>

            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingTop: '12px',
                borderTop: '1px solid var(--color-background)'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--color-primary)' }}>
                    <Calendar size={14} />
                    <span style={{ fontSize: '12px', fontWeight: 500 }}>Due {formattedDate}</span>
                </div>

                <ChevronRight size={16} color="var(--color-text-muted)" />
            </div>
        </div>
    );
};

export default LoanCard;
