import { useEffect, useState } from "react";
import api from "../api/api";

export default function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    api.get("users/").then(res => setUsers(res.data));
  }, []);

  return (
    <div className="container mt-4">
      <h3>Usuarios</h3>
      <table className="table mt-3">
        <thead>
          <tr>
            <th>Usuario</th>
            <th>Rol</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id}>
              <td>{u.username}</td>
              <td>{u.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
