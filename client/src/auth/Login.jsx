import { useState } from "react";
import api, { setAuthHeaders } from "../api/api";

export default function Login({ onLogin }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ username: "", password: "" });
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    if (!form.username || !form.password) {
      setError("Please fill in all fields");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await api.post("/auth/login", form);
      localStorage.setItem("username", form.username);
      setStep(2);
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
    setLoading(false);
  };

  const handleVerify = async () => {
    if (!otp) {
      setError("Please enter the verification code");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await api.post("/auth/verify-otp", {
        username: localStorage.getItem("username"),
        otp: otp.toString()
      });
      const { username, role } = res.data.user;
      setAuthHeaders(role, username);
      localStorage.setItem("role", role);
      onLogin(role);
    } catch (err) {
      setError(err.response?.data?.message || "Verification failed");
    }
    setLoading(false);
  };

  const handleKeyDown = (e, action) => {
    if (e.key === "Enter") action();
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">🔐</div>
          <h1 className="auth-title">TrustVault</h1>
          <p className="auth-subtitle">Secure Banking Platform</p>
        </div>

        <div className="step-indicator">
          <div className={`step-dot ${step >= 1 ? "active" : ""}`}>1</div>
          <div className="step-line" />
          <div className={`step-dot ${step >= 2 ? "active" : ""}`}>2</div>
        </div>

        {error && <div className="error-message">{error}</div>}

        {step === 1 ? (
          <div className="auth-form" key="credentials">
            <div className="form-group">
              <label className="form-label">Username</label>
              <div className="input-wrapper">
                <span className="input-icon">👤</span>
                <input
                  className="form-input"
                  type="text"
                  placeholder="Enter your username"
                  value={form.username}
                  onChange={e => setForm({ ...form, username: e.target.value })}
                  onKeyDown={e => handleKeyDown(e, handleLogin)}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="input-wrapper">
                <span className="input-icon">🔒</span>
                <input
                  className="form-input"
                  type="password"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  onKeyDown={e => handleKeyDown(e, handleLogin)}
                />
              </div>
            </div>

            <button
              className="btn-primary"
              onClick={handleLogin}
              disabled={loading}
            >
              {loading ? "Authenticating..." : "Continue →"}
            </button>
          </div>
        ) : (
          <div className="auth-form" key="2fa">
            <div className="otp-message">
              <span className="otp-icon">📲</span>
              <p>
                A 6-digit verification code has been generated.
                <br />
                Check the <strong>server terminal</strong> for your OTP.
              </p>
            </div>

            <div className="form-group">
              <label className="form-label">2FA Verification Code</label>
              <div className="input-wrapper">
                <span className="input-icon">🔑</span>
                <input
                  className="form-input otp-input"
                  type="text"
                  placeholder="• • • • • •"
                  maxLength={6}
                  value={otp}
                  onChange={e => setOtp(e.target.value.replace(/\D/g, ""))}
                  onKeyDown={e => handleKeyDown(e, handleVerify)}
                  autoFocus
                />
              </div>
            </div>

            <button
              className="btn-primary"
              onClick={handleVerify}
              disabled={loading}
            >
              {loading ? "Verifying..." : "Verify & Login"}
            </button>

            <button
              className="btn-ghost"
              onClick={() => { setStep(1); setOtp(""); setError(""); }}
            >
              ← Back to Login
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
