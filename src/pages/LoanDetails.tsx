import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLoans } from '../context/LoanContext';
import { calculateEMI, formatCurrency, getNextEMIDate, calculateTotalPayable, calculateTotalInterest } from '../utils/calculator';
import { ChevronLeft, CheckCircle, Trash2, Calendar } from 'lucide-react';
import LoanProgressChart from '../components/charts/LoanProgressChart';
import AmortizationSchedule from '../components/loans/AmortizationSchedule';

const LoanDetails: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const { getLoan, addPayment, deleteLoan } = useLoans();
    const navigate = useNavigate();
    const [showSchedule, setShowSchedule] = useState(false);

    const loan = getLoan(id || '');

    if (!loan) {
        return <div>Loan not found</div>;
    }

    const emi = calculateEMI(loan.principalAmount, loan.interestRate, loan.tenureMonths);
    const nextDate = getNextEMIDate(loan.emiDate);

    const handleMarkPaid = () => {
        addPayment(loan.id, {
            date: new Date().toISOString(),
            amount: emi,
            type: 'EMI'
        });
    };

    const handleDelete = () => {
        if (window.confirm('Are you sure you want to delete this loan?')) {
            deleteLoan(loan.id);
            navigate('/');
        }
    };

    return (
        <div>
            <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}>
                        <ChevronLeft color="var(--color-text-main)" />
                    </button>
                    <h2 style={{ fontSize: '20px' }}>{loan.name}</h2>
                </div>
                <div style={{ display: 'flex', gap: '16px' }}>
                    <button onClick={() => setShowSchedule(true)} style={{ background: 'none', border: 'none', color: 'var(--color-primary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '14px', fontWeight: 600 }}>
                        <Calendar size={18} />
                        Schedule
                    </button>
                    <button onClick={handleDelete} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}>
                        <Trash2 size={20} />
                    </button>
                </div>
            </header>

            {/* Main Info Card */}
            <div className="glass-card" style={{
                padding: '24px',
                borderRadius: 'var(--radius-lg)',
                marginBottom: '24px',
                textAlign: 'center'
            }}>
                <div style={{ fontSize: '14px', color: 'var(--color-text-muted)', marginBottom: '4px' }}>Monthly EMI</div>
                <div style={{ fontSize: '32px', fontWeight: 700, color: 'var(--color-primary)', marginBottom: '24px' }}>
                    {formatCurrency(emi)}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-around', borderTop: '1px solid var(--color-border)', paddingTop: '16px' }}>
                    <div>
                        <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>Principal</div>
                        <div style={{ fontWeight: 600 }}>{formatCurrency(loan.principalAmount)}</div>
                    </div>
                    <div>
                        <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>Rate</div>
                        <div style={{ fontWeight: 600 }}>{loan.interestRate}%</div>
                    </div>
                    <div>
                        <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>Tenure</div>
                        <div style={{ fontWeight: 600 }}>{loan.tenureMonths}m</div>
                    </div>
                </div>
            </div>

            {/* Repayment Progress Chart */}
            <div style={{ marginBottom: '24px' }}>
                <h3 style={{ fontSize: '18px', marginBottom: '12px', fontWeight: 600 }}>Repayment Progress</h3>
                <div className="glass-card" style={{ padding: '16px', borderRadius: 'var(--radius-lg)' }}>
                    <LoanProgressChart
                        paidPrincipal={0}
                        remainingPrincipal={loan.principalAmount}
                        paidInterest={0}
                        remainingInterest={calculateTotalInterest(calculateTotalPayable(emi, loan.tenureMonths), loan.principalAmount)}
                    />
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginTop: '12px', fontSize: '12px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <div style={{ width: 8, height: 8, background: '#10b981', borderRadius: '2px' }} />
                            <span style={{ color: 'var(--color-text-muted)' }}>Paid</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <div style={{ width: 8, height: 8, background: '#e2e8f0', borderRadius: '2px' }} />
                            <span style={{ color: 'var(--color-text-muted)' }}>Remaining</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Next Payment Action */}
            <div style={{ marginBottom: '32px' }}>
                <h3 style={{ fontSize: '18px', marginBottom: '12px' }}>Next Payment</h3>
                <div style={{
                    padding: '16px',
                    backgroundColor: 'var(--color-background)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-md)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <Calendar size={20} color="var(--color-primary)" />
                        <div>
                            <div style={{ fontWeight: 600 }}>Due {nextDate.toLocaleDateString()}</div>
                            <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>Regular EMI</div>
                        </div>
                    </div>
                    <button
                        onClick={handleMarkPaid}
                        style={{
                            backgroundColor: 'var(--color-primary)',
                            color: 'white',
                            border: 'none',
                            padding: '8px 16px',
                            borderRadius: 'var(--radius-sm)',
                            fontWeight: 600,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px'
                        }}
                    >
                        <CheckCircle size={16} />
                        Pay
                    </button>
                </div>
            </div>

            {/* Payment History */}
            <div style={{ marginBottom: '40px' }}>
                <h3 style={{ fontSize: '18px', marginBottom: '12px' }}>History</h3>
                {loan.payments.length === 0 ? (
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '14px', fontStyle: 'italic' }}>No payments recorded yet.</p>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {loan.payments.map((payment) => (
                            <div key={payment.id} style={{
                                padding: '12px',
                                backgroundColor: 'var(--color-surface)',
                                borderRadius: 'var(--radius-sm)',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                fontSize: '14px',
                                border: '1px solid var(--color-border)'
                            }}>
                                <div>
                                    <div style={{ fontWeight: 500 }}>{payment.type === 'EMI' ? 'Monthly Payment' : 'Prepayment'}</div>
                                    <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>{new Date(payment.date).toLocaleDateString()}</div>
                                </div>
                                <div style={{ fontWeight: 600, color: 'var(--color-primary)' }}>
                                    {formatCurrency(payment.amount)}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Amortization Schedule Modal */}
            {showSchedule && (
                <AmortizationSchedule
                    principal={loan.principalAmount}
                    interestRate={loan.interestRate}
                    tenureMonths={loan.tenureMonths}
                    onClose={() => setShowSchedule(false)}
                />
            )}
        </div>
    );
};

export default LoanDetails;
