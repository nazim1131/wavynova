import axiosClient from "./axiosClient";

export const authAPI = {
  login: async (credentials) => {
    const res = await axiosClient.post("/auth/login", credentials);
    return res.data;
  },

  signup: async (userData) => {
    const res = await axiosClient.post("/auth/register", userData);
    return res.data;
  },

  getCurrentUser: async () => {
    const res = await axiosClient.get("/auth/me");
    return res.data;
  },

  logout: () => {
    window.location.href = "/login";
  },
};
