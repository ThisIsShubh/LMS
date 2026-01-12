import React, { useState } from 'react';
import { useLoans } from '../context/LoanContext';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';

const AddLoan: React.FC = () => {
    const { addLoan } = useLoans();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        principalAmount: '',
        interestRate: '',
        tenureMonths: '',
        emiDate: '',
        startDate: new Date().toISOString().split('T')[0]
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name || !formData.principalAmount) return;

        addLoan({
            name: formData.name,
            principalAmount: Number(formData.principalAmount),
            interestRate: Number(formData.interestRate),
            tenureMonths: Number(formData.tenureMonths),
            emiDate: Number(formData.emiDate),
            startDate: new Date(formData.startDate).toISOString()
        });

        navigate('/');
    };

    const inputStyle = {
        width: '100%',
        padding: '12px',
        borderRadius: 'var(--radius-sm)',
        border: '1px solid var(--color-border)',
        fontSize: '16px',
        marginTop: '8px'
    };

    const labelStyle = {
        display: 'block',
        marginTop: '16px',
        color: 'var(--color-text-muted)',
        fontSize: '14px',
        fontWeight: 500
    };

    return (
        <div>
            <header style={{ display: 'flex', alignItems: 'center', marginBottom: '24px', gap: '16px' }}>
                <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}>
                    <ChevronLeft color="var(--color-text-main)" />
                </button>
                <h2>Add New Loan</h2>
            </header>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column' }}>
                <label style={labelStyle}>
                    Loan Name
                    <input
                        type="text"
                        placeholder="e.g. Home Loan"
                        style={inputStyle}
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        required
                    />
                </label>

                <label style={labelStyle}>
                    Loan Amount (₹)
                    <input
                        type="number"
                        placeholder="500000"
                        style={inputStyle}
                        value={formData.principalAmount}
                        onChange={e => setFormData({ ...formData, principalAmount: e.target.value })}
                        required
                        min="1000"
                    />
                </label>

                <div style={{ display: 'flex', gap: '16px' }}>
                    <label style={{ ...labelStyle, flex: 1 }}>
                        Interest Rate (% p.a)
                        <input
                            type="number"
                            placeholder="10.5"
                            step="0.1"
                            style={inputStyle}
                            value={formData.interestRate}
                            onChange={e => setFormData({ ...formData, interestRate: e.target.value })}
                            required
                        />
                    </label>

                    <label style={{ ...labelStyle, flex: 1 }}>
                        Tenure (Months)
                        <input
                            type="number"
                            placeholder="60"
                            style={inputStyle}
                            value={formData.tenureMonths}
                            onChange={e => setFormData({ ...formData, tenureMonths: e.target.value })}
                            required
                        />
                    </label>
                </div>

                <label style={labelStyle}>
                    EMI Date (Day of month)
                    <input
                        type="number"
                        placeholder="5"
                        min="1"
                        max="31"
                        style={inputStyle}
                        value={formData.emiDate}
                        onChange={e => setFormData({ ...formData, emiDate: e.target.value })}
                        required
                    />
                </label>

                <label style={labelStyle}>
                    Start Date
                    <input
                        type="date"
                        style={inputStyle}
                        value={formData.startDate}
                        onChange={e => setFormData({ ...formData, startDate: e.target.value })}
                        required
                    />
                </label>

                <button
                    type="submit"
                    style={{
                        backgroundColor: 'var(--color-primary)',
                        color: 'white',
                        border: 'none',
                        padding: '16px',
                        borderRadius: 'var(--radius-lg)',
                        fontSize: '16px',
                        marginTop: '32px',
                        fontWeight: 600,
                        cursor: 'pointer'
                    }}
                >
                    Save Loan
                </button>
            </form>
        </div>
    );
};

export default AddLoan;
