import React, { useState } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { Search, ArrowUp, ArrowDown, Trash2, Edit3, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { TransactionForm } from './TransactionForm';

export const TransactionList = () => {
  const { 
    transactions, 
    currentRole, 
    deleteTransaction, 
    filters, 
    setFilters,
    isLoading,
    exportData 
  } = useFinance();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [sortKey, setSortKey] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');

  if (isLoading) {
    return (
      <div className="loading-state glass-panel">
        <div className="spinner"></div>
        <p>Syncing with Zorvyn Cloud...</p>
        <style>{`
          .loading-state {
            height: 400px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 1.5rem;
          }
          .spinner {
            width: 40px;
            height: 40px;
            border: 3px solid var(--border);
            border-top: 3px solid var(--primary);
            border-radius: 50%;
            animation: spin 1s linear infinite;
          }
          @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        `}</style>
      </div>
    );
  }

  const handleSort = (key) => {
    if (sortKey === key) setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    else {
      setSortKey(key);
      setSortOrder('desc');
    }
  };

  const filteredTransactions = transactions
    .filter(t => {
      const matchesSearch = t.name.toLowerCase().includes(filters.search.toLowerCase()) || 
                          t.category.toLowerCase().includes(filters.search.toLowerCase());
      const matchesType = filters.type === 'all' || t.type === filters.type;
      const matchesCategory = filters.category === 'all' || t.category === filters.category;
      const matchesHighValue = !filters.highValueOnly || Math.abs(t.amount) > 5000;
      return matchesSearch && matchesType && matchesCategory && matchesHighValue;
    })
    .sort((a, b) => {
      const valA = a[sortKey];
      const valB = b[sortKey];
      if (sortOrder === 'asc') return valA > valB ? 1 : -1;
      return valA < valB ? 1 : -1;
    });

  return (
    <div className="transactions-view">
      <div className="view-header">
        <h2 className="title-display">Transactions</h2>
        <div className="header-actions-group">
          <div className="export-group">
            <button className="btn-secondary sm" onClick={() => exportData('csv')}>Export CSV</button>
            <button className="btn-secondary sm" onClick={() => exportData('json')}>Export JSON</button>
          </div>
          {currentRole === 'Admin' && (
            <button 
              className="add-btn primary"
              onClick={() => {
                setEditingTransaction(null);
                setIsModalOpen(true);
              }}
            >
              <Plus size={18} />
              <span>New Transaction</span>
            </button>
          )}
        </div>
      </div>

      <div className="table-container glass-panel">
        <table className="transaction-table">
          <thead>
            <tr>
              <th onClick={() => handleSort('date')}>
                Date {sortKey === 'date' && (sortOrder === 'desc' ? <ArrowDown size={14} /> : <ArrowUp size={14} />)}
              </th>
              <th onClick={() => handleSort('name')}>Description</th>
              <th onClick={() => handleSort('category')}>Category</th>
              <th onClick={() => handleSort('amount')}>Amount</th>
              <th>Status</th>
              {currentRole === 'Admin' && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            <AnimatePresence mode="popLayout">
              {filteredTransactions.map((t) => (
                <motion.tr 
                  key={t.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  <td className="date-cell">{t.date}</td>
                  <td className="name-cell">{t.name}</td>
                  <td>
                    <span className="category-badge">{t.category}</span>
                  </td>
                  <td className={`amount-cell ${t.type}`}>
                    {t.type === 'income' ? '+' : '-'}${t.amount.toLocaleString()}
                  </td>
                  <td>
                    <span className="status-badge completed">Completed</span>
                  </td>
                  {currentRole === 'Admin' && (
                    <td className="actions-cell">
                      <button 
                        className="action-btn"
                        onClick={() => {
                          setEditingTransaction(t);
                          setIsModalOpen(true);
                        }}
                      >
                        <Edit3 size={16} />
                      </button>
                      <button className="action-btn delete" onClick={() => deleteTransaction(t.id)}>
                        <Trash2 size={16} />
                      </button>
                    </td>
                  )}
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
        
        {filteredTransactions.length === 0 && (
          <div className="empty-state">
            <p className="text-muted">No transactions found match your filters.</p>
          </div>
        )}
      </div>

      {isModalOpen && (
        <TransactionForm 
          onClose={() => {
            setIsModalOpen(false);
            setEditingTransaction(null);
          }} 
          editingTransaction={editingTransaction}
        />
      )}

      <style>{`
        .transactions-view {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .view-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .header-actions-group {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .export-group {
          display: flex;
          gap: 0.5rem;
        }

        .btn-secondary.sm {
          padding: 0.4rem 0.8rem;
          font-size: 0.75rem;
          background: var(--surface);
          color: var(--text-secondary);
          border-radius: var(--radius-sm);
        }

        .btn-secondary.sm:hover {
          background: var(--surface-hover);
          color: var(--text-primary);
        }

        .add-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.6rem 1.2rem;
          background: var(--primary);
          color: white;
          border-radius: var(--radius-md);
          font-weight: 500;
          box-shadow: 0 4px 12px var(--primary-glow);
        }

        .filters-bar {
          padding: 1rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .filter-group-main {
          display: flex;
          gap: 1rem;
          width: 100%;
        }

        .search-box {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          background: var(--bg-secondary);
          padding: 0.5rem 1rem;
          border-radius: var(--radius-md);
          border: 1px solid var(--border);
          flex: 1;
        }

        .search-box input {
          background: transparent;
          border: none;
          padding: 0;
          width: 100%;
        }

        .table-container {
          padding: 1.5rem;
          overflow-x: auto;
        }

        .transaction-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }

        .transaction-table th {
          padding: 1rem;
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-muted);
          border-bottom: 1px solid var(--border);
          cursor: pointer;
        }

        .transaction-table th:hover {
          color: var(--text-primary);
        }

        .transaction-table td {
          padding: 1.25rem 1rem;
          font-size: 0.9375rem;
          border-bottom: 1px solid var(--border);
        }

        .date-cell { color: var(--text-muted); font-size: 0.8rem; }
        .name-cell { font-weight: 500; }
        
        .category-badge {
          padding: 0.25rem 0.6rem;
          background: rgba(255, 255, 255, 0.05);
          border-radius: var(--radius-sm);
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .amount-cell { font-weight: 600; font-family: var(--font-display); }
        .amount-cell.income { color: var(--secondary); }
        .amount-cell.expense { color: var(--text-primary); }

        .status-badge {
          padding: 0.25rem 0.6rem;
          border-radius: var(--radius-sm);
          font-size: 0.75rem;
          font-weight: 500;
        }

        .status-badge.completed {
          background: rgba(16, 185, 129, 0.1);
          color: var(--secondary);
        }

        .actions-cell {
          display: flex;
          gap: 0.5rem;
        }

        .action-btn {
          padding: 0.4rem;
          border-radius: var(--radius-sm);
          color: var(--text-muted);
          transition: var(--transition-fast);
        }

        .action-btn:hover {
          background: var(--surface);
          color: var(--primary);
        }

        .action-btn.delete:hover {
          color: var(--destructive);
        }

        .empty-state {
          padding: 3rem;
          text-align: center;
        }
      `}</style>
    </div>
  );
};
