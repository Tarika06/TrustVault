import { useState } from "react";
import api from "../api/api";

export default function Register({ onRegistered }) {
  const [form, setForm] = useState({ username: "", password: "", role: "CUSTOMER" });

  const submit = async () => {
    await api.post("/auth/register", form);
    onRegistered(form.username);
  };

  return (
    <div>
      <h2>Register</h2>
      <input placeholder="Username" onChange={e => setForm({ ...form, username: e.target.value })} />
      <input type="password" placeholder="Password" onChange={e => setForm({ ...form, password: e.target.value })} />
      <select onChange={e => setForm({ ...form, role: e.target.value })}>
        <option>CUSTOMER</option>
        <option>ADMIN</option>
        <option>AUDITOR</option>
      </select>
      <button onClick={submit}>Register</button>
    </div>
  );
}
