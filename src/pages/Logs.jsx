import React, { useState } from "react";
import "../styles/login.css";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("admin");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!username || !password) {
      alert("Enter username and password");
      return;
    }

    if (role === "admin") navigate("/admin-dashboard");
    else navigate("/analyst-dashboard");
  };

  return (
    <div className="login-wrapper">
      <div className="login-box">

        <div className="soc-header">
          <div className="star-icon">★</div>
          <div>
            <p className="soc-title">SECURITY OPERATIONS CENTER</p>
            <p className="soc-sub">(SOC SYSTEM)</p>
          </div>
        </div>

        <h1 className="signin-title">SIGN IN</h1>

        <form onSubmit={handleSubmit}>
          <label>Username</label>
          <input
            type="text"
            placeholder="Username"
            onChange={(e) => setUsername(e.target.value)}
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <div className="role-row">
            <span>Login Role</span>

            <label className="radio-option">
              <input
                type="radio"
                name="role"
                value="admin"
                checked={role === "admin"}
                onChange={() => setRole("admin")}
              />
              Admin
            </label>

            <label className="radio-option">
              <input
                type="radio"
                name="role"
                value="analyst"
                checked={role === "analyst"}
                onChange={() => setRole("analyst")}
              />
              Analyst
            </label>
          </div>

          <button className="signin-btn">SIGN IN</button>
        </form>

        <p className="signup-link">
          New here? <a href="/signup">Sign up</a>
        </p>
      </div>
    </div>
  );
}
