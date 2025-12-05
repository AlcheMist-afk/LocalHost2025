import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function MainLayout({ children }) {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    signOut();
    navigate("/auth");
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded bg-brand flex items-center justify-center text-white font-semibold">S</div>
            <nav className="flex gap-4 text-slate-700">
              <Link to="/dashboard" className="hover:text-brand">Dashboard</Link>
              <Link to="/logs" className="hover:text-brand">Logs</Link>
              <Link to="/incidents" className="hover:text-brand">Incidents</Link>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-sm text-slate-700">
              {user?.email} <span className="text-slate-400">({user?.role})</span>
            </div>
            <button onClick={handleLogout} className="text-sm text-slate-600 hover:text-slate-800">Sign out</button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6">
        {children}
      </main>
    </div>
  );
}
