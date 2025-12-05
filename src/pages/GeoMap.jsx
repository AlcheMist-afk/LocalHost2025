// src/pages/GeoMap.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

export default function GeoMap() {
  const nav = useNavigate();
  return (
    <div style={{ padding: 30, minHeight: "100vh", background: "linear-gradient(180deg,#041020,#021026)", color: "#e6eefb" }}>
      <button onClick={() => nav("/dashboard")} style={{ marginBottom: 20, padding: "8px 10px", borderRadius: 8, border: "none", background: "#2f7dff", color: "white" }}>Back to Dashboard</button>
      <h2>GeoMap (placeholder)</h2>
      <p style={{ color: "#9aa6bd" }}>This is where the geospatial attack map will be implemented. Replace this placeholder with a map component (Leaflet / Mapbox) when ready.</p>
    </div>
  );
}
