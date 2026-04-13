import { createContext, useContext, useEffect, useState } from "react";

import api from "../../lib/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("freelancehub_token"));
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("freelancehub_user");
    return raw ? JSON.parse(raw) : null;
  });

  useEffect(() => {
    if (!token) {
      return;
    }

    api
      .get("/auth/me")
      .then((response) => setUser(response.data.data.user))
      .catch(() => logout());
  }, [token]);

  const persistSession = (nextToken, nextUser) => {
    localStorage.setItem("freelancehub_token", nextToken);
    localStorage.setItem("freelancehub_user", JSON.stringify(nextUser));
    setToken(nextToken);
    setUser(nextUser);
  };

  const login = async (payload, mode) => {
    const response = await api.post(`/auth/${mode}`, payload);
    persistSession(response.data.data.token, response.data.data.user);
  };

  const logout = () => {
    localStorage.removeItem("freelancehub_token");
    localStorage.removeItem("freelancehub_user");
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ token, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

