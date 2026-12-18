import { createContext, useContext, useEffect, useState } from "react";
import { apiRequest } from "../utils/api.js";

// Context stores the logged-in user and token so every page can use them.
const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // When the app opens (or refreshes), check that the saved token is still valid
  useEffect(() => {
    async function checkToken() {
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const data = await apiRequest("/auth/me", "GET", null, token);
        setUser(data.user);
      } catch (error) {
        // Token is wrong or expired, so log the user out
        localStorage.removeItem("token");
        setToken(null);
        setUser(null);
      }
      setLoading(false);
    }
    checkToken();
  }, [token]);

  // Called after a successful register or login
  function login(data) {
    localStorage.setItem("token", data.token);
    setToken(data.token);
    setUser(data.user);
  }

  function logout() {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ token, user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Small helper so pages can write: const { user } = useAuth();
export function useAuth() {
  return useContext(AuthContext);
}
