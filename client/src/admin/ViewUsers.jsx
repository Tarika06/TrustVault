import { useEffect, useState } from "react";
import api from "../api/api";

export default function ViewUsers() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    api.get("/users").then(res => setUsers(res.data));
  }, []);

  return (
    <>
      <h3>All Users</h3>
      <pre>{JSON.stringify(users, null, 2)}</pre>
    </>
  );
}
