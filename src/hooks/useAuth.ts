"use client";

import { useState, useCallback, useEffect } from "react";
import Cookies from "js-cookie";
import api from "@/services/api";
import type { AuthUser, User } from "@/types";

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Read token from cookie (HttpOnly cookie is sent automatically by browser;
  // we mirror a lightweight copy in a readable cookie for client-side checks if needed)
  const getToken = useCallback(() => Cookies.get("token"), []);

  const fetchMe = useCallback(async () => {
    try {
      const res = await api.get("/api/auth/me");
      setUser(res.data.user);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMe();
  }, [fetchMe]);

  // Listen to logout events from other tabs
  useEffect(() => {
    const onLogout = () => {
      setUser(null);
      setLoading(false);
    };
    window.addEventListener("auth:logout", onLogout);
    return () => window.removeEventListener("auth:logout", onLogout);
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const res = await api.post("/api/auth/login", { email, password });
    const token = res.headers["set-cookie"]?.find((c: string) => c.startsWith("token="));
    if (token) {
      const value = token.split(";")[0].split("=")[1];
      Cookies.set("token", value, { expires: 7 });
    }
    setUser(res.data.user);
    return res.data;
  }, []);

  const register = useCallback(async (data: { name: string; email: string; password: string; role?: string }) => {
    const res = await api.post("/api/auth/register", data);
    return res.data;
  }, []);

  const googleLogin = useCallback(async (credential: string, email: string, name: string) => {
    const res = await api.post("/api/auth/google", { credential, email, name });
    const token = res.headers["set-cookie"]?.find((c: string) => c.startsWith("token="));
    if (token) {
      const value = token.split(";")[0].split("=")[1];
      Cookies.set("token", value, { expires: 7 });
    }
    setUser(res.data.user);
    return res.data;
  }, []);

  const logout = useCallback(async () => {
    try {
      await api.post("/api/auth/logout");
    } catch {
      // ignore
    }
    Cookies.remove("token");
    setUser(null);
    window.dispatchEvent(new Event("auth:logout"));
  }, []);

  return {
    user,
    loading,
    isAuthenticated: !!user,
    isAdmin: user?.role === "ADMIN",
    isInstructor: user?.role === "INSTRUCTOR",
    isStudent: user?.role === "STUDENT",
    login,
    register,
    googleLogin,
    logout,
    refetch: fetchMe,
  };
}
