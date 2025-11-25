import React from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function Result() {
  const navigate = useNavigate();
  const r = JSON.parse(localStorage.getItem("glucov_lastResult"));

  if (!r) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <main className="max-w-3xl mx-auto p-6">
          <div className="bg-white rounded-xl shadow p-6 text-center">
            <h3 className="text-lg font-semibold">No result found</h3>
            <p className="text-sm text-slate-500 mt-2">
              Please complete the IDRS test to see results.
            </p>
            <div className="mt-4">
              <button
                onClick={() => navigate("/idrs")}
                className="px-4 py-2 rounded-md bg-gradient-to-r from-teal-500 to-indigo-600 text-white hover:scale-105 transition"
              >
                Take the test
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  const colorByCategory = {
    Low: {
      bg: "bg-green-50",
      text: "text-green-700",
      desc: "Low risk — maintain healthy habits and periodic monitoring.",
      recommendations: [
        "Keep a balanced diet and proper portion control.",
        "Engage in regular physical activity, at least 30 mins daily.",
        "Monitor your blood sugar occasionally.",
        "Stay hydrated and manage stress effectively.",
        "Maintain healthy sleep patterns."
      ]
    },
    Medium: {
      bg: "bg-yellow-50",
      text: "text-yellow-700",
      desc: "Medium risk — adopt lifestyle changes and follow-up.",
      recommendations: [
        "Increase daily physical activity to 30-45 mins.",
        "Reduce refined carbs and sugary foods.",
        "Track waist circumference and maintain a healthy weight.",
        "Schedule regular check-ups with your doctor.",
        "Consider dietary counseling or fitness coaching."
      ]
    },
    High: {
      bg: "bg-rose-50",
      text: "text-rose-700",
      desc: "High risk — consult a healthcare professional promptly.",
      recommendations: [
        "Consult your doctor immediately for proper evaluation.",
        "Follow a structured diet plan with low sugar intake.",
        "Adopt daily exercise routines (30-60 mins).",
        "Monitor blood glucose more frequently and log it.",
        "Consider professional support for lifestyle modifications."
      ]
    }
  };

  const meta = colorByCategory[r.category] || colorByCategory.Low;
  const showDoctor = r.category === "Medium" || r.category === "High";

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-gray-100">
      <Navbar />
      <main className="max-w-4xl mx-auto p-6 flex flex-col items-center">

        <div className="bg-white rounded-3xl shadow-2xl p-8 w-full flex flex-col items-center gap-6">

          {/* Header */}
          <h2 className="text-3xl font-bold text-center bg-gradient-to-r from-blue-700 via-purple-700 to-pink-600 bg-clip-text text-transparent">
            Your Diabetes Risk Insights
          </h2>
          <p className="text-center text-slate-500 text-md">
            Your personal diabetes risk insights — take proactive steps today.
          </p>

          {/* Score & Category */}
          <div
            className={`px-6 py-3 rounded-full font-semibold ${meta.bg} ${meta.text} text-lg mt-4`}
          >
            {r.category} Risk — Score: {r.score}
          </div>

          {/* Recommendations */}
          <div className="bg-gray-50 rounded-xl p-6 w-full mt-4">
            <h3 className="text-xl font-semibold mb-2">Quick Recommendations</h3>
            <p className="text-sm text-slate-700 mb-3">{meta.desc}</p>
            <ul className="list-disc list-inside space-y-1 text-slate-700">
              {meta.recommendations.map((rec, i) => (
                <li key={i}>{rec}</li>
              ))}
            </ul>
          </div>

          {/* Doctor Suggestion */}
          {showDoctor && (
            <div className="bg-rose-50 border-l-4 border-rose-500 p-4 w-full mt-4 rounded-md">
              <p className="text-sm text-rose-700 font-medium">
                ⚠️ It is recommended to consult a doctor for proper evaluation and follow-up.
              </p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 w-full mt-6">
            <button
              onClick={() => navigate("/suggestions")}
              className="flex-1 px-4 py-3 rounded-xl bg-gradient-to-r from-teal-500 to-indigo-600 text-white font-semibold hover:scale-105 transition"
            >
              Personalized Tips
            </button>
            <button
              onClick={() => navigate("/home")}
              className="flex-1 px-4 py-3 rounded-xl border border-indigo-500 text-indigo-600 font-semibold hover:bg-indigo-50 transition"
            >
              Back to Home
            </button>
          </div>

        </div>
      </main>
    </div>
  );
}

