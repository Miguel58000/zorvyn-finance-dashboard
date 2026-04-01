import React, { useState } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { X, Save, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export const TransactionForm = ({ onClose, editingTransaction }) => {
  const { addTransaction, updateTransaction } = useFinance();
  
  const [formData, setFormData] = useState(editingTransaction || {
    name: '',
    amount: '',
    category: 'Infrastructure',
    type: 'expense',
    date: new Date().toISOString().split('T')[0],
  });

  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.amount) {
      setError('Please fill in all required fields.');
      return;
    }
    
    const transaction = {
      ...formData,
      amount: parseFloat(formData.amount),
    };

    if (editingTransaction) {
      updateTransaction(editingTransaction.id, transaction);
    } else {
      addTransaction(transaction);
    }
    
    onClose();
  };

  return (
    <div className="modal-overlay">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="modal-content glass-panel"
      >
        <div className="modal-header">
          <h3 className="title-display">{editingTransaction ? 'Edit Transaction' : 'New Transaction'}</h3>
          <button onClick={onClose} className="close-btn"><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className="transaction-form">
          {error && <div className="error-msg"><AlertCircle size={16}/> {error}</div>}
          
          <div className="form-group">
            <label>Description</label>
            <input 
              type="text" 
              placeholder="e.g. AWS Invoice"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Amount ($)</label>
              <input 
                type="number" 
                placeholder="0.00"
                value={formData.amount}
                onChange={(e) => setFormData({...formData, amount: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>Type</label>
              <select 
                value={formData.type}
                onChange={(e) => setFormData({...formData, type: e.target.value})}
              >
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Category</label>
              <select 
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
              >
                <option value="Infrastructure">Infrastructure</option>
                <option value="Salary">Salary</option>
                <option value="Investment">Investment</option>
                <option value="Subscription">Subscription</option>
                <option value="Dining">Dining</option>
                <option value="Equipment">Equipment</option>
              </select>
            </div>
            <div className="form-group">
              <label>Date</label>
              <input 
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({...formData, date: e.target.value})}
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="button" onClick={onClose} className="btn-secondary">Cancel</button>
            <button type="submit" className="btn-primary">
              <Save size={18} />
              <span>{editingTransaction ? 'Update' : 'Create'}</span>
            </button>
          </div>
        </form>
      </motion.div>

      <style>{`
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.7);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
        }

        .modal-content {
          width: 500px;
          padding: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .transaction-form {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .form-row {
          display: flex;
          gap: 1rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          flex: 1;
        }

        .form-group label {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
        }

        .error-msg {
          background: rgba(239, 68, 68, 0.1);
          color: var(--destructive);
          padding: 0.75rem;
          border-radius: var(--radius-sm);
          font-size: 0.875rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .form-actions {
          display: flex;
          justify-content: flex-end;
          gap: 1rem;
          margin-top: 1rem;
        }

        .btn-primary, .btn-secondary {
          padding: 0.75rem 1.5rem;
          border-radius: var(--radius-md);
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .btn-primary { background: var(--primary); color: white; }
        .btn-secondary { background: var(--surface); color: var(--text-primary); }

        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 4px 12px var(--primary-glow); }
        .btn-secondary:hover { background: var(--surface-hover); }
      `}</style>
    </div>
  );
};
