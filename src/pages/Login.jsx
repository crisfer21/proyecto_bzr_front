import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();   // 🔥 NECESARIO
  const [username, setUser] = useState("");
  const [password, setPass] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await login(username, password);
    navigate("/");  // 🔥 Ahora sí navega
  };

  return (
    <div className="container mt-5">
      <h2>Iniciar Sesión</h2>
      <form className="col-4" onSubmit={handleSubmit}>
        <input 
          className="form-control mb-2" 
          type="text"
          placeholder="Usuario"
          value={username}
          onChange={e => setUser(e.target.value)} 
        />

        <input 
          className="form-control mb-2" 
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={e => setPass(e.target.value)} 
        />

        <button className="btn btn-primary w-100">
          Ingresar
        </button>
      </form>
    </div>
  );
}
