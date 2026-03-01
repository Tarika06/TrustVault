import { useState } from "react";
import api from "../api/api";
import SecuritySettings from "../components/SecuritySettings";

export default function AdminDashboard({ onLogout }) {
  const [view, setView] = useState("users");
  const [users, setUsers] = useState([]);
  const [usersLoaded, setUsersLoaded] = useState(false);
  const [username, setUsername] = useState("");
  const [account, setAccount] = useState(null);
  const [accountErr, setAccountErr] = useState("");

  const fetchUsers = async () => {
    try {
      const res = await api.get("/users");
      setUsers(Array.isArray(res.data) ? res.data : []);
      setUsersLoaded(true);
    } catch {
      setUsers([]);
    }
  };

  const fetchAccount = async () => {
    setAccount(null);
    setAccountErr("");
    if (!username.trim()) { setAccountErr("Enter a username"); return; }
    try {
      const res = await api.get(`/account/${username}`);
      setAccount(res.data);
    } catch (err) {
      setAccountErr(err.response?.data?.message || "Account not found");
    }
  };

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span className="brand-icon">🔐</span>
          <span className="brand-text">TrustVault</span>
        </div>
        <nav className="sidebar-nav">
          <button className={`nav-item ${view === "users" ? "active" : ""}`} onClick={() => setView("users")}>
            <span className="nav-icon">👥</span><span>Users</span>
          </button>
          <button className={`nav-item ${view === "accounts" ? "active" : ""}`} onClick={() => setView("accounts")}>
            <span className="nav-icon">💳</span><span>Accounts</span>
          </button>
          <button className={`nav-item ${view === "security" ? "active" : ""}`} onClick={() => setView("security")}>
            <span className="nav-icon">🛡️</span><span>Security</span>
          </button>
        </nav>
        <div className="sidebar-footer">
          <div className="user-info">
            <div className="user-avatar">A</div>
            <div className="user-details">
              <span className="user-name">{localStorage.getItem("username") || "Admin"}</span>
              <span className="user-role">Administrator</span>
            </div>
          </div>
          <button className="nav-item logout" onClick={onLogout}>
            <span className="nav-icon">🚪</span><span>Logout</span>
          </button>
        </div>
      </aside>

      <main className="main-content">
        {view === "users" && (
          <>
            <div className="content-header">
              <h1>👥 User Management</h1>
              <p className="header-subtitle">View and manage all registered users</p>
            </div>

            <div className="glass-card">
              <div className="card-header">
                <h2>All Users</h2>
                <button className="btn-outline" onClick={fetchUsers}>
                  {usersLoaded ? "Refresh" : "Load Users"}
                </button>
              </div>

              {users.length > 0 ? (
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Username</th>
                      <th>Role</th>
                      <th>Created</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u, i) => (
                      <tr key={i}>
                        <td style={{ fontWeight: 500 }}>{u.username}</td>
                        <td>
                          <span className={`role-badge ${u.role?.toLowerCase()}`}>
                            {u.role}
                          </span>
                        </td>
                        <td style={{ color: "var(--text-muted)" }}>
                          {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p style={{ color: "var(--text-muted)", padding: "20px 0", textAlign: "center" }}>
                  {usersLoaded ? "No users found" : "Click \"Load Users\" to view"}
                </p>
              )}
            </div>
          </>
        )}

        {view === "accounts" && (
          <>
            <div className="content-header">
              <h1>💳 Account Viewer</h1>
              <p className="header-subtitle">View decrypted customer account details</p>
            </div>

            <div className="glass-card">
              <div className="card-header">
                <h2>Lookup Account</h2>
              </div>
              <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
                <div className="input-wrapper" style={{ flex: 1 }}>
                  <span className="input-icon">🔍</span>
                  <input
                    className="form-input"
                    placeholder="Enter customer username"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && fetchAccount()}
                  />
                </div>
                <button className="btn-outline" onClick={fetchAccount} style={{ whiteSpace: "nowrap" }}>
                  View Account
                </button>
              </div>

              {accountErr && <div className="error-message">{accountErr}</div>}

              {account && (
                <div className="account-detail">
                  <p><strong>Username</strong><span>{account.username}</span></p>
                  <p><strong>Balance</strong><span style={{ color: "var(--success)", fontWeight: 600 }}>${account.balance}</span></p>
                  <p><strong>Card Number</strong><span style={{ fontFamily: "monospace" }}>{account.cardNumber}</span></p>
                </div>
              )}
            </div>
          </>
        )}

        {view === "security" && <SecuritySettings />}
      </main>
    </div>
  );
}
