import useFirestore from "../hook/useFirestore";
import { useEffect, useState } from "react";

export default function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    useFirestore("users").then(setUsers);
  }, []);

  return (
    <div>
      {users.map(u => <p key={u.id}>{u.email}</p>)}
    </div>
  );
}
