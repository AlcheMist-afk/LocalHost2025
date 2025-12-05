// src/components/AuthPage.jsx
import React, { useState } from "react";
import RoleSelect from "./RoleSelect";

export default function AuthPage() {
  const [mode, setMode] = useState("signin"); // signin | signup
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Analyst");

  function handleSubmit(e) {
    e.preventDefault();
    const user = { email, role };
    localStorage.setItem("mini-soc-user", JSON.stringify(user));
    window.location.href = "/dashboard";
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-spotlight">
      <div className="w-full max-w-md">
        <div className="card-glass p-8 relative z-10">
          <div className="flex items-center justify-center mb-6">
            <div className="avatar-grad">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4z" fill="white"/>
                <path d="M4 20a8 8 0 0116 0" stroke="rgba(255,255,255,0.9)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>

          <h2 className="text-2xl font-semibold text-slate-800 text-center">Welcome back</h2>
          <p className="text-sm text-muted text-center mt-1 mb-6">Enter your credentials to access your account</p>

          <div className="flex items-center justify-center gap-2 mb-6">
            <button
              onClick={() => setMode("signin")}
              className={`px-4 py-2 rounded-md ${mode === "signin" ? "bg-[var(--primary)] text-white" : "bg-white text-slate-700 border border-slate-200"}`}
            >
              Sign In
            </button>
            <button
              onClick={() => setMode("signup")}
              className={`px-4 py-2 rounded-md ${mode === "signup" ? "bg-[var(--primary)] text-white" : "bg-white text-slate-700 border border-slate-200"}`}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-slate-700 mb-1">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full px-4 py-3 border border-slate-200 rounded-md bg-white focus:outline-none focus:ring-1 focus:ring-[var(--primary)]"
              />
            </div>

            <div>
              <label className="block text-sm text-slate-700 mb-1">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 border border-slate-200 rounded-md bg-white focus:outline-none focus:ring-1 focus:ring-[var(--primary)]"
              />
            </div>

            {/* Role dropdown only shown on sign up or if you want it on sign in as screenshot */}
            <div>
              <label className="block text-sm text-slate-700 mb-1">Sign in as</label>
              <RoleSelect value={role} onChange={setRole} />
            </div>

            <div className="pt-3">
              <button type="submit" className="w-full px-4 py-3 rounded-md bg-[var(--primary)] text-white font-medium">
                {mode === "signin" ? "Sign in" : "Create account"}
              </button>
            </div>
          </form>

          <div className="text-center text-sm text-muted mt-4">
            {mode === "signin" ? (
              <>Don't have an account? <button className="text-[var(--primary)] underline" onClick={() => setMode("signup")}>Sign up</button></>
            ) : (
              <>Already have an account? <button className="text-[var(--primary)] underline" onClick={() => setMode("signin")}>Sign in</button></>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
