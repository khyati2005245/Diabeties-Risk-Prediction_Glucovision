import React, { useState, useEffect } from "react";
import LoginCard from "./LoginCard";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Navbar() {
  const [openLogin, setOpenLogin] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("glucov_user"));
    if (saved) setLoggedIn(true);
  }, []);

  function handleLogout() {
    localStorage.removeItem("glucov_user");
    setLoggedIn(false);
    navigate("/");
  }

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl shadow-lg border-b border-white/30">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          
          {/* LEFT — Logo + App Name */}
          <div className="flex items-center gap-4">
            <img 
              src={logo}
              alt="GlucoVision Logo"
              className="w-14 h-14 rounded-xl object-contain shadow-md"
            />

            <div>
              <h1 className="text-2xl font-bold
              bg-gradient-to-r from-blue-700 via-purple-700 to-pink-600
              bg-clip-text text-transparent drop-shadow-sm">
                GlucoVision
              </h1>

              <p className="text-sm text-slate-600 -mt-1">
                Smarter Insight. Healthier You.
              </p>
            </div>
          </div>

          {/* CENTER LINKS */}
          <div className="hidden md:flex items-center gap-10">
            <Link to="/home" className="nav-link">Home</Link>
            <Link to="/diabetes-calculator" className="nav-link">Diabetes Calculator</Link>
            <Link to="/suggestions" className="nav-link">Suggestions</Link>
          </div>

          {/* RIGHT — Notifications + Login/Logout */}
          <div className="flex items-center gap-5">

            {/* Notification */}
            <button
              onClick={() => navigate("/result")}
              className="relative p-2 rounded-full hover:bg-slate-100 transition"
              title="Notifications"
            >
              <span className="absolute right-0 top-0 w-3 h-3 bg-rose-500 rounded-full"></span>
              <svg xmlns="http://www.w3.org/2000/svg" 
                className="w-7 h-7 text-slate-700" 
                fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" 
                />
              </svg>
            </button>

            {/* LOGIN or LOGOUT */}
            {loggedIn ? (
              <button 
                onClick={handleLogout}
                className="px-4 py-2 rounded-xl text-white text-sm font-semibold
                  bg-gradient-to-r from-blue-700 via-purple-700 to-pink-600
                  hover:opacity-90 transition shadow-md active:scale-95">
                Logout
              </button>
            ) : (
              <button 
                onClick={() => setOpenLogin(true)}
                className="px-7 py-3 rounded-xl text-white text-base font-semibold
                bg-gradient-to-r from-blue-700 via-purple-700 to-pink-600
                hover:scale-110 active:scale-95 transition-all shadow-lg animate-glow">
                Login
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Styles */}
      <style>{`
        .nav-link {
          color: #475569;
          font-weight: 500;
          transition: 0.2s;
        }
        .nav-link:hover {
          color: #4f46e5;
        }

        @keyframes glow {
          0% { box-shadow: 0 0 0px rgba(99, 102, 241, 0.4); }
          50% { box-shadow: 0 0 14px rgba(139, 92, 246, 0.5); }
          100% { box-shadow: 0 0 0px rgba(99, 102, 241, 0.4); }
        }

        .animate-glow {
          animation: glow 2s infinite ease-in-out;
        }
      `}</style>

      {/* LOGIN CARD */}
      <LoginCard 
        open={openLogin}
        onClose={() => setOpenLogin(false)}
        onUserSet={() => setLoggedIn(true)}
      />
    </>
  );
}



