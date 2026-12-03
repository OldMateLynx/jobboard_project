"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

type User = { id: number; email: string };

type AuthContextType = {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  loading: boolean;
  isLoggedIn: () => boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/me`, { credentials: "include" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => setUser(data))
      .finally(() => setLoading(false));
  }, []);

  async function login(email: string, password: string) {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/session`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) throw new Error("Invalid email or password");
    const data = await res.json();
    setUser(data);
  }

  async function logout() {
    try {
      // Server revokes the JWT (denylists its jti) and expires the httpOnly cookie.
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/session`, {
        method: "DELETE",
        credentials: "include",
        cache: "no-store",
      });
    } finally {
      // Always drop client-side auth state, even if the request failed.
      setUser(null);
    }
  }

  function isLoggedIn(){
    if(user == null){
        return false;
    }
    return true;
  }


  return (
    <AuthContext.Provider value={{ user, login, logout, loading, isLoggedIn }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}