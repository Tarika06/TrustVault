import { useEffect, useState } from "react";
import api from "../api/api";


export default function ViewTransactions() {
  const [tx, setTx] = useState([]);

  useEffect(() => {
    api.get("/transactions/view").then(res => setTx(res.data));
  }, []);

  return (
    <>
      <h3>Transaction History</h3>
      <pre>{JSON.stringify(tx, null, 2)}</pre>
    </>
  );
}
