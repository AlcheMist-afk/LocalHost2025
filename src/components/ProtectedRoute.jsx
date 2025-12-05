// src/components/ProtectedRoute.jsx
import React, { useContext } from "react";
import { Navigate } from "react-router-dom";

// Try to import AuthContext if you have it; harmless if it's undefined
import { AuthContext } from "../AuthContext";

/**
 * ProtectedRoute:
 * - First checks AuthContext.user (if AuthContext exists)
 * - Then falls back to localStorage 'auth_token' (saved by Auth.jsx)
 * - If neither exists -> redirect to root ("/") which should show Auth page
 *
 * Paste into: src/components/ProtectedRoute.jsx
 */
export default function ProtectedRoute({ children }) {
  try {
    const ctx = typeof AuthContext !== "undefined" ? useContext(AuthContext) : null;
    const userFromCtx = ctx?.user;

    if (userFromCtx) {
      return children;
    }

    // Fallback: look for an auth token in localStorage
    // (Auth.jsx stores 'auth_token' and 'role')
    const token = (() => {
      try {
        return localStorage.getItem("auth_token");
      } catch (err) {
        return null;
      }
    })();

    if (token) {
      // Optionally you could hydrate AuthContext here if desired.
      return children;
    }

    // No auth found — redirect to auth page.
    // Use "/" because your combined Auth page is mounted at "/"
    return <Navigate to="/" replace />;
  } catch (err) {
    // On any unexpected error, be safe and redirect to auth
    return <Navigate to="/" replace />;
  }
}
