import { useState } from "react";
import api from "../api/api";
import SecuritySettings from "../components/SecuritySettings";

export default function AuditorDashboard({ onLogout }) {
  const [view, setView] = useState("verify");
  const [txId, setTxId] = useState("");
  const [result, setResult] = useState(null);
  const [verifyErr, setVerifyErr] = useState("");
  const [historyMsg, setHistoryMsg] = useState("");

  const verifyTransaction = async () => {
    setResult(null);
    setVerifyErr("");
    if (!txId.trim()) { setVerifyErr("Enter a transaction ID"); return; }
    try {
      const res = await api.get(`/transaction/${txId}/verify`);
      setResult(res.data);
    } catch (err) {
      setVerifyErr(err.response?.data?.message || "Verification failed");
    }
  };

  const viewHistory = async () => {
    setHistoryMsg("");
    try {
      const res = await api.get("/transactions/view");
      setHistoryMsg(res.data.message || "Access granted");
    } catch (err) {
      setHistoryMsg(err.response?.data?.message || "Access denied");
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
          <button className={`nav-item ${view === "verify" ? "active" : ""}`} onClick={() => setView("verify")}>
            <span className="nav-icon">✅</span><span>Verify</span>
          </button>
          <button className={`nav-item ${view === "history" ? "active" : ""}`} onClick={() => setView("history")}>
            <span className="nav-icon">📋</span><span>History</span>
          </button>
          <button className={`nav-item ${view === "security" ? "active" : ""}`} onClick={() => setView("security")}>
            <span className="nav-icon">🛡️</span><span>Security</span>
          </button>
        </nav>
        <div className="sidebar-footer">
          <div className="user-info">
            <div className="user-avatar">A</div>
            <div className="user-details">
              <span className="user-name">{localStorage.getItem("username") || "Auditor"}</span>
              <span className="user-role">Auditor</span>
            </div>
          </div>
          <button className="nav-item logout" onClick={onLogout}>
            <span className="nav-icon">🚪</span><span>Logout</span>
          </button>
        </div>
      </aside>

      <main className="main-content">
        {view === "verify" && (
          <>
            <div className="content-header">
              <h1>✅ Transaction Verification</h1>
              <p className="header-subtitle">Verify digital signatures and data integrity</p>
            </div>

            <div className="glass-card" style={{ maxWidth: 700 }}>
              <div className="card-header">
                <h2>Verify Transaction Integrity</h2>
              </div>
              <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
                <div className="input-wrapper" style={{ flex: 1 }}>
                  <span className="input-icon">🔍</span>
                  <input
                    className="form-input"
                    placeholder="Enter Transaction ID"
                    value={txId}
                    onChange={e => setTxId(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && verifyTransaction()}
                  />
                </div>
                <button className="btn-outline" onClick={verifyTransaction} style={{ whiteSpace: "nowrap" }}>
                  Verify
                </button>
              </div>

              {verifyErr && <div className="error-message">{verifyErr}</div>}

              {result && (
                <div className="verify-result">
                  <div className="verify-row">
                    <span className="verify-label">Data Integrity</span>
                    <span className={`verify-value ${result.integrity === "INTACT" ? "intact" : "tampered"}`}>
                      {result.integrity === "INTACT" ? "✅ " : "❌ "}{result.integrity}
                    </span>
                  </div>
                  <div className="verify-row">
                    <span className="verify-label">Digital Signature</span>
                    <span className={`verify-value ${result.validSignature ? "intact" : "tampered"}`}>
                      {result.validSignature ? "✅ Valid" : "❌ Invalid"}
                    </span>
                  </div>
                  <div className="verify-row">
                    <span className="verify-label">Confidence</span>
                    <span className="verify-value" style={{ color: result.validSignature ? "var(--success)" : "var(--danger)" }}>
                      {result.validSignature ? "100% — No tampering detected" : "Transaction may be compromised"}
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="glass-card" style={{ maxWidth: 700, marginTop: 20, padding: 20 }}>
              <p style={{ color: "var(--text-muted)", fontSize: 13, lineHeight: 1.6 }}>
                💡 <strong style={{ color: "var(--text-secondary)" }}>How it works:</strong> Each transaction is hashed with SHA-256 and signed using RSA private key.
                Verification reconstructs the hash and validates the signature against the public key, ensuring the data hasn't been altered.
              </p>
            </div>
          </>
        )}

        {view === "history" && (
          <>
            <div className="content-header">
              <h1>📋 Transaction History</h1>
              <p className="header-subtitle">Access control list (ACL) protected resource</p>
            </div>

            <div className="glass-card" style={{ maxWidth: 700 }}>
              <div className="card-header">
                <h2>ACL Access Check</h2>
              </div>
              <button className="btn-primary" onClick={viewHistory} style={{ maxWidth: 280 }}>
                Request Transaction History
              </button>
              {historyMsg && (
                <div style={{
                  marginTop: 16,
                  padding: 16,
                  borderRadius: 12,
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  color: "var(--text-secondary)",
                  fontSize: 14,
                }}>
                  {historyMsg}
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
