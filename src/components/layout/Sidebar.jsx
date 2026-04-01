import { LayoutDashboard, ReceiptText, BarChart3, ShieldCheck, LogOut, Menu, X } from 'lucide-react';

export const Sidebar = ({ activeTab, setActiveTab, isOpen, onClose }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transactions', icon: ReceiptText },
    { id: 'insights', label: 'Insights', icon: BarChart3 },
  ];

  return (
    <aside className={`sidebar glass-panel ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <h2 className="title-display text-gradient">ZORVYN</h2>
          <span className="text-muted">Enterprise Finance</span>
        </div>
        <button className="close-sidebar-btn" onClick={onClose}>
          <X size={24} />
        </button>
      </div>
      
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => {
              setActiveTab(item.id);
              if (window.innerWidth <= 1024) onClose();
            }}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
      
      <div className="sidebar-footer">
        <div className="nav-item">
          <LogOut size={20} />
          <span>Logout</span>
        </div>
      </div>

      <style>{`
        .sidebar {
          width: 260px;
          height: calc(100vh - 2rem);
          margin: 1rem;
          padding: 2rem 1.5rem;
          display: flex;
          flex-direction: column;
          position: fixed;
          left: 0;
          top: 0;
          z-index: 100;
          transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .sidebar-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 3rem;
        }

        .close-sidebar-btn {
          display: none;
          color: var(--text-muted);
          padding: 0.5rem;
        }

        .sidebar-logo {
          display: flex;
          flex-direction: column;
        }

        .sidebar-logo h2 {
          font-size: 1.5rem;
          letter-spacing: 0.1em;
        }

        .sidebar-logo span {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .sidebar-nav {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.75rem 1rem;
          border-radius: var(--radius-md);
          color: var(--text-secondary);
          transition: var(--transition-base);
          width: 100%;
          text-align: left;
        }

        .nav-item:hover {
          background: var(--surface);
          color: var(--text-primary);
        }

        .nav-item.active {
          background: var(--primary);
          color: white;
          box-shadow: 0 4px 12px var(--primary-glow);
        }

        .sidebar-footer {
          margin-top: auto;
          border-top: 1px solid var(--border);
          padding-top: 1rem;
        }

        @media (max-width: 1024px) {
          .sidebar {
            position: fixed;
            left: 0;
            top: 0;
            bottom: 0;
            height: 100vh;
            margin: 0;
            border-radius: 0;
            transform: translateX(-100%);
            width: 280px;
          }

          .sidebar.open {
            transform: translateX(0);
          }

          .close-sidebar-btn {
            display: block;
          }
        }
      `}</style>
    </aside>
  );
};
