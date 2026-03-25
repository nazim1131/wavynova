import axios from "axios";

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000,
  withCredentials: true,
});

/* ── Request interceptor ─────────────────────────────── */
axiosClient.interceptors.request.use(
  (config) => {
    // Let the browser handle FormData boundaries natively
    if (config.data instanceof FormData) {
      delete config.headers["Content-Type"];
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/* ── Response interceptor ────────────────────────────── */
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Prevent infinite redirect loops by ignoring auth-specific endpoints
      const url = error.config?.url || "";
      const isAuthRoute = url.includes("/auth/me") || url.includes("/auth/login") || url.includes("/auth/register");

      if (!isAuthRoute) {
        // Only redirect on genuine protected data faults
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

export default axiosClient;
