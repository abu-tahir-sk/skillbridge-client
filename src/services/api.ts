import axios from "axios";
import Cookies from "js-cookie";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export const api = axios.create({
  baseURL: API_URL,
  withCredentials: true, // send HttpOnly cookies
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach JWT from HttpOnly cookie isn't possible directly (cookie is HttpOnly).
// We read it via document.cookie fallback if needed, but primarily the browser sends it automatically.
// This interceptor also attaches Authorization header if a token is stored in memory.
api.interceptors.request.use((config) => {
  const token = Cookies.get("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      // Token expired or invalid - clear and redirect handled by hooks/pages
      if (typeof window !== "undefined") {
        Cookies.remove("token");
        window.dispatchEvent(new Event("auth:logout"));
      }
    }
    return Promise.reject(err);
  }
);

export default api;
