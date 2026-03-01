import { useState } from "react";
import api from "../api/api";


export default function CreateTransaction() {
  const [toUser, setToUser] = useState("");
  const [amount, setAmount] = useState("");
  const [txId, setTxId] = useState("");
  const [error, setError] = useState("");

  const submit = async () => {
    try {
      const res = await api.post("/transaction", {
        toUser,
        amount
      });
      setTxId(res.data.transactionId);
      setError("");
    } catch (err) {
      setError("Transaction failed");
    }
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: 16 }}>
      <h3>Make Transaction</h3>

      <input
        type="text"
        placeholder="Send To (Username)"
        value={toUser}
        onChange={(e) => setToUser(e.target.value)}
      />
      <br />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <br />

      <button onClick={submit}>Send Money</button>

      {txId && <p>Transaction ID: {txId}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
