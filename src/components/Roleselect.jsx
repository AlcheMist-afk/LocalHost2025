// src/components/RoleSelect.jsx
import React from "react";

export default function RoleSelect({ value, onChange }) {
  return (
    <div className="flex items-center gap-6 pt-1">
      <div className="text-sm text-slate-300">Login Role</div>

      <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
        <input
          type="radio"
          name="role"
          value="admin"
          checked={value === "admin"}
          onChange={() => onChange("admin")}
          className="h-4 w-4 accent-blue-400"
        />
        <span className="text-slate-100">Admin</span>
      </label>

      <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
        <input
          type="radio"
          name="role"
          value="analyst"
          checked={value === "analyst"}
          onChange={() => onChange("analyst")}
          className="h-4 w-4 accent-blue-400"
        />
        <span className="text-slate-100">Analyst</span>
      </label>
    </div>
  );
}
