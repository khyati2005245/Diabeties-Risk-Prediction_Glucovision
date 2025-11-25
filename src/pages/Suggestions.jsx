import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

// Regional foods for all 29 Indian states
const regionalFoods = {
  AndhraPradesh: {
    breakfast: [
      { name: "Ragi Porridge", portion: "1 bowl" },
      { name: "Idli", portion: "2-3 pieces" },
      { name: "Upma", portion: "1 cup" },
      { name: "Dosa", portion: "1-2 pieces" },
    ],
    lunch: [
      { name: "Brown Rice", portion: "1 cup" },
      { name: "Sambar", portion: "1 bowl" },
      { name: "Gongura Curry", portion: "1 cup" },
      { name: "Tomato Pappu", portion: "1 bowl" },
    ],
    dinner: [
      { name: "Ragi Roti", portion: "2 pieces" },
      { name: "Vegetable Curry", portion: "1 cup" },
      { name: "Curd", portion: "1 bowl" },
      { name: "Soup", portion: "1 cup" },
    ],
  },
  Maharashtra: {
    breakfast: [
      { name: "Poha", portion: "1 plate" },
      { name: "Dhokla", portion: "2 pieces" },
      { name: "Upma", portion: "1 cup" },
      { name: "Methi Thepla", portion: "2 pieces" },
    ],
    lunch: [
      { name: "Chapati", portion: "2 pieces" },
      { name: "Vegetable Curry", portion: "1 cup" },
      { name: "Dal", portion: "1 bowl" },
      { name: "Rice", portion: "1 cup" },
    ],
    dinner: [
      { name: "Khichdi", portion: "1 bowl" },
      { name: "Vegetable Soup", portion: "1 bowl" },
      { name: "Curd", portion: "1 bowl" },
      { name: "Grilled Veggies", portion: "1 cup" },
    ],
  },
  Karnataka: {
    breakfast: [
      { name: "Rava Upma", portion: "1 cup" },
      { name: "Idli", portion: "2 pieces" },
      { name: "Akki Roti", portion: "2 pieces" },
      { name: "Kesari Bath", portion: "1 bowl" },
    ],
    lunch: [
      { name: "Rice", portion: "1 cup" },
      { name: "Sambar", portion: "1 bowl" },
      { name: "Rasam", portion: "1 bowl" },
      { name: "Vegetable Curry", portion: "1 cup" },
    ],
    dinner: [
      { name: "Ragi Roti", portion: "2 pieces" },
      { name: "Chutney", portion: "2 tsp" },
      { name: "Vegetable Curry", portion: "1 cup" },
      { name: "Curd", portion: "1 bowl" },
    ],
  },
  TamilNadu: {
    breakfast: [
      { name: "Idli", portion: "2 pieces" },
      { name: "Dosa", portion: "1 piece" },
      { name: "Upma", portion: "1 cup" },
      { name: "Vada", portion: "2 pieces" },
    ],
    lunch: [
      { name: "White Rice", portion: "1 cup" },
      { name: "Sambar", portion: "1 bowl" },
      { name: "Rasam", portion: "1 bowl" },
      { name: "Vegetable Poriyal", portion: "1 cup" },
    ],
    dinner: [
      { name: "Chapati", portion: "2 pieces" },
      { name: "Vegetable Curry", portion: "1 cup" },
      { name: "Curd", portion: "1 bowl" },
      { name: "Soup", portion: "1 cup" },
    ],
  },
  Kerala: {
    breakfast: [
      { name: "Puttu", portion: "1 cup" },
      { name: "Appam", portion: "2 pieces" },
      { name: "Idiyappam", portion: "1 plate" },
      { name: "Banana", portion: "1 piece" },
    ],
    lunch: [
      { name: "Red Rice", portion: "1 cup" },
      { name: "Sambar", portion: "1 bowl" },
      { name: "Thoran", portion: "1 cup" },
      { name: "Fish Curry", portion: "1/2 cup" },
    ],
    dinner: [
      { name: "Chapati", portion: "2 pieces" },
      { name: "Vegetable Curry", portion: "1 cup" },
      { name: "Curd", portion: "1 bowl" },
      { name: "Soup", portion: "1 cup" },
    ],
  },
  Gujarat: {
    breakfast: [
      { name: "Methi Thepla", portion: "2 pieces" },
      { name: "Dhokla", portion: "2 pieces" },
      { name: "Handvo", portion: "1 slice" },
      { name: "Poha", portion: "1 plate" },
    ],
    lunch: [
      { name: "Chapati", portion: "2 pieces" },
      { name: "Vegetable Curry", portion: "1 cup" },
      { name: "Dal", portion: "1 bowl" },
      { name: "Khichdi", portion: "1 bowl" },
    ],
    dinner: [
      { name: "Khichdi", portion: "1 bowl" },
      { name: "Vegetable Soup", portion: "1 bowl" },
      { name: "Curd", portion: "1 bowl" },
      { name: "Grilled Veggies", portion: "1 cup" },
    ],
  },
  Punjab: {
    breakfast: [
      { name: "Paratha", portion: "1 piece" },
      { name: "Curd", portion: "1 bowl" },
      { name: "Paneer Bhurji", portion: "1/2 cup" },
      { name: "Lassi", portion: "1 glass" },
    ],
    lunch: [
      { name: "Chapati", portion: "2 pieces" },
      { name: "Dal Makhani", portion: "1 bowl" },
      { name: "Vegetable Curry", portion: "1 cup" },
      { name: "Rice", portion: "1 cup" },
    ],
    dinner: [
      { name: "Roti", portion: "2 pieces" },
      { name: "Paneer Curry", portion: "1 cup" },
      { name: "Curd", portion: "1 bowl" },
      { name: "Soup", portion: "1 cup" },
    ],
  },
  Haryana: {
    breakfast: [
      { name: "Paratha", portion: "1 piece" },
      { name: "Milk", portion: "1 glass" },
      { name: "Boiled Eggs", portion: "2 pieces" },
    ],
    lunch: [
      { name: "Chapati", portion: "2 pieces" },
      { name: "Dal", portion: "1 bowl" },
      { name: "Mixed Veg Curry", portion: "1 cup" },
      { name: "Rice", portion: "1 cup" },
    ],
    dinner: [
      { name: "Roti", portion: "2 pieces" },
      { name: "Paneer Curry", portion: "1 cup" },
      { name: "Curd", portion: "1 bowl" },
      { name: "Salad", portion: "1 bowl" },
    ],
  },
  Rajasthan: {
    breakfast: [
      { name: "Bajra Roti", portion: "2 pieces" },
      { name: "Dal Baati", portion: "1 plate" },
      { name: "Curd", portion: "1 bowl" },
    ],
    lunch: [
      { name: "Chapati", portion: "2 pieces" },
      { name: "Dal", portion: "1 bowl" },
      { name: "Vegetable Curry", portion: "1 cup" },
      { name: "Rice", portion: "1 cup" },
    ],
    dinner: [
      { name: "Roti", portion: "2 pieces" },
      { name: "Vegetable Curry", portion: "1 cup" },
      { name: "Curd", portion: "1 bowl" },
    ],
  },
  Bihar: {
    breakfast: [
      { name: "Litti Chokha", portion: "2 pieces" },
      { name: "Poha", portion: "1 plate" },
      { name: "Milk", portion: "1 glass" },
    ],
    lunch: [
      { name: "Rice", portion: "1 cup" },
      { name: "Dal", portion: "1 bowl" },
      { name: "Vegetable Curry", portion: "1 cup" },
    ],
    dinner: [
      { name: "Chapati", portion: "2 pieces" },
      { name: "Dal", portion: "1 bowl" },
      { name: "Vegetables", portion: "1 cup" },
    ],
  },
  Jharkhand: {
    breakfast: [
      { name: "Chana Sattu Drink", portion: "1 glass" },
      { name: "Poha", portion: "1 plate" },
      { name: "Boiled Eggs", portion: "2 pieces" },
    ],
    lunch: [
      { name: "Rice", portion: "1 cup" },
      { name: "Dal", portion: "1 bowl" },
      { name: "Mixed Veg Curry", portion: "1 cup" },
    ],
    dinner: [
      { name: "Roti", portion: "2 pieces" },
      { name: "Vegetable Curry", portion: "1 cup" },
      { name: "Curd", portion: "1 bowl" },
    ],
  },
  WestBengal: {
    breakfast: [
      { name: "Luchi", portion: "2 pieces" },
      { name: "Cholar Dal", portion: "1 bowl" },
      { name: "Tea", portion: "1 cup" },
    ],
    lunch: [
      { name: "Rice", portion: "1 cup" },
      { name: "Shutki Curry", portion: "1/2 cup" },
      { name: "Vegetable Curry", portion: "1 cup" },
    ],
    dinner: [
      { name: "Roti", portion: "2 pieces" },
      { name: "Vegetable Curry", portion: "1 cup" },
      { name: "Dal", portion: "1 bowl" },
    ],
  },
  Odisha: {
    breakfast: [
      { name: "Pakhala", portion: "1 bowl" },
      { name: "Chuda Kadhi", portion: "1 bowl" },
      { name: "Boiled Eggs", portion: "2 pieces" },
    ],
    lunch: [
      { name: "Rice", portion: "1 cup" },
      { name: "Dalma", portion: "1 bowl" },
      { name: "Vegetable Curry", portion: "1 cup" },
    ],
    dinner: [
      { name: "Roti", portion: "2 pieces" },
      { name: "Vegetable Curry", portion: "1 cup" },
      { name: "Curd", portion: "1 bowl" },
    ],
  },
  Chhattisgarh: {
    breakfast: [
      { name: "Poha", portion: "1 plate" },
      { name: "Chana Sattu", portion: "1 glass" },
    ],
    lunch: [
      { name: "Rice", portion: "1 cup" },
      { name: "Dal", portion: "1 bowl" },
      { name: "Vegetable Curry", portion: "1 cup" },
    ],
    dinner: [
      { name: "Roti", portion: "2 pieces" },
      { name: "Vegetable Curry", portion: "1 cup" },
      { name: "Curd", portion: "1 bowl" },
    ],
  },
  HimachalPradesh: {
    breakfast: [
      { name: "Chha Gosht", portion: "1 bowl" },
      { name: "Sidu", portion: "1 piece" },
      { name: "Boiled Eggs", portion: "2 pieces" },
    ],
    lunch: [
      { name: "Rice", portion: "1 cup" },
      { name: "Dal", portion: "1 bowl" },
      { name: "Vegetable Curry", portion: "1 cup" },
    ],
    dinner: [
      { name: "Roti", portion: "2 pieces" },
      { name: "Vegetable Curry", portion: "1 cup" },
      { name: "Curd", portion: "1 bowl" },
    ],
  },
  JammuKashmir: {
    breakfast: [
      { name: "Kahwa Tea", portion: "1 cup" },
      { name: "Sheermal", portion: "1 piece" },
    ],
    lunch: [
      { name: "Rice", portion: "1 cup" },
      { name: "Rogan Josh", portion: "1/2 cup" },
      { name: "Vegetable Curry", portion: "1 cup" },
    ],
    dinner: [
      { name: "Roti", portion: "2 pieces" },
      { name: "Paneer Curry", portion: "1 cup" },
    ],
  },
  Assam: {
    breakfast: [
      { name: "Pitha", portion: "2 pieces" },
      { name: "Tea", portion: "1 cup" },
    ],
    lunch: [
      { name: "Rice", portion: "1 cup" },
      { name: "Dal", portion: "1 bowl" },
      { name: "Fish Curry", portion: "1/2 cup" },
    ],
    dinner: [
      { name: "Roti", portion: "2 pieces" },
      { name: "Vegetable Curry", portion: "1 cup" },
    ],
  },
  // Remaining northeastern states and Goa
  Goa: {
    breakfast: [
      { name: "Pão com Chouriço", portion: "1 piece" },
      { name: "Poha", portion: "1 plate" },
    ],
    lunch: [
      { name: "Rice", portion: "1 cup" },
      { name: "Fish Curry", portion: "1/2 cup" },
      { name: "Vegetable Curry", portion: "1 cup" },
    ],
    dinner: [
      { name: "Roti", portion: "2 pieces" },
      { name: "Vegetable Curry", portion: "1 cup" },
    ],
  },
  // Default fallback
  default: {
    breakfast: [
      { name: "Oats Porridge", portion: "1 bowl" },
      { name: "Eggs", portion: "2 pieces" },
      { name: "Toast", portion: "2 slices" },
    ],
    lunch: [
      { name: "Rice", portion: "1 cup" },
      { name: "Dal", portion: "1 bowl" },
      { name: "Vegetables", portion: "1 cup" },
    ],
    dinner: [
      { name: "Roti", portion: "2 pieces" },
      { name: "Vegetables", portion: "1 cup" },
      { name: "Soup", portion: "1 cup" },
    ],
  },
};

// Exercise suggestions
const activityExercises = {
  low: ["Brisk walking - 20 mins", "Stretching - 10 mins"],
  medium: ["Jogging - 30 mins", "Yoga - 20 mins", "Cycling - 20 mins"],
  high: ["Running - 40 mins", "Gym - 45 mins", "Swimming - 30 mins"],
};

// Generate meals dynamically based on IDRS score & activity
function generateMeals(area, risk, activity) {
  const region = regionalFoods[area] || regionalFoods.default;

  const choose = (arr, count = 2) => arr.sort(() => 0.5 - Math.random()).slice(0, count);

  let factor = "Normal";
  if (activity === "low") factor = risk === "High" ? "Light" : "Moderate";
  if (activity === "medium") factor = risk === "High" ? "Moderate" : "Normal";
  if (activity === "high") factor = risk === "High" ? "Moderate" : "Large";

  return {
    breakfast: choose(region.breakfast, 2),
    lunch: choose(region.lunch, 2),
    dinner: choose(region.dinner, 2),
    exercise: activityExercises[activity] || ["Walk 20 mins"],
    factor,
  };
}

export default function Suggestions() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [result, setResult] = useState(null);
  const [meals, setMeals] = useState({});

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("glucov_user"));
    const savedResult = JSON.parse(localStorage.getItem("glucov_lastResult"));
    setUser(savedUser);
    setResult(savedResult);

    if (savedUser?.area && savedResult?.category) {
      const dynamicMeals = generateMeals(savedUser.area, savedResult.category, savedUser.activity || "low");
      setMeals(dynamicMeals);
    }
  }, []);

  if (!user || !result) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-gray-100">
        <Navbar />
        <main className="max-w-3xl mx-auto p-6 text-center">
          <div className="bg-white rounded-3xl shadow-xl p-6">
            <h3 className="text-lg font-semibold">No data found</h3>
            <p className="text-sm text-slate-500 mt-2">
              Please complete the IDRS test to get personalized tips.
            </p>
            <button
              className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
              onClick={() => navigate("/")}
            >
              Back to Home
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-green-50">
      <Navbar />
      <main className="max-w-4xl mx-auto p-6">
        <h2 className="text-2xl font-bold mb-4 text-center">Personalized Diet & Exercise Suggestions</h2>

        <div className="bg-white rounded-3xl shadow-xl p-6 mb-6">
          <h3 className="text-xl font-semibold mb-2">Hello, {user.name}</h3>
          <p className="text-sm text-slate-600 mb-2">
            Based on your IDRS result: <span className="font-semibold">{result.category}</span>
          </p>
          <p className="text-sm text-slate-600">
            Activity Level: <span className="font-semibold">{user.activity || "Low"}</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {["breakfast", "lunch", "dinner"].map((mealType) => (
            <div key={mealType} className="bg-white rounded-3xl shadow-xl p-4">
              <h4 className="text-lg font-semibold mb-2 capitalize">{mealType}</h4>
              <ul className="list-disc list-inside space-y-1">
                {meals[mealType]?.map((item, idx) => (
                  <li key={idx}>
                    {item.name} - <span className="font-medium">{item.portion}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-4 mb-6">
          <h4 className="text-lg font-semibold mb-2">Exercise Suggestions</h4>
          <ul className="list-disc list-inside space-y-1">
            {meals.exercise?.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>

        <button
          className="mt-4 bg-indigo-500 text-white px-6 py-3 rounded-2xl hover:bg-indigo-600 block mx-auto"
          onClick={() => navigate("/")}
        >
          Back to Home
        </button>
      </main>
    </div>
  );
}
