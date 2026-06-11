import React from "react";

const ITEMS = [
  { key: "skill_score", label: "Skills", weight: "40%", color: "bg-indigo-500" },
  { key: "experience_score", label: "Experience", weight: "30%", color: "bg-violet-500" },
  { key: "project_score", label: "Projects", weight: "20%", color: "bg-cyan-500" },
  { key: "education_score", label: "Education", weight: "10%", color: "bg-amber-500" },
];

export default function ScoreBreakdown({ result }) {
  if (!result) return null;

  return (
    <div className="card">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-black text-slate-950">Score Breakdown</h3>
          <p className="text-sm font-medium text-slate-500">Weighted AI ranking components</p>
        </div>
        <div className="rounded-3xl bg-gradient-to-r from-indigo-600 to-sky-500 px-5 py-3 text-2xl font-black text-white shadow-xl shadow-indigo-200">
          {Number(result.total_score || 0).toFixed(1)}%
        </div>
      </div>

      <div className="space-y-4">
        {ITEMS.map(({ key, label, weight, color }) => {
          const value = Number(result[key] || 0);
          return (
            <div key={key} className="rounded-3xl bg-slate-50 p-4 ring-1 ring-slate-100">
              <div className="mb-2 flex items-center justify-between">
                <div>
                  <p className="text-sm font-black text-slate-800">{label}</p>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Weight {weight}</p>
                </div>
                <p className="text-sm font-black text-slate-900">{value.toFixed(1)}%</p>
              </div>
              <div className="score-bar h-3">
                <div className={`score-fill h-3 ${color}`} style={{ width: `${value}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
