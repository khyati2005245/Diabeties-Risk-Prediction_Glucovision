import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import RiskCard from "../components/RiskCard";

export default function Home() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // Load user from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("glucov_user"));
    if (saved) setUser(saved);
  }, []);

  const lastResult = JSON.parse(localStorage.getItem("glucov_lastResult"));

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-gray-100">
      <Navbar />

      <main className="max-w-6xl mx-auto p-6">

        {/* Hero Section */}
        <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl p-8 border border-white/70">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-700 via-purple-700 to-pink-600 bg-clip-text text-transparent">
            Hello, {user?.name || "Friend"} 👋
          </h2>

          <p className="mt-3 text-slate-600 text-lg">
            Welcome to GlucoVision — your personal diabetes awareness companion.
          </p>

          <div className="mt-6 flex flex-wrap gap-4">
            <button
              onClick={() => navigate("/idrs-calculator")}
              className="px-7 py-3 rounded-xl text-white font-medium bg-gradient-to-r from-blue-700 via-purple-700 to-pink-600 shadow hover:scale-105 transition"
            >
              Diabetes Calculator
            </button>

            <button
              onClick={() => navigate("/suggestions")}
              className="px-7 py-3 rounded-xl border border-indigo-300 text-indigo-700 font-medium hover:bg-indigo-50 transition"
            >
              View Suggestions
            </button>
          </div>

          <div className="mt-8 text-md text-slate-700 grid sm:grid-cols-2 gap-3">
            <div>
              <strong className="text-slate-900">Location:</strong>{" "}
              {user?.area || "Not provided"}
            </div>
            <div>
              <strong className="text-slate-900">Age:</strong>{" "}
              {user?.age || "--"}
            </div>
          </div>
        </div>

        {/* Results Section */}
        <div className="mt-10">
          {lastResult ? (
            <RiskCard
              score={lastResult.score}
              category={lastResult.category}
              description="Your last calculated IDRS score."
            />
          ) : (
            <div className="bg-white rounded-3xl shadow p-8 border border-white/70 text-center">
              <div className="text-lg font-semibold text-slate-700">
                No results yet
              </div>
              <div className="text-sm text-slate-500 mt-2">
                Take the Diabetes Calculator to know your risk level.
              </div>
              <button
                onClick={() => navigate("/idrs-calculator")}
                className="mt-5 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-700 via-purple-700 to-pink-600 text-white shadow-md hover:scale-105 transition"
              >
                Start Test
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

