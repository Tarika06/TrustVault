import { useState } from "react";
import api from "../api/api";

export default function VerifyTransaction() {
  const [id, setId] = useState("");
  const [result, setResult] = useState(null);

  const verify = async () => {
    const res = await api.get(`/transaction/${id}/verify`);
    setResult(res.data);
  };

  return (
    <>
      <h3>Verify Transaction</h3>
      <input placeholder="Transaction ID" onChange={e => setId(e.target.value)} />
      <button onClick={verify}>Verify</button>
      {result && <pre>{JSON.stringify(result, null, 2)}</pre>}
    </>
  );
}
