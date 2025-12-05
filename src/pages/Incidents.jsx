import React from "react";

const sample = [
  { id: 1, title: "Failed login spike", ip: "203.0.113.45", sev: "High", status: "Open" },
  { id: 2, title: "Port scan detected", ip: "198.51.100.12", sev: "Medium", status: "In Progress" },
  { id: 3, title: "SQLi attempt", ip: "192.0.2.55", sev: "High", status: "Resolved" },
];

function Column({ title, children }) {
  return (
    <div className="bg-slate-50 p-4 rounded-md">
      <h3 className="text-sm font-medium text-slate-700 mb-3">{title}</h3>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

export default function Incidents() {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-slate-800 mb-4">Incidents</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Column title="Open">
          {sample.filter(s => s.status === "Open").map(i => (
            <div key={i.id} className="bg-white border border-slate-200 rounded-md p-3">
              <div className="text-sm font-medium text-slate-800">{i.title}</div>
              <div className="text-xs text-slate-500">{i.ip}</div>
              <div className="mt-2 text-xs">
                <span className="px-2 py-0.5 bg-red-100 text-red-700 rounded">High</span>
              </div>
            </div>
          ))}
        </Column>

        <Column title="In Progress">
          {sample.filter(s => s.status === "In Progress").map(i => (
            <div key={i.id} className="bg-white border border-slate-200 rounded-md p-3">
              <div className="text-sm font-medium text-slate-800">{i.title}</div>
              <div className="text-xs text-slate-500">{i.ip}</div>
            </div>
          ))}
        </Column>

        <Column title="Resolved">
          {sample.filter(s => s.status === "Resolved").map(i => (
            <div key={i.id} className="bg-white border border-slate-200 rounded-md p-3">
              <div className="text-sm font-medium text-slate-800">{i.title}</div>
              <div className="text-xs text-slate-500">{i.ip}</div>
            </div>
          ))}
        </Column>
      </div>
    </div>
  );
}
