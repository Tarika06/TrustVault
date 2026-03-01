import { useEffect, useState } from "react";
import api from "../api/api";
import TransferModal from "../components/TransferModal";
import SecuritySettings from "../components/SecuritySettings";

const MOCK_TX = [
  { id: 1, type: "income", desc: "Salary Deposit", amount: 5200.00, date: "Feb 28, 2026", icon: "💰" },
  { id: 2, type: "expense", desc: "Netflix Subscription", amount: -15.99, date: "Feb 27, 2026", icon: "🎬" },
  { id: 3, type: "expense", desc: "Grocery Store", amount: -89.50, date: "Feb 26, 2026", icon: "🛒" },
  { id: 4, type: "income", desc: "Freelance Payment", amount: 1200.00, date: "Feb 25, 2026", icon: "💻" },
  { id: 5, type: "expense", desc: "Electric Bill", amount: -145.00, date: "Feb 24, 2026", icon: "⚡" },
  { id: 6, type: "expense", desc: "Restaurant", amount: -62.30, date: "Feb 23, 2026", icon: "🍽️" },
  { id: 7, type: "income", desc: "Refund — Amazon", amount: 34.99, date: "Feb 22, 2026", icon: "📦" },
];

const CHART = [
  { month: "Sep", income: 4200, expense: 2800 },
  { month: "Oct", income: 3800, expense: 3200 },
  { month: "Nov", income: 5100, expense: 2900 },
  { month: "Dec", income: 4600, expense: 3100 },
  { month: "Jan", income: 5800, expense: 3400 },
  { month: "Feb", income: 6200, expense: 2700 },
];

export default function CustomerDashboard({ onLogout }) {
  const [view, setView] = useState("overview");
  const [showTransfer, setShowTransfer] = useState(false);
  const [profile, setProfile] = useState(null);
  const [chartReady, setChartReady] = useState(false);

  useEffect(() => {
    api.get("/users/me").then(r => setProfile(r.data)).catch(() => { });
    const t = setTimeout(() => setChartReady(true), 400);
    return () => clearTimeout(t);
  }, []);

  const maxVal = Math.max(...CHART.flatMap(d => [d.income, d.expense]));

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span className="brand-icon">🔐</span>
          <span className="brand-text">TrustVault</span>
        </div>
        <nav className="sidebar-nav">
          <button className={`nav-item ${view === "overview" ? "active" : ""}`} onClick={() => setView("overview")}>
            <span className="nav-icon">📊</span><span>Overview</span>
          </button>
          <button className="nav-item" onClick={() => setShowTransfer(true)}>
            <span className="nav-icon">💸</span><span>Transfer</span>
          </button>
          <button className={`nav-item ${view === "security" ? "active" : ""}`} onClick={() => setView("security")}>
            <span className="nav-icon">🛡️</span><span>Security</span>
          </button>
        </nav>
        <div className="sidebar-footer">
          <div className="user-info">
            <div className="user-avatar">{profile?.username?.[0]?.toUpperCase() || "U"}</div>
            <div className="user-details">
              <span className="user-name">{profile?.username || "Loading..."}</span>
              <span className="user-role">{profile?.role || ""}</span>
            </div>
          </div>
          <button className="nav-item logout" onClick={onLogout}>
            <span className="nav-icon">🚪</span><span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Content */}
      <main className="main-content">
        {view === "overview" && (
          <>
            <div className="content-header">
              <h1>Welcome back, <span className="gradient-text">{profile?.username || "..."}</span></h1>
              <p className="header-subtitle">Here's your financial overview</p>
            </div>

            {/* Stats */}
            <div className="stats-grid">
              <div className="stat-card balance-card">
                <div className="stat-label">Total Balance</div>
                <div className="stat-value">$24,563.00</div>
                <div className="stat-change positive">↑ 12.5% from last month</div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">📈</div>
                <div className="stat-label">Monthly Income</div>
                <div className="stat-value" style={{ color: "var(--success)" }}>$6,200</div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">📉</div>
                <div className="stat-label">Monthly Expenses</div>
                <div className="stat-value" style={{ color: "var(--danger)" }}>$2,700</div>
              </div>
            </div>

            {/* Chart + Transactions */}
            <div className="content-grid">
              <div className="glass-card">
                <div className="card-header">
                  <h2>Income vs Expenses</h2>
                  <div className="chart-legend">
                    <span className="legend-item"><span className="legend-dot purple" /> Income</span>
                    <span className="legend-item"><span className="legend-dot cyan" /> Expenses</span>
                  </div>
                </div>
                <div className="chart-container">
                  {CHART.map((d, i) => (
                    <div className="chart-bar-group" key={i}>
                      <div className="chart-bars-wrap">
                        <div
                          className="chart-bar income"
                          style={{ height: chartReady ? `${(d.income / maxVal) * 100}%` : "0%", transitionDelay: `${i * 0.08}s` }}
                        >
                          <span className="bar-tooltip">${d.income.toLocaleString()}</span>
                        </div>
                        <div
                          className="chart-bar expense"
                          style={{ height: chartReady ? `${(d.expense / maxVal) * 100}%` : "0%", transitionDelay: `${i * 0.08 + 0.04}s` }}
                        >
                          <span className="bar-tooltip">${d.expense.toLocaleString()}</span>
                        </div>
                      </div>
                      <span className="chart-label">{d.month}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-card">
                <div className="card-header">
                  <h2>Recent Transactions</h2>
                </div>
                <div className="transactions-list">
                  {MOCK_TX.map(tx => (
                    <div className="transaction-item" key={tx.id}>
                      <div className={`transaction-icon ${tx.type}`}>{tx.icon}</div>
                      <div className="transaction-details">
                        <span className="transaction-desc">{tx.desc}</span>
                        <span className="transaction-date">{tx.date}</span>
                      </div>
                      <span className={`transaction-amount ${tx.type}`}>
                        {tx.amount > 0 ? "+" : ""}${Math.abs(tx.amount).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {view === "security" && <SecuritySettings />}
      </main>

      {showTransfer && <TransferModal onClose={() => setShowTransfer(false)} />}
    </div>
  );
}
