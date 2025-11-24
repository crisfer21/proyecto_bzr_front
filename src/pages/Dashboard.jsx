import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="container mt-4">
      <h3>Bienvenido, {user?.username}</h3>
      <p>Rol: <strong>{user?.role}</strong></p>
    </div>
  );
}
