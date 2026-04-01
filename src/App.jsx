import React, { useState } from 'react';
import { FinanceProvider, useFinance } from './context/FinanceContext';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { SummaryCard } from './components/dashboard/SummaryCard';
import { TrendChart } from './components/dashboard/TrendChart';
import { CategoryChart } from './components/dashboard/CategoryChart';
import { TransactionList } from './components/transactions/TransactionList';
import { Insights } from './components/insights/Insights';
import { motion, AnimatePresence } from 'framer-motion';

const DashboardContent = () => {
  const { summary } = useFinance();
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="dashboard-content"
    >
      <div className="summary-grid">
        <SummaryCard 
          title="Total Balance" 
          amount={summary.balance} 
          type="balance" 
          trend={12.5} 
        />
        <SummaryCard 
          title="Total Income" 
          amount={summary.income} 
          type="income" 
          trend={8.2} 
        />
        <SummaryCard 
          title="Total Expenses" 
          amount={summary.expenses} 
          type="expense" 
          trend={-4.1} 
        />
      </div>

      <div className="charts-grid">
        <TrendChart />
        <CategoryChart />
      </div>

      <style>{`
        .summary-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }
        
        .charts-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 1.5rem;
        }

        @media (max-width: 1200px) {
          .charts-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </motion.div>
  );
};

const Main = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  return (
    <div className="app-container">
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mobile-overlay"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      
      <main className="main-content">
        <Header 
          title={activeTab === 'dashboard' ? 'Overview' : activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} 
          onMenuClick={() => setIsSidebarOpen(true)}
        />
        
        <div className="content-wrapper">
          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' && <DashboardContent key="dashboard" />}
            {activeTab === 'transactions' && <TransactionList key="transactions" />}
            {activeTab === 'insights' && <Insights key="insights" />}
          </AnimatePresence>
        </div>
      </main>

      <style>{`
        .app-container {
          display: flex;
          min-height: 100vh;
        }
        
        .main-content {
          flex: 1;
          display: flex;
          flex-direction: column;
        }
        
        .content-wrapper {
          padding: 0 2rem 2rem 280px;
          flex: 1;
        }

        .mobile-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          backdrop-filter: blur(4px);
          z-index: 95;
          display: none;
        }

        @media (max-width: 1024px) {
          .content-wrapper {
            padding-left: 2rem;
            padding-right: 2rem;
          }
          .mobile-overlay {
            display: block;
          }
        }

        @media (max-width: 640px) {
          .content-wrapper {
            padding-left: 1rem;
            padding-right: 1rem;
          }
        }
      `}</style>
    </div>
  );
};

function App() {
  return (
    <FinanceProvider>
      <Main />
    </FinanceProvider>
  );
}

export default App;
