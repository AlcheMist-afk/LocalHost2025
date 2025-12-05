import React, { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem("mini-soc-user");
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (user) localStorage.setItem("mini-soc-user", JSON.stringify(user));
    else localStorage.removeItem("mini-soc-user");
  }, [user]);

  const signIn = async ({ email, password }) => {
    // Demo: accept any non-empty credentials
    if (!email || !password) throw new Error("Invalid credentials");
    // In real app, call API -> return token & user info
    const demoUser = { email, role: "Analyst" };
    setUser(demoUser);
    return demoUser;
  };

  const signUp = async ({ email, password, role }) => {
    if (!email || !password || !role) throw new Error("Missing fields");
    // demo: create and sign in
    const demoUser = { email, role };
    setUser(demoUser);
    return demoUser;
  };

  const signOut = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}
