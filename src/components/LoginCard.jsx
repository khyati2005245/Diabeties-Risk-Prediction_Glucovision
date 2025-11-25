import React, { useState, useEffect } from "react";

export default function LoginCard({ open, onClose, onUserSet }) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [area, setArea] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) {
      setName("");
      setAge("");
      setArea("");
      setError("");
    }
  }, [open]);

  if (!open) return null;

  function handleSubmit(e) {
    e.preventDefault();

    // VALIDATION — Name required
    if (!name.trim()) {
      setError("Please enter your full name.");
      triggerShake();
      return;
    }

    // VALIDATION — Age required & correct range
    if (!age || age < 10 || age > 90) {
      setError("Please enter a valid age between 10 and 90.");
      triggerShake();
      return;
    }

    // VALIDATION — Area required
    if (!area.trim()) {
      setError("Please enter your area or state.");
      triggerShake();
      return;
    }

    // VALIDATION — Area must be letters only & minimum 3 characters
    const areaRegex = /^[A-Za-z\s]{3,}$/;

    if (!areaRegex.test(area.trim())) {
      setError("Please enter a valid state name (only letters, min 3 characters).");
      triggerShake();
      return;
    }

    // Save user
    const user = {
      name: name.trim(),
      age,
      area: area.trim()
    };

    localStorage.setItem("glucov_user", JSON.stringify(user));
    if (onUserSet) onUserSet(user);

    onClose();
  }

  function triggerShake() {
    const card = document.querySelector(".login-card");
    if (card) {
      card.classList.add("shake");
      setTimeout(() => card.classList.remove("shake"), 500);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      
      <div className="login-card bg-white rounded-3xl shadow-2xl w-[92%] max-w-md p-7 border border-white/70 relative">

        {/* Title */}
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-700 via-purple-700 to-pink-600 bg-clip-text text-transparent">
            Quick Login
          </h3>
          <button 
            onClick={onClose} 
            className="text-slate-400 hover:text-slate-700 text-xl"
          >
            ✕
          </button>
        </div>

        <p className="text-sm text-slate-500 mb-4">
          Enter your details for personalized suggestions.
        </p>

        {/* Error Message */}
        {error && (
          <p className="text-red-500 text-sm font-medium mb-2">{error}</p>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 mt-2">

          {/* Name */}
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-purple-300 outline-none text-slate-700"
            placeholder="Full Name"
          />

          <div className="flex gap-3">

            {/* Age */}
            <input
              value={age}
              onChange={(e) => setAge(Number(e.target.value))}
              type="number"
              min="10"
              max="90"
              className="flex-1 px-4 py-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-purple-300 outline-none text-slate-700"
              placeholder="Age"
            />

            {/* Area */}
            <input
              value={area}
              onChange={(e) => setArea(e.target.value)}
              className="flex-1 px-4 py-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-purple-300 outline-none text-slate-700"
              placeholder="Area / State"
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-xl border border-slate-300 hover:bg-slate-100 transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-6 py-2 rounded-xl text-white font-semibold
              bg-gradient-to-r from-blue-700 via-purple-700 to-pink-600
              hover:scale-110 active:scale-95 transition-all shadow-lg"
            >
              Save
            </button>
          </div>
        </form>
      </div>

      {/* Shake Animation */}
      <style>
        {`
          .shake {
            animation: shakeAnim 0.4s ease;
          }

          @keyframes shakeAnim {
            0% { transform: translateX(0); }
            25% { transform: translateX(-6px); }
            50% { transform: translateX(6px); }
            75% { transform: translateX(-6px); }
            100% { transform: translateX(0); }
          }
        `}
      </style>
    </div>
  );
}


