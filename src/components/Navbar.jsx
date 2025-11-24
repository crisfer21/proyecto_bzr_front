import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
      <Link className="navbar-brand" to="/">RetailApp</Link>

      {user && (
        <ul className="navbar-nav me-auto">
          <li className="nav-item"><Link className="nav-link" to="/products">Productos</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/sales">Ventas</Link></li>
          {user.role === "admin" && (
            <li className="nav-item"><Link className="nav-link" to="/users">Usuarios</Link></li>
          )}
        </ul>
      )}

      {user && (
        <button className="btn btn-outline-light" onClick={logout}>Salir</button>
      )}
    </nav>
  );
}
