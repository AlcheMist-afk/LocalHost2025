// src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

/**
 * Dashboard.jsx
 * - Dark SOC dashboard UI
 * - Admins see Edit/Delete controls; Analysts are read-only
 * - Sidebar includes Dashboard and GeoMap (GeoMap navigates to /geomap)
 *
 * Paste into: src/pages/Dashboard.jsx
 */

export default function Dashboard() {
  const navigate = useNavigate();

  // role from storage (set at login/signup)
  const [role, setRole] = useState(() => {
    try { return localStorage.getItem("role") || "analyst"; }
    catch { return "analyst"; }
  });
  const isAdmin = role === "admin";

  // Mock logs (replace with real fetch)
  const [logs, setLogs] = useState([
    { id: 1, ts: "2025-12-05 16:37", type: "SQLi", source: "236.177.212.19", target: "192.168.1.114", severity: "High", status: "New" },
    { id: 2, ts: "2025-12-05 16:35", type: "XSS", source: "198.51.100.25", target: "web-app-2", severity: "Medium", status: "Open" },
    { id: 3, ts: "2025-12-05 16:30", type: "Failed Login", source: "203.0.113.5", target: "auth-server", severity: "Low", status: "Resolved" },
  ]);
  const [selectedId, setSelectedId] = useState(null);
  const selected = logs.find((l) => l.id === selectedId) || null;
  const [note, setNote] = useState("");

  useEffect(() => {
    // keep local role in sync if changed elsewhere
    const handler = () => setRole(localStorage.getItem("role") || "analyst");
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, []);

  // Action handlers
  const handleSelect = (id) => {
    setSelectedId(id);
    setNote("");
  };

  const handleEdit = (id, updates) => {
    if (!isAdmin) {
      // defense-in-depth
      console.warn("Edit blocked for non-admin");
      return;
    }
    setLogs((prev) => prev.map((l) => (l.id === id ? { ...l, ...updates } : l)));
  };

  const handleDelete = (id) => {
    if (!isAdmin) {
      console.warn("Delete blocked for non-admin");
      return;
    }
    if (!confirm("Delete this log?")) return;
    setLogs((prev) => prev.filter((l) => l.id !== id));
    if (selectedId === id) setSelectedId(null);
  };

  const handleSaveNote = () => {
    if (!selected) return;
    if (!isAdmin) {
      alert("Read-only: analysts cannot edit logs. You can request changes.");
      return;
    }
    handleEdit(selected.id, { note });
    setNote("");
    alert("Note saved (mock).");
  };

  const handleLogout = () => {
    localStorage.removeItem("role");
    localStorage.removeItem("auth_token");
    navigate("/");
  };

  // Generate simple timeline points from logs (for the chart)
  const timelineValues = [1, 3, 2, 5]; // mock points - replace with data mapping as needed
  const timelineLabels = ["11:44 PM", "11:46 PM", "11:47 PM", "11:48 PM"];

  return (
    <div style={styles.page}>
      <aside style={styles.sidebar}>
        <div style={styles.avatarBox}>
          <div style={styles.avatar}>RR</div>
          <div>
            <div style={styles.avatarName}>SOC</div>
            <div style={styles.avatarSub}>Analyst</div>
          </div>
        </div>

        <nav style={styles.nav}>
          <button
            style={{ ...styles.navItem, ...styles.activeNavItem }}
            onClick={() => navigate("/dashboard")}
          >
            <span style={{ marginRight: 8 }}>📊</span> Dashboard
          </button>

          <button
            style={styles.navItem}
            onClick={() => navigate("/geomap")}
          >
            <span style={{ marginRight: 8 }}>📍</span> GeoMap
          </button>
        </nav>

        <div style={styles.footerText}>v2.0.0 • Red Ranger Edition</div>
      </aside>

      <main style={styles.main}>
        <header style={styles.header}>
          <div>
            <div style={styles.title}>Mini SOC — Dashboard</div>
            <div style={styles.subtitle}>Real-time incidents & logs</div>
          </div>

          <div style={styles.headerRight}>
            <div style={styles.roleBadge}>{isAdmin ? "ADMIN" : "ANALYST"}</div>
            <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
          </div>
        </header>

        <section style={styles.grid}>
          {/* Top cards */}
          <div style={styles.cardsRow}>
            <Card title="Total Threats" value="7" subtitle="All detected threats" />
            <Card title="Critical Alerts" value="1" subtitle="Immediate attention required" accent="#ff8a4a" />
            <Card title="Open Incidents" value="4" subtitle="Under investigation" />
            <Card title="Threats/Hour" value="0" subtitle="Average rate" smallBar />
          </div>

          {/* Charts row */}
          <div style={styles.row}>
            <div style={styles.largeCard}>
              <div style={styles.cardHeader}>
                <div style={{ fontWeight: 700 }}>Threat Timeline</div>
              </div>
              <div style={{ padding: 12 }}>
                <LineChart values={timelineValues} labels={timelineLabels} />
              </div>
            </div>

            <div style={styles.sideCol}>
              <div style={styles.smallCard}>
                <div style={styles.cardHeader}><strong>By Severity</strong></div>
                <DonutChart data={[40, 30, 20, 10]} labels={["Critical","High","Medium","Low"]} colors={["#ff8a4a","#2f7dff","#2bb6ff","#6b7aa6"]} />
              </div>

              <div style={{ height: 20 }} />

              <div style={styles.smallCard}>
                <div style={styles.cardHeader}><strong>By Type</strong></div>
                <DonutChart data={[25,25,30,20]} labels={["SQLi","BRUTE_FORCE","XSS","PORT_SCAN"]} colors={["#3949ab","#2bb6ff","#ff6b6b","#7b5cff"]} />
              </div>
            </div>
          </div>

          {/* Lower row: Live feed and details */}
          <div style={styles.row}>
            <div style={styles.leftCol}>
              <div style={styles.feedCard}>
                <div style={styles.cardHeader}><strong>Live Threat Feed</strong><span style={styles.muted}>7 events</span></div>
                <div style={{ padding: 12 }}>
                  {logs.map((l) => (
                    <div key={l.id} style={styles.logRow}>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700, color: "#ff8a4a" }}>{l.type}</div>
                        <div style={styles.smallMuted}>{l.source} → {l.target}</div>
                      </div>
                      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                        <button style={styles.linkBtn} onClick={() => handleSelect(l.id)}>View</button>
                        {isAdmin ? (
                          <>
                            <button style={styles.actionBtn} onClick={() => handleEdit(l.id, { severity: "High" })}>Edit</button>
                            <button style={styles.deleteBtn} onClick={() => handleDelete(l.id)}>Delete</button>
                          </>
                        ) : (
                          <div style={styles.readOnly}>Read only</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <aside style={styles.detailCol}>
              <div style={styles.detailCard}>
                <div style={styles.cardHeader}><strong>Incident / Log Details</strong><span style={styles.muted}>{selected ? "Selected" : "No selection"}</span></div>

                {!selected ? (
                  <div style={{ padding: 12, color: "#9aa6bd" }}>Select a log to see details.</div>
                ) : (
                  <div style={{ padding: 12 }}>
                    <div><strong>Timestamp:</strong> {selected.ts}</div>
                    <div><strong>Type:</strong> {selected.type}</div>
                    <div><strong>Source IP:</strong> {selected.source}</div>
                    <div><strong>Target:</strong> {selected.target}</div>
                    <div style={{ marginTop: 8 }}><strong>Severity:</strong> <span style={{ ...styles.sevBadge, ...(selected.severity === "High" ? { background: "#c2410c" } : {}) }}>{selected.severity}</span></div>
                    <div style={{ marginTop: 8 }}>
                      <strong>Note / Edit:</strong>
                      <textarea style={styles.textarea} value={note} onChange={(e) => setNote(e.target.value)} placeholder={isAdmin ? "Add or edit note (admins only)" : "Analysts cannot edit logs"} readOnly={!isAdmin} />
                      <div style={{ marginTop: 8 }}>
                        <button style={styles.primaryBtn} onClick={handleSaveNote} disabled={!isAdmin}>Save Note</button>
                        {!isAdmin && <div style={{ color: "#9aa6bd", marginTop: 8 }}>You are in read-only mode.</div>}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div style={{ height: 14 }} />

              <div style={styles.card}>
                <div style={styles.cardHeader}><strong>Quick Stats</strong><span style={styles.muted}>Overview</span></div>
                <div style={{ padding: 12 }}>
                  <div>Active logs: {logs.length}</div>
                  <div style={{ marginTop: 8 }}>Admins see edit controls; analysts are read-only.</div>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>
    </div>
  );
}

/* ---------- Helper subcomponents ---------- */

function Card({ title, value, subtitle, accent, smallBar }) {
  return (
    <div style={{ ...styles.topCard, borderColor: "rgba(255,255,255,0.03)" }}>
      <div style={{ fontSize: 14, color: accent || "#74b5ff" }}>{title}</div>
      <div style={{ fontSize: 28, fontWeight: 700, marginTop: 8 }}>{value}</div>
      <div style={{ marginTop: 10, color: "#9aa6bd" }}>{subtitle}</div>
      {smallBar && <div style={{ height: 36, alignSelf: "flex-end", marginTop: 8, width: "60%", background: "linear-gradient(90deg,#2f7dff,#1f66ff)" }} />}
    </div>
  );
}

/* Minimal SVG line chart */
function LineChart({ values = [], labels = [] }) {
  const w = 600, h = 180, pad = 20;
  const max = Math.max(...values, 1);
  const points = values.map((v, i) => {
    const x = pad + (i * (w - pad * 2)) / Math.max(1, values.length - 1);
    const y = h - pad - (v / max) * (h - pad * 2);
    return [x, y];
  });
  const d = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p[0]} ${p[1]}`).join(" ");
  const circle = points.length ? `M ${points[points.length-1][0]} ${points[points.length-1][1]} L ${points[points.length-1][0]-6} ${points[points.length-1][1]-10}` : "";
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" height={h} style={{ display: "block" }}>
      <rect x="0" y="0" width={w} height={h} rx="8" fill="transparent" />
      {/* grid */}
      {[0,1,2,3,4].map((i)=>(
        <line key={i} x1={pad} x2={w-pad} y1={pad + i*( (h-pad*2)/4 )} y2={pad + i*( (h-pad*2)/4 )} stroke="rgba(255,255,255,0.02)" />
      ))}
      {/* path */}
      <path d={d} fill="none" stroke="#2f7dff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {/* last dot */}
      {points.map((p,i)=>(
        <circle key={i} cx={p[0]} cy={p[1]} r={i===points.length-1?5:3} fill={i===points.length-1?"#2f7dff":"#74b5ff"} />
      ))}
      {/* x labels */}
      {labels.map((lab,i)=> {
        const x = pad + (i * (w - pad * 2)) / Math.max(1, labels.length - 1);
        return <text key={i} x={x} y={h - 6} fontSize="11" fill="#74b5ff" textAnchor="middle">{lab}</text>;
      })}
    </svg>
  );
}

/* Simple donut - purely visual */
function DonutChart({ data = [], labels = [], colors = [] }) {
  const total = data.reduce((s, v) => s + v, 0) || 1;
  let angle = -90;
  const slices = data.map((v,i) => {
    const a = (v / total) * 360;
    const start = angle;
    const end = angle + a;
    angle = end;
    const large = a > 180 ? 1 : 0;
    const r = 40;
    const cx = 64, cy = 64;
    const sx = cx + r * Math.cos((Math.PI * start) / 180);
    const sy = cy + r * Math.sin((Math.PI * start) / 180);
    const ex = cx + r * Math.cos((Math.PI * end) / 180);
    const ey = cy + r * Math.sin((Math.PI * end) / 180);
    const d = `M ${cx} ${cy} L ${sx} ${sy} A ${r} ${r} 0 ${large} 1 ${ex} ${ey} Z`;
    return { d, color: colors[i % colors.length], label: labels[i], value: v };
  });

  return (
    <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
      <svg width="140" height="140" viewBox="0 0 128 128">
        {slices.map((s, i) => <path key={i} d={s.d} fill={s.color} />)}
      </svg>
      <div>
        {labels.map((l, i) => (
          <div key={i} style={{ display: "flex", gap: 8, alignItems: "center", color: "#cfe3ff" }}>
            <span style={{ width: 12, height: 12, background: colors[i % colors.length], borderRadius: 4, display: "inline-block" }} /> {l}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Inline styles ---------- */

const styles = {
  page: { display: "flex", minHeight: "100vh", background: "linear-gradient(180deg,#041020,#021026)", color: "#e6eefb", fontFamily: "Inter, system-ui, Arial", padding: 20, boxSizing: "border-box" },
  sidebar: { width: 220, padding: 18, display: "flex", flexDirection: "column", gap: 18, borderRight: "1px solid rgba(255,255,255,0.02)" },
  avatarBox: { display: "flex", gap: 12, alignItems: "center" },
  avatar: { width: 44, height: 44, borderRadius: 22, background: "#0f2440", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: "#74b5ff" },
  avatarName: { fontWeight: 700 },
  avatarSub: { fontSize: 12, color: "#9aa6bd" },

  nav: { display: "flex", flexDirection: "column", gap: 8, marginTop: 12 },
  navItem: { textAlign: "left", padding: "10px 12px", borderRadius: 8, background: "transparent", color: "#9aa6bd", border: "none", cursor: "pointer", fontSize: 15 },
  activeNavItem: { background: "rgba(47,125,255,0.12)", color: "#74b5ff", fontWeight: 700 },

  footerText: { marginTop: "auto", color: "#65809c", fontSize: 13 },

  main: { flex: 1, paddingLeft: 24 },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 },
  title: { fontSize: 20, fontWeight: 700 },
  subtitle: { fontSize: 12, color: "#9aa6bd" },
  headerRight: { display: "flex", gap: 12, alignItems: "center" },
  roleBadge: { background: "#123b9a", padding: "6px 10px", borderRadius: 8, fontWeight: 700, color: "#dbeafe", fontSize: 13 },
  logoutBtn: { background: "transparent", border: "1px solid rgba(255,255,255,0.06)", color: "#cfe3ff", padding: "8px 12px", borderRadius: 8, cursor: "pointer" },

  grid: { display: "flex", flexDirection: "column", gap: 18 },

  cardsRow: { display: "flex", gap: 18, marginBottom: 6 },
  topCard: { flex: 1, padding: 16, borderRadius: 12, background: "rgba(12,20,32,0.6)", boxShadow: "0 12px 36px rgba(0,0,0,0.6)", minHeight: 96, display: "flex", flexDirection: "column", justifyContent: "center" },

  row: { display: "flex", gap: 18 },
  largeCard: { flex: 1, borderRadius: 12, background: "rgba(12,20,32,0.6)", boxShadow: "0 12px 36px rgba(0,0,0,0.6)" },
  sideCol: { width: 360, display: "flex", flexDirection: "column", gap: 12 },

  smallCard: { borderRadius: 12, padding: 12, background: "rgba(12,20,32,0.6)" },

  leftCol: { flex: 1 },
  feedCard: { borderRadius: 12, background: "rgba(12,20,32,0.6)" },
  logRow: { display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,0.02)" },

  linkBtn: { background: "none", border: "none", color: "#74b5ff", cursor: "pointer" },
  actionBtn: { padding: "6px 10px", borderRadius: 8, border: "none", cursor: "pointer", background: "#2f7dff", color: "white" },
  deleteBtn: { padding: "6px 10px", borderRadius: 8, border: "none", cursor: "pointer", background: "#b91c1c", color: "white" },
  readOnly: { color: "#9aa6bd", fontSize: 13 },

  detailCol: { width: 420 },
  detailCard: { borderRadius: 12, background: "rgba(12,20,32,0.6)" },

  cardHeader: { display: "flex", justifyContent: "space-between", padding: "12px 18px", borderBottom: "1px solid rgba(255,255,255,0.02)" },
  muted: { color: "#9aa6bd", fontSize: 13 },

  smallMuted: { color: "#9aa6bd", fontSize: 12, marginTop: 4 },
  textarea: { width: "100%", minHeight: 80, marginTop: 8, padding: 10, borderRadius: 8, border: "1px solid rgba(255,255,255,0.06)", background: "rgba(10,18,28,0.4)", color: "#e6eefb" },

  primaryBtn: { padding: "10px 12px", borderRadius: 8, border: "none", cursor: "pointer", background: "#2c7bff", color: "white" },
  sevBadge: { padding: "6px 10px", borderRadius: 8, color: "white", background: "#94a3b8" },

  card: { borderRadius: 12, background: "rgba(12,20,32,0.6)" },
};
