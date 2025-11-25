import React from "react";

/**
 * Small reusable risk card — shows score and category badge
 */
export default function RiskCard({ score, category, description }) {
  const style = {
    Low: "bg-green-50 text-green-800",
    Medium: "bg-yellow-50 text-yellow-800",
    High: "bg-rose-50 text-rose-800",
  }[category] || "bg-slate-50 text-slate-700";

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-slate-500">Your Risk Score</div>
          <div className="text-4xl font-bold text-indigo-600">{score ?? "--"}</div>
        </div>
        <div className={`px-4 py-2 rounded-full font-semibold ${style}`}>{category}</div>
      </div>

      <p className="mt-4 text-sm text-slate-600">{description}</p>
    </div>
  );
}
