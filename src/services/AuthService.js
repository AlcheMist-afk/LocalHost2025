// src/services/AuthService.js
const STORAGE_KEY = "soc_auth";

export default {
  async login({ username, password, role }) {
    // TODO: replace with real API call (fetch/axios)
    // Example: return fetch("/api/login", { method: "POST", body: JSON.stringify(...) })
    await new Promise((r) => setTimeout(r, 700));
    if (!username || !password) throw new Error("Invalid credentials");

    const user = { username, role, token: "fake-jwt-token" };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    return user;
  },

  async signup({ username, password, role }) {
    await new Promise((r) => setTimeout(r, 900));
    // Basic client-side guard
    if (!username || !password) throw new Error("Missing fields");
    // In real app call backend then return created user
    return { username, role };
  },

  logout() {
    localStorage.removeItem(STORAGE_KEY);
  },

  getUser() {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  },

  isAuthenticated() {
    return !!this.getUser();
  },
};
