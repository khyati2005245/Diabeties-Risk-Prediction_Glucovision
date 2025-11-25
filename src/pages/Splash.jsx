import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/home");
    }, 3000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="w-full h-screen bg-gradient-to-br from-blue-200 via-purple-200 to-pink-200 flex justify-center items-center overflow-hidden relative">

      {/* Falling medical motifs */}
      <div className="fall-icon left-[10%]">🩺</div>
      <div className="fall-icon left-[30%]">🩺</div>
      <div className="fall-icon left-[50%]">🩺</div>
      <div className="fall-icon left-[70%]">🩺</div>
      <div className="fall-icon left-[85%]">🩺</div>

      {/* Main Content */}
      <div className="flex flex-col justify-center items-center space-y-6 animate-fadeIn">

        <img 
          src={logo} 
          alt="logo" 
          className="w-48 h-48 animate-slideIn drop-shadow-2xl" 
        />

        <h1 className="text-5xl font-extrabold bg-gradient-to-r 
          from-blue-700 via-purple-700 to-pink-600 bg-clip-text 
          text-transparent tracking-wide animate-fadeInSlow">
          GlucoVision
        </h1>

        <p className="text-xl text-gray-700 font-semibold animate-fadeInSlow">
          Smarter Insight. Healthier You.
        </p>
      </div>

      <style>{`
        /* Falling effect */
        .fall-icon {
          position: absolute;
          top: -50px;
          font-size: 2.2rem;
          opacity: 0.8;
          animation: fall 4s linear infinite;
        }

        @keyframes fall {
          0% { transform: translateY(-60px); opacity: 0; }
          10% { opacity: 1; }
          100% { transform: translateY(120vh); opacity: 0; }
        }

        /* Fade in content */
        .animate-fadeIn {
          animation: fadeIn 1s ease-in-out;
        }

        .animate-fadeInSlow {
          animation: fadeIn 2s ease-in-out;
        }

        /* Slide-in logo */
        .animate-slideIn {
          animation: slideIn 1s ease-out;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.94); }
          to { opacity: 1; transform: scale(1); }
        }

        @keyframes slideIn {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
