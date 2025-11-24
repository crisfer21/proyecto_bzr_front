import { useEffect, useState } from "react";
import api from "../api/api";

export default function Sales() {
  const [sales, setSales] = useState([]);

  useEffect(() => {
    api.get("sales/").then(res => setSales(res.data));
  }, []);

  return (
    <div className="container mt-4">
      <h3>Ventas</h3>
      <table className="table table-bordered mt-3">
        <thead>
          <tr>
            <th>ID</th>
            <th>Total</th>
            <th>Fecha</th>
          </tr>
        </thead>
        <tbody>
          {sales.map(s => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>${s.total}</td>
              <td>{s.created_at}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
