import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface SummaryChartProps {
    principal: number;
    interest: number;
}

const SummaryChart: React.FC<SummaryChartProps> = ({ principal, interest }) => {
    const data = [
        { name: 'Principal', value: principal, color: '#10b981' }, // emerald-500
        { name: 'Interest', value: interest, color: '#f59e0b' },  // amber-500
    ];

    if (principal === 0 && interest === 0) return null;

    return (
        <div style={{ width: '100%', height: '250px' }}>
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                        ))}
                    </Pie>
                    <Tooltip
                        formatter={(value: any) => [`₹${Number(value).toLocaleString()}`, 'Amount']}
                        contentStyle={{
                            borderRadius: '12px',
                            border: 'none',
                            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                        }}
                    />
                </PieChart>
            </ResponsiveContainer>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginTop: '-10px' }}>
                {data.map(item => (
                    <div key={item.name} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px' }}>
                        <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: item.color }} />
                        <span style={{ color: 'var(--color-text-muted)' }}>{item.name}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SummaryChart;
