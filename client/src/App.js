import { useState } from "react";
import Login from "./auth/Login";
import AdminDashboard from "./dashboard/AdminDashboard";
import CustomerDashboard from "./dashboard/CustomerDashboard";
import AuditorDashboard from "./dashboard/AuditorDashboard";

function App() {
  const [stage, setStage] = useState("LOGIN");
  const [role, setRole] = useState(null);

  const handleLogin = (verifiedRole) => {
    setRole(verifiedRole);
    setStage("DASHBOARD");
  };

  const handleLogout = () => {
    setStage("LOGIN");
    setRole(null);
    localStorage.clear();
  };

  if (stage === "LOGIN") {
    return <Login onLogin={handleLogin} />;
  }

  if (role === "ADMIN") return <AdminDashboard onLogout={handleLogout} />;
  if (role === "AUDITOR") return <AuditorDashboard onLogout={handleLogout} />;
  if (role === "CUSTOMER") return <CustomerDashboard onLogout={handleLogout} />;

  return <div style={{ color: 'white', padding: 40 }}>Invalid role</div>;
}

export default App;
