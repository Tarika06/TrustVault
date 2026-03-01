import { useState } from "react";

const SESSIONS = [
    { id: 1, device: "Windows PC — Chrome", location: "Mumbai, India", time: "Active now", icon: "💻", current: true },
    { id: 2, device: "iPhone 15 — Safari", location: "Mumbai, India", time: "2 hours ago", icon: "📱", current: false },
    { id: 3, device: "MacBook Pro — Firefox", location: "Delhi, India", time: "Yesterday", icon: "💻", current: false },
];

export default function SecuritySettings() {
    const [twoFA, setTwoFA] = useState(true);
    const [loginAlerts, setLoginAlerts] = useState(true);
    const [biometric, setBiometric] = useState(false);
    const [passwords, setPasswords] = useState({ current: "", newPass: "", confirm: "" });
    const [passMsg, setPassMsg] = useState("");

    const handlePasswordChange = (e) => {
        e.preventDefault();
        if (!passwords.current || !passwords.newPass || !passwords.confirm) {
            setPassMsg("Please fill in all fields");
            return;
        }
        if (passwords.newPass !== passwords.confirm) {
            setPassMsg("New passwords do not match");
            return;
        }
        if (passwords.newPass.length < 8) {
            setPassMsg("Password must be at least 8 characters");
            return;
        }
        setPassMsg("✅ Password updated successfully!");
        setPasswords({ current: "", newPass: "", confirm: "" });
        setTimeout(() => setPassMsg(""), 3000);
    };

    return (
        <div className="security-page">
            <div className="content-header">
                <h1>🛡️ Security Settings</h1>
                <p className="header-subtitle">Manage your account security and active sessions</p>
            </div>

            <div className="security-grid">
                {/* Left column */}
                <div>
                    {/* Active Sessions */}
                    <div className="glass-card" style={{ marginBottom: 20 }}>
                        <div className="card-header">
                            <h2>Active Sessions</h2>
                            <span style={{ fontSize: 12, color: "var(--text-muted)" }}>
                                {SESSIONS.length} devices
                            </span>
                        </div>
                        <div className="security-section">
                            {SESSIONS.map(s => (
                                <div className="session-item" key={s.id}>
                                    <span className="session-icon">{s.icon}</span>
                                    <div className="session-details">
                                        <span className="session-device">{s.device}</span>
                                        <span className="session-meta">{s.location} · {s.time}</span>
                                    </div>
                                    {s.current ? (
                                        <span className="session-badge current">This device</span>
                                    ) : (
                                        <button className="btn-danger-outline" onClick={() => { }}>
                                            Revoke
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Security Toggles */}
                    <div className="glass-card">
                        <div className="card-header">
                            <h2>Security Options</h2>
                        </div>
                        <div className="toggle-row">
                            <div className="toggle-info">
                                <span className="toggle-label">Two-Factor Authentication</span>
                                <span className="toggle-desc">Require OTP on every login</span>
                            </div>
                            <button
                                className={`toggle-switch ${twoFA ? "active" : ""}`}
                                onClick={() => setTwoFA(!twoFA)}
                            />
                        </div>
                        <div className="toggle-row">
                            <div className="toggle-info">
                                <span className="toggle-label">Login Alerts</span>
                                <span className="toggle-desc">Get notified on new sign-ins</span>
                            </div>
                            <button
                                className={`toggle-switch ${loginAlerts ? "active" : ""}`}
                                onClick={() => setLoginAlerts(!loginAlerts)}
                            />
                        </div>
                        <div className="toggle-row">
                            <div className="toggle-info">
                                <span className="toggle-label">Biometric Login</span>
                                <span className="toggle-desc">Use fingerprint or face ID</span>
                            </div>
                            <button
                                className={`toggle-switch ${biometric ? "active" : ""}`}
                                onClick={() => setBiometric(!biometric)}
                            />
                        </div>
                    </div>
                </div>

                {/* Right column — Change Password */}
                <div>
                    <div className="glass-card">
                        <div className="card-header">
                            <h2>Change Password</h2>
                        </div>
                        <form className="password-form" onSubmit={handlePasswordChange}>
                            <div className="form-group">
                                <label className="form-label">Current Password</label>
                                <input
                                    className="form-input"
                                    type="password"
                                    placeholder="Enter current password"
                                    value={passwords.current}
                                    onChange={e => setPasswords({ ...passwords, current: e.target.value })}
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">New Password</label>
                                <input
                                    className="form-input"
                                    type="password"
                                    placeholder="Min 8 characters"
                                    value={passwords.newPass}
                                    onChange={e => setPasswords({ ...passwords, newPass: e.target.value })}
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Confirm New Password</label>
                                <input
                                    className="form-input"
                                    type="password"
                                    placeholder="Re-enter new password"
                                    value={passwords.confirm}
                                    onChange={e => setPasswords({ ...passwords, confirm: e.target.value })}
                                />
                            </div>
                            {passMsg && (
                                <div style={{
                                    padding: "10px 14px",
                                    borderRadius: 8,
                                    fontSize: 13,
                                    background: passMsg.startsWith("✅") ? "var(--success-bg)" : "var(--danger-bg)",
                                    color: passMsg.startsWith("✅") ? "var(--success)" : "var(--danger)",
                                }}>
                                    {passMsg}
                                </div>
                            )}
                            <button className="btn-primary" type="submit">
                                Update Password
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
