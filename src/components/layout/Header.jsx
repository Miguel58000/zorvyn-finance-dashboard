import React from 'react';
import { useFinance } from '../../context/FinanceContext';
import { User, Bell, Search, Shield, Eye, Menu, ShieldAlert } from 'lucide-react';

export const Header = ({ title, onMenuClick }) => {
  const { currentRole, setCurrentRole, filters, setFilters } = useFinance();

  return (
    <header className="header glass-panel">
      <button className="mobile-menu-btn" onClick={onMenuClick}>
        <Menu size={24} />
      </button>
      <div className="header-search">
        <Search size={18} className="text-muted" />
        <input 
          type="text" 
          placeholder="Global search" 
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />
      </div>

      <div className="header-filters">
        <button 
          className={`high-value-btn ${filters.highValueOnly ? 'active' : ''}`}
          onClick={() => setFilters({ ...filters, highValueOnly: !filters.highValueOnly })}
        >
          <ShieldAlert size={16} />
          <span>High Value (&gt;$5k)</span>
        </button>

        <select 
          value={filters.category}
          onChange={(e) => setFilters({ ...filters, category: e.target.value })}
          className="category-select"
        >
          <option value="all">Global (All Depts)</option>
          <option value="Infrastructure">Infrastructure</option>
          <option value="Salary">Salary</option>
          <option value="Investment">Investment</option>
          <option value="Subscription">Subscription</option>
          <option value="Dining">Dining</option>
          <option value="Equipment">Equipment</option>
        </select>
      </div>
      
      <div className="header-actions">
        <div className="role-switcher">
          <button 
            className={`role-btn ${currentRole === 'Viewer' ? 'active' : ''}`}
            onClick={() => setCurrentRole('Viewer')}
            title="Switch to Viewer Role"
          >
            <Eye size={16} />
            <span>Viewer</span>
          </button>
          <button 
            className={`role-btn ${currentRole === 'Admin' ? 'active' : ''}`}
            onClick={() => setCurrentRole('Admin')}
            title="Switch to Admin Role"
          >
            <Shield size={16} />
            <span>Admin</span>
          </button>
        </div>

        <button className="action-icon">
          <Bell size={20} />
          <span className="badge"></span>
        </button>
        
        <div className="user-profile">
          <div className="avatar">
            <User size={20} />
          </div>
          <div className="user-info">
            <span className="user-name">Miguel Zorvyn</span>
            <span className="user-role">{currentRole}</span>
          </div>
        </div>
      </div>

      <style>{`
        .header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.75rem 2rem;
          margin: 1rem 1rem 2rem 280px;
          height: 64px;
          z-index: 90;
        }

        .mobile-menu-btn {
          display: none;
          color: var(--text-primary);
          padding: 0.5rem;
          margin-right: 0.5rem;
        }

        .header-search {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          background: var(--bg-secondary);
          padding: 0.5rem 1rem;
          border-radius: var(--radius-md);
          border: 1px solid var(--border);
          width: 300px;
        }

        .header-search input {
          background: transparent;
          border: none;
          padding: 0;
          font-size: 0.875rem;
          width: 100%;
        }

        .header-filters {
          margin-left: 2rem;
          padding-left: 2rem;
          border-left: 1px solid var(--border);
        }

        .category-select {
          background: var(--bg-secondary);
          border: 1px solid var(--border);
          color: var(--text-primary);
          padding: 0.4rem 1rem;
          border-radius: var(--radius-md);
          font-size: 0.875rem;
          font-weight: 500;
          cursor: pointer;
          transition: var(--transition-fast);
        }

        .category-select:hover {
          border-color: var(--primary);
        }

        .high-value-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: var(--bg-secondary);
          border: 1px solid var(--border);
          color: var(--text-secondary);
          padding: 0.4rem 1rem;
          border-radius: var(--radius-md);
          font-size: 0.825rem;
          font-weight: 500;
          cursor: pointer;
          transition: var(--transition-fast);
          margin-right: 1rem;
        }

        .high-value-btn:hover {
          border-color: var(--destructive);
          color: var(--destructive);
        }

        .high-value-btn.active {
          background: var(--destructive);
          border-color: var(--destructive);
          color: white;
          box-shadow: 0 0 15px rgba(239, 68, 68, 0.4);
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .role-switcher {
          display: flex;
          background: var(--bg-secondary);
          padding: 0.25rem;
          border-radius: var(--radius-md);
          border: 1px solid var(--border);
        }

        .role-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.4rem 0.8rem;
          border-radius: var(--radius-sm);
          font-size: 0.75rem;
          font-weight: 500;
          color: var(--text-secondary);
        }

        .role-btn.active {
          background: var(--surface);
          color: var(--primary);
          box-shadow: var(--shadow-sm);
        }

        .action-icon {
          position: relative;
          color: var(--text-secondary);
        }

        .badge {
          position: absolute;
          top: -2px;
          right: -2px;
          width: 8px;
          height: 8px;
          background: var(--primary);
          border-radius: 50%;
          border: 2px solid var(--bg-secondary);
        }

        .user-profile {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding-left: 1.5rem;
          border-left: 1px solid var(--border);
        }

        .avatar {
          width: 36px;
          height: 36px;
          background: var(--primary);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        .user-info {
          display: flex;
          flex-direction: column;
        }

        .user-name {
          font-size: 0.875rem;
          font-weight: 600;
        }

        .user-role {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        @media (max-width: 1024px) {
          .header {
            margin: 1rem;
            padding: 0.75rem 1.25rem;
            gap: 0.5rem;
          }
          .mobile-menu-btn {
            display: block;
          }
          .header-search {
            max-width: 140px;
          }
          .header-filters {
            display: block;
            margin-left: 1rem;
            padding-left: 1rem;
          }
          .category-select {
            padding: 0.4rem 0.6rem;
            font-size: 0.75rem;
          }
        }

        @media (max-width: 768px) {
          .header-search {
            display: none;
          }
          .header-filters {
            flex: 1;
          }
          .category-select {
            width: 100%;
          }
          .user-info {
            display: none;
          }
          .header-actions {
            gap: 0.5rem;
          }
        }
      `}</style>
    </header>
  );
};
