import { createContext, useContext, useState, useEffect } from "react";
import api from "../api/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // CARGAR USUARIO AL INICIAR
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);  // 🔥 IMPORTANTE
  }, []);

  const login = async (username, password) => {
    setLoading(true);

    const res = await api.post("token/", { username, password });
    localStorage.setItem("token", res.data.access);

    const me = await api.get("users/");
    const loggedUser = me.data.find((u) => u.username === username);

    setUser(loggedUser);
    localStorage.setItem("user", JSON.stringify(loggedUser));

    setLoading(false);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
