// src/pages/Auth.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

/**
 * Auth.jsx
 * - Combined Sign In / Sign Up with animation
 * - Stores role and auth token in localStorage after successful auth
 * - Navigates to /dashboard after sign-in / sign-up
 *
 * NOTES:
 * - Replace the mocked token/user creation with real AuthService calls.
 * - If your ProtectedRoute checks a different storage key (e.g. "token"), store that instead.
 * - If your dashboard route is /admin-dashboard or /analyst-dashboard, change navigate(...) accordingly.
 */

export default function Auth() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("signin"); // 'signin' | 'signup'
  const [animating, setAnimating] = useState(false);

  // Sign-in form states
  const [siUser, setSiUser] = useState("");
  const [siPass, setSiPass] = useState("");
  const [siRole, setSiRole] = useState("admin");

  // Sign-up form states
  const [suUser, setSuUser] = useState("");
  const [suPass, setSuPass] = useState("");
  const [suConfirm, setSuConfirm] = useState("");
  const [suRole, setSuRole] = useState("analyst");

  const switchMode = (next) => {
    if (animating || mode === next) return;
    setAnimating(true);
    // keep in sync with CSS transition (420ms)
    window.setTimeout(() => {
      setMode(next);
      setAnimating(false);
    }, 420);
  };

  // ---------------------------
  // Helper: save auth to storage
  // ---------------------------
  const saveAuth = ({ role, token }) => {
    try {
      localStorage.setItem("role", role);
      localStorage.setItem("auth_token", token); // ProtectedRoute should check the same key
    } catch (err) {
      console.warn("Failed to save auth to localStorage", err);
    }
  };

  // ---------------------------
  // Sign In handler
  // ---------------------------
  const handleSignIn = async (e) => {
    e.preventDefault();

    if (!siUser || !siPass) {
      alert("Enter username & password");
      return;
    }

    try {
      // ----- TODO: replace with real AuthService.login(...) call -----
      // const user = await AuthService.login({ username: siUser, password: siPass, role: siRole });
      // Example returned object: { username, role, token }
      // For now, mock success:
      const mockToken = "mock-token-" + Math.random().toString(36).slice(2, 10);
      const user = { username: siUser, role: siRole, token: mockToken };
      // ----------------------------------------------------------------

      // Save role & token so Dashboard / ProtectedRoute can read them
      saveAuth({ role: user.role, token: user.token });

      // Clear inputs
      setSiUser("");
      setSiPass("");

      // Navigate to your dashboard route (change if your route differs)
      navigate("/dashboard");
    } catch (err) {
      console.error("Sign in failed", err);
      alert(err?.message || "Sign in failed");
    }
  };

  // ---------------------------
  // Sign Up handler
  // ---------------------------
  const handleSignUp = async (e) => {
    e.preventDefault();

    if (!suUser || !suPass || !suConfirm) {
      alert("Fill all fields");
      return;
    }
    if (suPass !== suConfirm) {
      alert("Passwords don't match");
      return;
    }

    try {
      // ----- TODO: replace with real AuthService.signup(...) call -----
      // const created = await AuthService.signup({ username: suUser, password: suPass, role: suRole });
      // Example returned object: { username, role, token }
      // For now, mock success:
      const mockToken = "mock-token-" + Math.random().toString(36).slice(2, 10);
      const created = { username: suUser, role: suRole, token: mockToken };
      // ----------------------------------------------------------------

      // Save role & token
      saveAuth({ role: created.role, token: created.token });

      // Reset sign-up fields
      setSuUser("");
      setSuPass("");
      setSuConfirm("");

      // Navigate to dashboard after signup
      navigate("/dashboard");
    } catch (err) {
      console.error("Signup failed", err);
      alert(err?.message || "Signup failed");
    }
  };

  return (
    <div className="auth-bg">
      <div className={`auth-card ${mode === "signup" ? "to-signup" : "to-signin"}`}>
        <header className="auth-header">
          <div className="auth-star">★</div>
          <div style={{ pointerEvents: "none" }}>
            <div className="auth-title">SECURITY OPERATIONS CENTER</div>
            <div className="auth-sub">(SOC SYSTEM)</div>
          </div>
        </header>

        <div className="panels">
          {/* Sign In */}
          <section className={`panel panel-signin ${mode === "signin" ? "active" : ""}`} aria-hidden={mode !== "signin"}>
            <h1 className="panel-title">SIGN IN</h1>
            <form className="panel-form" onSubmit={handleSignIn}>
              <label className="label">Username</label>
              <input className="input" value={siUser} onChange={(e)=>setSiUser(e.target.value)} placeholder="Username" autoComplete="username" />

              <label className="label">Password</label>
              <input className="input" type="password" value={siPass} onChange={(e)=>setSiPass(e.target.value)} placeholder="Password" autoComplete="current-password" />

              <div className="role-row">
                <span className="label">Login Role</span>
                <label className="radio"><input type="radio" name="siRole" value="admin" checked={siRole==="admin"} onChange={()=>setSiRole("admin")} /> Admin</label>
                <label className="radio"><input type="radio" name="siRole" value="analyst" checked={siRole==="analyst"} onChange={()=>setSiRole("analyst")} /> Analyst</label>
              </div>

              <button className="primary-btn" type="submit">SIGN IN</button>
            </form>

            <div className="panel-switch">
              New here? <button className="link-btn" onClick={() => switchMode("signup")}>Create account</button>
            </div>
          </section>

          {/* Sign Up */}
          <section className={`panel panel-signup ${mode === "signup" ? "active" : ""}`} aria-hidden={mode !== "signup"}>
            <h1 className="panel-title">SIGN UP</h1>
            <form className="panel-form" onSubmit={handleSignUp}>
              <label className="label">Username</label>
              <input className="input" value={suUser} onChange={(e)=>setSuUser(e.target.value)} placeholder="Username" autoComplete="username" />

              <label className="label">Password</label>
              <input className="input" type="password" value={suPass} onChange={(e)=>setSuPass(e.target.value)} placeholder="Password" autoComplete="new-password" />

              <label className="label">Confirm Password</label>
              <input className="input" type="password" value={suConfirm} onChange={(e)=>setSuConfirm(e.target.value)} placeholder="Confirm Password" autoComplete="new-password" />

              <div className="role-row">
                <span className="label">Role</span>
                <label className="radio"><input type="radio" name="suRole" value="admin" checked={suRole==="admin"} onChange={()=>setSuRole("admin")} /> Admin</label>
                <label className="radio"><input type="radio" name="suRole" value="analyst" checked={suRole==="analyst"} onChange={()=>setSuRole("analyst")} /> Analyst</label>
              </div>

              <button className="primary-btn" type="submit">SIGN UP</button>
            </form>

            <div className="panel-switch">
              Already have an account? <button className="link-btn" onClick={() => switchMode("signin")}>Sign in</button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
