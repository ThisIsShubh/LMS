import React from 'react';
import { generateAmortizationSchedule } from '../../utils/amortization';
import { X } from 'lucide-react';
import { formatCurrency } from '../../utils/calculator';

interface AmortizationScheduleProps {
    principal: number;
    interestRate: number;
    tenureMonths: number;
    onClose: () => void;
}

const AmortizationSchedule: React.FC<AmortizationScheduleProps> = ({ principal, interestRate, tenureMonths, onClose }) => {
    const schedule = generateAmortizationSchedule(principal, interestRate, tenureMonths);

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            zIndex: 100,
            display: 'flex',
            justifyContent: 'flex-end'
        }}>
            <div
                style={{
                    width: '100%',
                    maxWidth: '400px',
                    backgroundColor: 'var(--color-background)',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    boxShadow: '-4px 0 15px rgba(0,0,0,0.1)',
                    animation: 'slideIn 0.3s ease-out'
                }}
            >
                <div style={{
                    padding: '16px',
                    borderBottom: '1px solid var(--color-border)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    backgroundColor: 'white'
                }}>
                    <h3 style={{ margin: 0, fontSize: '18px' }}>Amortization Schedule</h3>
                    <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                        <X size={24} />
                    </button>
                </div>

                <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                        <thead>
                            <tr style={{ color: 'var(--color-text-muted)', textAlign: 'right' }}>
                                <th style={{ textAlign: 'left', paddingBottom: '8px' }}>Month</th>
                                <th style={{ paddingBottom: '8px' }}>Principal</th>
                                <th style={{ paddingBottom: '8px' }}>Interest</th>
                                <th style={{ paddingBottom: '8px' }}>Balance</th>
                            </tr>
                        </thead>
                        <tbody>
                            {schedule.map((row) => (
                                <tr key={row.month} style={{ borderBottom: '1px solid var(--color-border)' }}>
                                    <td style={{ padding: '12px 0', textAlign: 'left', color: 'var(--color-text-muted)' }}>{row.month}</td>
                                    <td style={{ padding: '12px 0', textAlign: 'right', fontWeight: 500, color: '#10b981' }}>{formatCurrency(row.principalComponent)}</td>
                                    <td style={{ padding: '12px 0', textAlign: 'right', color: '#f59e0b' }}>{formatCurrency(row.interestComponent)}</td>
                                    <td style={{ padding: '12px 0', textAlign: 'right', fontWeight: 600 }}>{formatCurrency(row.outstandingBalance)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            <style>
                {`
            @keyframes slideIn {
                from { transform: translateX(100%); }
                to { transform: translateX(0); }
            }
            `}
            </style>
        </div>
    );
};

export default AmortizationSchedule;
