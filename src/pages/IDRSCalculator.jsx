import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function IDRSCalculator() {
  const navigate = useNavigate();

  // States
  const [age, setAge] = useState(35);
  const [waist, setWaist] = useState(80);
  const [waistUnit, setWaistUnit] = useState("cm");
  const [exerciseType, setExerciseType] = useState("walking");
  const [activityLevel, setActivityLevel] = useState("low");
  const [familyHistoryYes, setFamilyHistoryYes] = useState(false);
  const [familyMember, setFamilyMember] = useState("");

  // Load user info
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("glucov_user"));
    if (user?.age) setAge(Number(user.age));
  }, []);

  const displayWaist = waistUnit === "cm" ? waist : (waist / 2.54).toFixed(1);

  function calculateIDRS() {
    let score = 0;
    const waistCm = waistUnit === "cm" ? waist : waist * 2.54;

    if (age < 35) score += 0;
    else if (age < 50) score += 20;
    else score += 30;

    if (waistCm < 80) score += 0;
    else if (waistCm < 90) score += 10;
    else score += 20;

    if (familyHistoryYes && familyMember) score += 10;

    if (activityLevel === "low") score += 30;
    else if (activityLevel === "moderate") score += 20;
    else if (activityLevel === "high") score += 10;
    else score += 0; // very high

    const category = score < 30 ? "Low" : score < 60 ? "Medium" : "High";

    const recommendations = [];
    if (category === "High") {
      recommendations.push("Increase daily physical activity (30 min brisk walk).");
      recommendations.push("Reduce refined carbs and added sugars.");
      recommendations.push("Add high-fibre foods (vegetables, legumes).");
    } else if (category === "Medium") {
      recommendations.push("Maintain moderate activity (20-30 min daily).");
      recommendations.push("Monitor portion sizes and avoid sugary drinks.");
    } else {
      recommendations.push("Keep up healthy habits and regular checkups.");
    }

    return { score, category, recommendations };
  }

  function handleSubmit(e) {
    e.preventDefault();
    const result = calculateIDRS();
    localStorage.setItem("glucov_lastResult", JSON.stringify(result));
    navigate("/result");
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-gray-100">
      <Navbar />

      <main className="flex flex-col items-center justify-center w-full px-4 py-8">
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full">
          <h2 className="text-3xl font-bold text-center bg-gradient-to-r from-blue-700 via-purple-700 to-pink-600 bg-clip-text text-transparent">
            IDRS Calculator
          </h2>
          <p className="text-center text-slate-600 mt-2 mb-6">
            Fill the details below to calculate your diabetes risk.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Age */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Age
              </label>
              <input
                type="number"
                value={age}
                readOnly
                className="w-full px-4 py-3 border rounded-xl bg-gray-100 cursor-not-allowed text-center text-lg font-medium"
              />
            </div>

            {/* Waist circumference */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Waist circumference
              </label>
              <div className="flex gap-2 items-center">
                <input
                  type="range"
                  min={50}
                  max={150}
                  value={waist}
                  onChange={(e) => setWaist(Number(e.target.value))}
                  className="flex-1 h-2 accent-pink-500 rounded-lg hover:accent-pink-700 transition"
                />
                <select
                  value={waistUnit}
                  onChange={(e) => setWaistUnit(e.target.value)}
                  className="px-3 py-2 border rounded-lg bg-white hover:border-purple-500 transition"
                >
                  <option value="cm">cm</option>
                  <option value="in">in</option>
                </select>
              </div>
              <div className="text-xs text-slate-500 mt-1 text-center">
                {displayWaist} {waistUnit}
              </div>
            </div>

            {/* Physical Activity */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Physical activity
              </label>
              <div className="flex gap-2">
                <select
                  value={exerciseType}
                  onChange={(e) => setExerciseType(e.target.value)}
                  className="flex-1 px-4 py-3 border rounded-xl text-slate-700 hover:border-purple-500 transition"
                >
                  <option value="running">Running</option>
                  <option value="walking">Walking</option>
                  <option value="yoga">Yoga</option>
                  <option value="taichi">Tai Chi</option>
                  <option value="gym">Gym</option>
                  <option value="swimming">Swimming</option>
                  <option value="cycling">Cycling</option>
                  <option value="dancing">Dancing</option>
                </select>

                <select
                  value={activityLevel}
                  onChange={(e) => setActivityLevel(e.target.value)}
                  className="flex-1 px-4 py-3 border rounded-xl text-slate-700 hover:border-purple-500 transition"
                >
                  <option value="low">Low (20 mins/day)</option>
                  <option value="moderate">Moderate (30 mins/day)</option>
                  <option value="high">High (45 mins/day)</option>
                  <option value="very-high">Very High (60+ mins/day)</option>
                </select>
              </div>
            </div>

            {/* Family history */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Family history of diabetes
              </label>
              <div className="flex gap-6 mb-2">
                <label className="flex items-center gap-2 hover:text-purple-600 transition">
                  <input
                    type="radio"
                    checked={!familyHistoryYes}
                    onChange={() => setFamilyHistoryYes(false)}
                  />
                  No
                </label>
                <label className="flex items-center gap-2 hover:text-purple-600 transition">
                  <input
                    type="radio"
                    checked={familyHistoryYes}
                    onChange={() => setFamilyHistoryYes(true)}
                  />
                  Yes
                </label>
              </div>
              {familyHistoryYes && (
                <input
                  type="text"
                  placeholder="From whom? (mother, father, grandparents)"
                  value={familyMember}
                  onChange={(e) => setFamilyMember(e.target.value)}
                  className="w-full px-4 py-3 border rounded-xl text-slate-700 hover:border-purple-500 transition"
                />
              )}
            </div>

            {/* Submit */}
            <div className="flex justify-center">
              <button
                type="submit"
                className="w-full py-3 rounded-xl text-white font-semibold bg-gradient-to-r from-blue-700 via-purple-700 to-pink-600 shadow-lg hover:scale-105 hover:from-purple-700 hover:to-pink-500 transition-transform text-lg"
              >
                Calculate Risk
              </button>
            </div>

          </form>
        </div>
      </main>
    </div>
  );
}
