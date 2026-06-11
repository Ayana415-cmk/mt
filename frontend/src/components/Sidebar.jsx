import React from "react";
import { NavLink } from "react-router-dom";

const NAV_ITEMS = [
  { to: "/dashboard", icon: "⌁", label: "Command Center", hint: "Overview" },
  { to: "/upload", icon: "⇧", label: "Resume Intake", hint: "Upload" },
  { to: "/jobs", icon: "◆", label: "Open Roles", hint: "Jobs" },
  { to: "/rankings", icon: "★", label: "AI Rankings", hint: "Scores" },
];

export default function Sidebar({ open, onToggle, onClose }) {
  return (
    <>
      {open && <div className="fixed inset-0 z-30 bg-slate-950/40 backdrop-blur-sm lg:hidden" onClick={onClose} />}

      <aside className={`fixed inset-y-0 left-0 z-40 flex flex-col border-r border-white/10 bg-slate-950 text-white shadow-2xl shadow-slate-900/30 transition-all duration-300 ${open ? "w-72" : "w-0 overflow-hidden lg:w-24"}`}>
        <div className="relative overflow-hidden border-b border-white/10 p-5">
          <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-indigo-500/25 blur-2xl" />
          <div className="relative flex items-center gap-3">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-3xl bg-gradient-to-br from-indigo-500 to-cyan-400 text-base font-black shadow-lg shadow-indigo-500/30">ST</div>
            {open && (
              <div className="min-w-0">
                <p className="truncate text-base font-black tracking-tight">Smart Talent</p>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-200/80">Selection Engine</p>
              </div>
            )}
          </div>
        </div>

        <nav className="flex-1 space-y-2 px-3 py-5">
          {NAV_ITEMS.map(({ to, icon, label, hint }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-3xl px-3 py-3 transition-all duration-200 ${
                  isActive
                    ? "bg-white text-slate-950 shadow-xl shadow-indigo-950/20"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`
              }
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-white/10 text-lg font-black group-[.active]:bg-indigo-50">{icon}</span>
              {open && (
                <span className="min-w-0 leading-tight">
                  <span className="block truncate text-sm font-black">{label}</span>
                  <span className="block text-[11px] font-bold uppercase tracking-wider opacity-55">{hint}</span>
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-white/10 p-4">
          {open && (
            <div className="mb-4 rounded-3xl border border-white/10 bg-white/10 p-4">
              <p className="text-xs font-black uppercase tracking-wider text-cyan-200">AI Ready</p>
              <p className="mt-1 text-sm text-slate-300">Rank resumes, compare skills, and shortlist faster.</p>
            </div>
          )}
          <button onClick={onToggle} className="hidden w-full items-center justify-center gap-2 rounded-2xl bg-white/10 px-4 py-3 text-xs font-black uppercase tracking-wider text-slate-300 transition hover:bg-white/15 hover:text-white lg:flex">
            {open ? "Collapse" : "Expand"}
          </button>
        </div>
      </aside>
    </>
  );
}
