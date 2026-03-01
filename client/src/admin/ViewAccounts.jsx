import { useState } from "react";
import api from "../api/api";

export default function ViewAccounts() {
  const [username, setUsername] = useState("");
  const [data, setData] = useState(null);

  const view = async () => {
    const res = await api.get(`/account/${username}`);
    setData(res.data);
  };

  return (
    <>
      <h3>View Account</h3>
      <input placeholder="Username" onChange={e => setUsername(e.target.value)} />
      <button onClick={view}>View</button>
      {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
    </>
  );
}
