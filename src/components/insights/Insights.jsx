import React from 'react';
import { useFinance } from '../../context/FinanceContext';
import { Lightbulb, TrendingUp, TrendingDown, Award } from 'lucide-react';
import { motion } from 'framer-motion';

export const Insights = () => {
  const { transactions, summary } = useFinance();

  const expenseTransactions = transactions.filter(t => t.type === 'expense');
  const categories = expenseTransactions.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});

  const highestCategory = Object.keys(categories).reduce((a, b) => categories[a] > categories[b] ? a : b, 'None');
  const avgExpense = expenseTransactions.length ? summary.expenses / expenseTransactions.length : 0;

  const insightsList = [
    {
      title: 'Monthly Performance',
      value: '+14.2%',
      desc: 'Operational efficiency has improved by 14.2% since last month.',
      icon: TrendingUp,
      color: 'var(--primary)',
    },
    {
      title: 'Highest Spending',
      value: highestCategory,
      desc: `Your biggest expense category is ${highestCategory}.`,
      icon: TrendingDown,
      color: 'var(--destructive)',
    },
    {
      title: 'Average Expense',
      value: `$${avgExpense.toFixed(2)}`,
      desc: 'Typical transaction value for operations.',
      icon: Award,
      color: 'var(--accent)',
    },
    {
      title: 'Income vs Expense',
      value: `${((summary.expenses / (summary.income || 1)) * 100).toFixed(1)}%`,
      desc: 'Expense ratio relative to total income.',
      icon: Lightbulb,
      color: 'var(--secondary)',
    }
  ];

  return (
    <div className="insights-view">
      <h2 className="title-display">Financial Insights</h2>
      
      <div className="insights-grid">
        {insightsList.map((item, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="insight-card glass-panel"
          >
            <div className="insight-icon" style={{ backgroundColor: `${item.color}20`, color: item.color }}>
              <item.icon size={24} />
            </div>
            <div className="insight-info">
              <span className="insight-label">{item.title}</span>
              <h3 className="insight-value">{item.value}</h3>
              <p className="insight-desc">{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <style>{`
        .insights-view {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .insights-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 1.5rem;
        }

        .insight-card {
          padding: 2rem;
          display: flex;
          gap: 1.5rem;
          align-items: flex-start;
          transition: var(--transition-base);
        }

        .insight-card:hover {
          border-color: var(--primary);
        }

        .insight-icon {
          width: 56px;
          height: 56px;
          border-radius: var(--radius-lg);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .insight-info {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .insight-label {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .insight-value {
          font-size: 1.5rem;
          font-family: var(--font-display);
          font-weight: 700;
        }

        .insight-desc {
          font-size: 0.875rem;
          color: var(--text-secondary);
          line-height: 1.4;
        }
      `}</style>
    </div>
  );
};
