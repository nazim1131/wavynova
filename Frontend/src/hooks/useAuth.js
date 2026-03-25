// import { useState, useCallback, useEffect } from 'react';
// import { authAPI } from '../api/auth.api';
// import { storage } from '../utils/storage';

// export function useAuth() {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const fetchUser = useCallback(async () => {
//     try {
//       const data = await authAPI.getCurrentUser();
//       setUser(data);
//     } catch (err) {
//       setUser(null);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchUser();
//   }, [fetchUser]);

//   const login = async (email, password) => {
//     setError(null);
//     try {
//       const data = await authAPI.login(email, password);
//       setUser(data.user);
//       if (data.token) storage.setToken(data.token);
//       return { success: true };
//     } catch (err) {
//       const msg = err.response?.data?.message || 'Login failed';
//       setError(msg);
//       return { success: false, error: msg };
//     }
//   };

//   const signup = async (userData) => {
//     setError(null);
//     try {
//       const data = await authAPI.signup(userData);
//       setUser(data.user);
//       if (data.token) storage.setToken(data.token);
//       return { success: true };
//     } catch (err) {
//       const msg = err.response?.data?.message || 'Signup failed';
//       setError(msg);
//       return { success: false, error: msg };
//     }
//   };

//   const logout = async () => {
//     try {
//       await authAPI.logout();
//     } catch (err) {
//       console.error('Logout failed on backend:', err);
//     } finally {
//       setUser(null);
//       storage.removeToken();
//       window.location.href = "/login";
//     }
//   };

//   return {
//     user,
//     loading,
//     error,
//     login,
//     signup,
//     logout,
//     refreshUser: fetchUser
//   };
// }
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}