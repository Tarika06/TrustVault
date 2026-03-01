import { useState } from "react";
import api from "../api/api";

export default function TransferModal({ onClose }) {
    const [step, setStep] = useState(1);
    const [toUser, setToUser] = useState("");
    const [amount, setAmount] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [txId, setTxId] = useState("");

    const handleNext = () => {
        setError("");
        if (step === 1) {
            if (!toUser.trim()) { setError("Please enter a recipient"); return; }
            setStep(2);
        } else if (step === 2) {
            if (!amount || parseFloat(amount) <= 0) { setError("Please enter a valid amount"); return; }
            setStep(3);
        }
    };

    const handleConfirm = async () => {
        setLoading(true);
        setError("");
        try {
            const res = await api.post("/transaction", { toUser, amount });
            setTxId(res.data.transactionId);
            localStorage.setItem("lastTransactionId", res.data.transactionId);
            setStep(4);
        } catch (err) {
            setError(err.response?.data?.message || "Transfer failed");
        }
        setLoading(false);
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter") handleNext();
    };

    return (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
            <div className="modal-content">
                <div className="modal-header">
                    <h2>💸 Transfer Funds</h2>
                    <button className="modal-close" onClick={onClose}>✕</button>
                </div>

                {step < 4 && (
                    <div className="modal-steps">
                        <div className={`modal-step ${step >= 1 ? (step > 1 ? "done" : "active") : ""}`}>
                            {step > 1 ? "✓" : "1"}
                        </div>
                        <div className="modal-step-line" />
                        <div className={`modal-step ${step >= 2 ? (step > 2 ? "done" : "active") : ""}`}>
                            {step > 2 ? "✓" : "2"}
                        </div>
                        <div className="modal-step-line" />
                        <div className={`modal-step ${step >= 3 ? "active" : ""}`}>3</div>
                    </div>
                )}

                {error && <div className="error-message">{error}</div>}

                {step === 1 && (
                    <div className="auth-form">
                        <div className="form-group">
                            <label className="form-label">Recipient Username</label>
                            <div className="input-wrapper">
                                <span className="input-icon">👤</span>
                                <input
                                    className="form-input"
                                    placeholder="Enter recipient username"
                                    value={toUser}
                                    onChange={e => setToUser(e.target.value)}
                                    onKeyDown={handleKeyDown}
                                    autoFocus
                                />
                            </div>
                        </div>
                        <button className="btn-primary" onClick={handleNext}>
                            Continue →
                        </button>
                    </div>
                )}

                {step === 2 && (
                    <div className="auth-form">
                        <div className="form-group">
                            <label className="form-label">Amount (USD)</label>
                            <div className="input-wrapper">
                                <span className="input-icon">💵</span>
                                <input
                                    className="form-input"
                                    type="number"
                                    placeholder="0.00"
                                    value={amount}
                                    onChange={e => setAmount(e.target.value)}
                                    onKeyDown={handleKeyDown}
                                    autoFocus
                                    min="0"
                                    step="0.01"
                                />
                            </div>
                        </div>
                        <button className="btn-primary" onClick={handleNext}>
                            Review Transfer →
                        </button>
                        <button className="btn-ghost" onClick={() => setStep(1)}>
                            ← Back
                        </button>
                    </div>
                )}

                {step === 3 && (
                    <div className="auth-form">
                        <div style={{ marginBottom: 24 }}>
                            <div className="confirm-row">
                                <span className="confirm-label">Recipient</span>
                                <span className="confirm-value">{toUser}</span>
                            </div>
                            <div className="confirm-row">
                                <span className="confirm-label">Amount</span>
                                <span className="confirm-value amount">${parseFloat(amount).toFixed(2)}</span>
                            </div>
                            <div className="confirm-row">
                                <span className="confirm-label">From</span>
                                <span className="confirm-value">{localStorage.getItem("username")}</span>
                            </div>
                            <div className="confirm-row" style={{ borderBottom: "none" }}>
                                <span className="confirm-label">Security</span>
                                <span className="confirm-value" style={{ color: "var(--success)" }}>🔐 Digitally Signed</span>
                            </div>
                        </div>
                        <button className="btn-primary" onClick={handleConfirm} disabled={loading}>
                            {loading ? "Processing..." : "Confirm & Send"}
                        </button>
                        <button className="btn-ghost" onClick={() => setStep(2)}>
                            ← Back
                        </button>
                    </div>
                )}

                {step === 4 && (
                    <div className="success-animation">
                        <span className="success-icon">✅</span>
                        <p className="success-text">Transfer Successful!</p>
                        <p className="success-sub" style={{ marginBottom: 8 }}>
                            Transaction ID:
                        </p>
                        <p className="success-sub" style={{ fontSize: 12, color: "var(--cyan-400)" }}>
                            {txId}
                        </p>
                        <button className="btn-primary" style={{ marginTop: 24 }} onClick={onClose}>
                            Done
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
