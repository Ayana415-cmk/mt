import React from "react";
import { useNavigate } from "react-router-dom";

function ScoreBadge({ score = 0 }) {
  const tone = score >= 70 ? "from-emerald-500 to-teal-400" : score >= 50 ? "from-amber-500 to-orange-400" : "from-rose-500 to-pink-500";
  return (
    <span className={`rounded-2xl bg-gradient-to-r ${tone} px-3 py-1.5 text-sm font-black text-white shadow-lg`}>
      {Number(score || 0).toFixed(1)}%
    </span>
  );
}

export default function CandidateCard({ result, rank, jobId, onDelete }) {
  const navigate = useNavigate();
  const candidateName = result.candidate_name || `Candidate #${result.candidate_id}`;

  const handleDelete = (e) => {
    e.stopPropagation();
    if (window.confirm(`Remove ${candidateName} from results? This cannot be undone.`)) {
      onDelete?.(result.candidate_id);
    }
  };

  const medal = rank === 1 ? "🥇" : rank === 2 ? "🥈" : rank === 3 ? "🥉" : `#${rank}`;

  return (
    <div
      onClick={() => navigate(`/candidates/${result.candidate_id}${jobId ? `?job_id=${jobId}` : ""}`)}
      className="card group cursor-pointer overflow-hidden border-white/80 bg-white/90 p-0"
    >
      <div className="flex flex-col gap-5 p-5 md:flex-row md:items-start">
        <div className="flex items-center gap-4 md:w-72">
          <div className="grid h-14 w-14 shrink-0 place-items-center rounded-3xl bg-slate-950 text-sm font-black text-white shadow-xl shadow-slate-300">
            {medal}
          </div>
          <div className="min-w-0">
            <h3 className="truncate text-lg font-black text-slate-950 transition group-hover:text-indigo-700">{candidateName}</h3>
            <p className="truncate text-xs font-semibold text-slate-400">{result.resume_filename}</p>
            {result.candidate_experience_years > 0 && (
              <p className="mt-1 text-xs font-bold text-indigo-600">{result.candidate_experience_years} years experience</p>
            )}
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ["Skills", result.skill_score, "bg-indigo-500"],
              ["Experience", result.experience_score, "bg-violet-500"],
              ["Projects", result.project_score, "bg-cyan-500"],
              ["Education", result.education_score, "bg-amber-500"],
            ].map(([label, val, color]) => (
              <div key={label} className="rounded-2xl bg-slate-50 p-3 ring-1 ring-slate-100">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-black uppercase tracking-wider text-slate-400">{label}</span>
                  <span className="text-xs font-black text-slate-700">{Number(val || 0).toFixed(0)}</span>
                </div>
                <div className="score-bar h-2">
                  <div className={`score-fill h-2 ${color}`} style={{ width: `${val || 0}%` }} />
                </div>
              </div>
            ))}
          </div>

          {result.candidate_skills?.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {result.candidate_skills.slice(0, 7).map((s) => (
                <span key={s} className="badge bg-indigo-50 text-indigo-700">{s}</span>
              ))}
              {result.candidate_skills.length > 7 && <span className="badge bg-slate-100 text-slate-500">+{result.candidate_skills.length - 7}</span>}
            </div>
          )}
        </div>

        <div className="flex shrink-0 items-start justify-between gap-3 md:flex-col md:items-end">
          <ScoreBadge score={result.total_score} />
          {onDelete && (
            <button onClick={handleDelete} className="rounded-2xl border border-rose-100 bg-rose-50 px-3 py-2 text-xs font-black text-rose-600 opacity-100 transition hover:bg-rose-100 md:opacity-0 md:group-hover:opacity-100">
              Remove
            </button>
          )}
        </div>
      </div>

      {result.justification && (
        <div className="border-t border-slate-100 bg-gradient-to-r from-slate-50 to-indigo-50/60 px-5 py-4">
          <p className="line-clamp-2 text-sm font-medium italic leading-relaxed text-slate-600">“{result.justification}”</p>
        </div>
      )}
    </div>
  );
}
