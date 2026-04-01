import React from 'react';
import { TrendingUp, TrendingDown, Wallet, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export const SummaryCard = ({ title, amount, type, trend }) => {
  const isPositive = type === 'income' || (type === 'balance' && trend > 0);
  
  const Icon = type === 'income' ? ArrowUpRight : type === 'expense' ? ArrowDownRight : Wallet;
  const trendColor = isPositive ? 'var(--secondary)' : 'var(--destructive)';

  return (
    <div className="summary-card glass-panel">
      <div className="card-header">
        <div className={`icon-box ${type}`}>
          <Icon size={24} />
        </div>
        <div className="trend-stat" style={{ color: trendColor }}>
          {trend > 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          <span>{Math.abs(trend)}%</span>
        </div>
      </div>
      
      <div className="card-content">
        <span className="card-title">{title}</span>
        <h3 className="card-amount">
          ${amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
        </h3>
      </div>

      <style>{`
        .summary-card {
          padding: 1.5rem;
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          transition: var(--transition-base);
        }

        .summary-card:hover {
          transform: translateY(-5px);
          border-color: var(--primary);
          box-shadow: 0 10px 30px -10px var(--primary-glow);
        }

        .card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .icon-box {
          width: 48px;
          height: 48px;
          border-radius: var(--radius-lg);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .icon-box.balance { background: rgba(59, 130, 246, 0.1); color: var(--primary); }
        .icon-box.income { background: rgba(16, 185, 129, 0.1); color: var(--secondary); }
        .icon-box.expense { background: rgba(239, 68, 68, 0.1); color: var(--destructive); }

        .trend-stat {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          font-size: 0.75rem;
          font-weight: 600;
          background: rgba(255, 255, 255, 0.05);
          padding: 0.25rem 0.6rem;
          border-radius: var(--radius-sm);
        }

        .card-content {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .card-title {
          font-size: 0.875rem;
          color: var(--text-secondary);
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.025em;
        }

        .card-amount {
          font-size: 1.75rem;
          font-family: var(--font-display);
          font-weight: 700;
        }

        @media (max-width: 640px) {
          .summary-card {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};
