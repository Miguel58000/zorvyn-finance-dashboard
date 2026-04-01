import React, { createContext, useContext, useState, useEffect } from 'react';

const FinanceContext = createContext();

const MOCK_TRANSACTIONS = [
  { id: 1, date: '2026-03-28', amount: 12500, category: 'Investment', type: 'income', name: 'Zorvyn Dividend' },
  { id: 2, date: '2026-03-27', amount: 450, category: 'Infrastructure', type: 'expense', name: 'AWS Cloud Services' },
  { id: 3, date: '2026-03-26', amount: 3200, category: 'Salary', type: 'income', name: 'Zorvyn Monthly Salary' },
  { id: 4, date: '2026-03-25', amount: 120, category: 'Subscription', type: 'expense', name: 'OpenAI API' },
  { id: 5, date: '2026-03-24', amount: 85, category: 'Dining', type: 'expense', name: 'Executive Lunch' },
  { id: 6, date: '2026-03-23', amount: 1200, category: 'Consulting', type: 'income', name: 'External Audit' },
  { id: 7, date: '2026-03-22', amount: 650, category: 'Marketing', type: 'expense', name: 'LinkedIn Ads' },
  { id: 8, date: '2026-03-21', amount: 2100, category: 'Equipment', type: 'expense', name: 'MacBook Pro M3 Max' },
];

export const FinanceProvider = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [transactions, setTransactions] = useState([]);
  const [currentRole, setCurrentRole] = useState(() => {
    return localStorage.getItem('zorvyn_role') || 'Admin';
  });
  
  const [filters, setFilters] = useState({
    type: 'all',
    category: 'all',
    search: '',
    highValueOnly: false,
  });

  // Simulate Zorvyn Cloud API Fetch
  useEffect(() => {
    const saved = localStorage.getItem('zorvyn_transactions');
    const initialData = saved ? JSON.parse(saved) : MOCK_TRANSACTIONS;
    
    const timer = setTimeout(() => {
      setTransactions(initialData);
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('zorvyn_transactions', JSON.stringify(transactions));
    }
  }, [transactions, isLoading]);

  useEffect(() => {
    localStorage.setItem('zorvyn_role', currentRole);
  }, [currentRole]);

  const addTransaction = (transaction) => {
    if (currentRole !== 'Admin') return;
    setTransactions(prev => [{ ...transaction, id: Date.now() }, ...prev]);
  };

  const deleteTransaction = (id) => {
    if (currentRole !== 'Admin') return;
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const updateTransaction = (id, updatedData) => {
    if (currentRole !== 'Admin') return;
    setTransactions(prev => prev.map(t => t.id === id ? { ...t, ...updatedData } : t));
  };

  const exportData = (format) => {
    const dataStr = format === 'json' 
      ? JSON.stringify(transactions, null, 2)
      : ['Date,Name,Amount,Type,Category', ...transactions.map(t => `${t.date},${t.name},${t.amount},${t.type},${t.category}`)].join('\n');
    
    const blob = new Blob([dataStr], { type: format === 'json' ? 'application/json' : 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `zorvyn_export_${Date.now()}.${format}`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const summary = transactions
    .filter(t => {
      const matchesCategory = filters.category === 'all' || t.category === filters.category;
      const matchesSearch = t.name.toLowerCase().includes(filters.search.toLowerCase()) || 
                          t.category.toLowerCase().includes(filters.search.toLowerCase());
      const matchesHighValue = !filters.highValueOnly || Math.abs(t.amount) > 5000;
      return matchesCategory && matchesSearch && matchesHighValue;
    })
    .reduce((acc, curr) => {
      if (curr.type === 'income') acc.income += curr.amount;
      else acc.expenses += curr.amount;
      acc.balance = acc.income - acc.expenses;
      return acc;
    }, { income: 0, expenses: 0, balance: 0 });

  return (
    <FinanceContext.Provider value={{
      transactions,
      summary,
      currentRole,
      setCurrentRole,
      filters,
      setFilters,
      addTransaction,
      deleteTransaction,
      updateTransaction,
      isLoading,
      exportData
    }}>
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => useContext(FinanceContext);
