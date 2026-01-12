import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface LoanProgressChartProps {
    paidPrincipal: number;
    remainingPrincipal: number;
    paidInterest: number;
    remainingInterest: number;
}

const LoanProgressChart: React.FC<LoanProgressChartProps> = ({
    paidPrincipal,
    remainingPrincipal,
    paidInterest,
    remainingInterest
}) => {
    const data = [
        {
            name: 'Principal',
            Paid: paidPrincipal,
            Remaining: remainingPrincipal,
        },
        {
            name: 'Interest',
            Paid: paidInterest,
            Remaining: remainingInterest,
        },
    ];

    return (
        <div style={{ width: '100%', height: '200px' }}>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart layout="vertical" data={data} margin={{ top: 0, right: 30, left: 10, bottom: 0 }}>
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" width={60} tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                    <Tooltip
                        cursor={{ fill: 'transparent' }}
                        formatter={(value: any) => [`₹${Number(value).toLocaleString()}`, 'Amount']}
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    />
                    <Bar dataKey="Paid" stackId="a" fill="#10b981" radius={[0, 0, 0, 0]} barSize={20} />
                    <Bar dataKey="Remaining" stackId="a" fill="#e2e8f0" radius={[0, 4, 4, 0]} barSize={20} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default LoanProgressChart;
