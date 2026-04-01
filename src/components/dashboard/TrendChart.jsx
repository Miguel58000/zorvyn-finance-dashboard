import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useFinance } from '../../context/FinanceContext';

export const TrendChart = () => {
  const { transactions, filters } = useFinance();

  const filteredData = transactions
    .filter(t => {
      const matchesCategory = filters.category === 'all' || t.category === filters.category;
      const matchesSearch = t.name.toLowerCase().includes(filters.search.toLowerCase()) || 
                          t.category.toLowerCase().includes(filters.search.toLowerCase());
      const matchesHighValue = !filters.highValueOnly || Math.abs(t.amount) > 5000;
      return matchesCategory && matchesSearch && matchesHighValue;
    });

  // Group by month
  const monthlyData = filteredData.reduce((acc, curr) => {
    const month = new Date(curr.date).toLocaleString('default', { month: 'short' });
    if (!acc[month]) acc[month] = 0;
    acc[month] += curr.amount;
    return acc;
  }, {});

  const data = Object.keys(monthlyData).map(month => ({
    name: month,
    balance: monthlyData[month]
  })).sort((a, b) => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return months.indexOf(a.name) - months.indexOf(b.name);
  });
  return (
    <div className="chart-container glass-panel">
      <div className="chart-header">
        <h3 className="title-display">Financial Performance</h3>
        <span className="text-muted">Net balance trend over the last 6 months</span>
      </div>
      
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
              tickFormatter={(value) => `$${value/1000}k`}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'var(--bg-secondary)', 
                borderColor: 'var(--border)',
                borderRadius: '8px',
                color: 'var(--text-primary)'
              }}
              itemStyle={{ color: 'var(--primary)' }}
            />
            <Area 
              type="monotone" 
              dataKey="balance" 
              stroke="var(--primary)" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorBalance)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <style>{`
        .chart-container {
          padding: 1.5rem;
          margin-top: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .chart-header {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .chart-header h3 {
          font-size: 1.1rem;
        }

        .chart-header span {
          font-size: 0.8rem;
        }
      `}</style>
    </div>
  );
};
