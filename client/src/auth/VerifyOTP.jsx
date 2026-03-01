import { useState } from "react";
import api, { setAuthHeaders } from "../api/api";
import "../components/Card.css";
import "../components/Layout.css";

export default function VerifyOTP({ onVerified }) {
  const [otp, setOtp] = useState("");

  const submit = async () => {
    try {
      const res = await api.post("/auth/verify-otp", {
        username: localStorage.getItem("username"),
        otp: otp.toString()
      });

      const { username, role } = res.data.user;

      // ✅ THIS IS THE FIX
      setAuthHeaders(role, username);

      localStorage.setItem("role", role);

      onVerified(role);
    } catch (err) {
      alert(err.response?.data?.message || "OTP verification failed");
    }
  };

  return (
    <div className="center">
      <div className="card">
        <h2>📲 Verify OTP</h2>

        <input
          className="input"
          placeholder="Enter 6-digit OTP"
          onChange={e => setOtp(e.target.value)}
        />

        <button className="btn" onClick={submit}>
          Verify
        </button>
      </div>
    </div>
  );
}