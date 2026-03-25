import { createContext, useContext, useState, useEffect } from "react";
import axiosClient from "../api/axiosClient";
import { authAPI } from "../api/auth.api";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  /* Fetch user profile on mount relies on cookie */
  useEffect(() => {
    const loadUser = async () => {
      try {
        const { data } = await axiosClient.get("/auth/me");
        setUser(data.data); // Axios maps to response.data, and Backend maps payload to { data: user }
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    loadUser();
  }, []);

  const login = async (email, password) => {
    const response = await authAPI.login({ email, password });
    setUser(response.data);
    return response;
  };

  const signup = async (payload) => {
    const response = await authAPI.signup(payload);
    setUser(response.data);
    return response;
  };

  const logout = () => {
    authAPI.logout();
    setUser(null);
  };

  const value = { user, loading, login, signup, logout, setUser };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
