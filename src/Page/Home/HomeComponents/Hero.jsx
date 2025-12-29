import React, { useState, useEffect } from "react";
import bg from "../../../assets/image/bookimg.jpg";
import { useNavigate } from "react-router-dom"; // 🔹 Import useNavigate

const Hero = () => {
  const navigate = useNavigate(); // 🔹 Initialize navigate
  const fullText =
    "Discover thousands of books, manage your digital library, and explore knowledge with our modern & powerful virtual library platform.";
  const [text, setText] = useState("");

  // Typewriter effect
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, index + 1));
      index++;
      if (index === fullText.length) clearInterval(interval);
    }, 20);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full h-screen relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat animate-background-zoom"
        style={{ backgroundImage: `url(${bg})` }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
        <div className="text-center px-4 text-white">
          {/* Badge */}
          <div className="mb-6 animate-fade-in">
            <span className="inline-block px-6 py-1 bg-blue-600 rounded-full text-sm tracking-wide shadow-lg">
              📚 SPI Virtual Library System
            </span>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 drop-shadow-lg animate-slide-up">
            Welcome to <span className="text-blue-400">BookStore</span>
          </h1>

          {/* Subtitle with Typewriter */}
          <p className="max-w-3xl mx-auto mb-10 text-base md:text-lg animate-slide-up delay-200">
            {text}
            <span className="border-r-2 border-white animate-blink ml-1"></span>
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 animate-slide-up delay-500">
            <button
              onClick={() => navigate("/books")} // 🔹 Navigate to books page
              className="px-8 py-3 bg-blue-600 rounded-xl font-semibold hover:bg-blue-700 transition shadow-xl"
            >
              Explore Books
            </button>
            <button className="px-8 py-3 border border-white rounded-xl hover:bg-white hover:text-black transition shadow-xl">
              Learn More
            </button>
          </div>
        </div>
      </div>

      {/* Tailwind CSS animation for blinking cursor and background */}
      <style>
        {`
          @keyframes blink {
            0%,50%,100% { opacity:1; }
            25%,75% { opacity:0; }
          }
          .animate-blink { animation: blink 1s infinite; }

          @keyframes backgroundZoom {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
          }
          .animate-background-zoom { animation: backgroundZoom 20s ease-in-out infinite; }

          @keyframes fadeIn {
            0% { opacity:0; transform: translateY(20px); }
            100% { opacity:1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 1.5s ease-out forwards; }

          @keyframes slideUp {
            0% { opacity:0; transform: translateY(40px); }
            100% { opacity:1; transform: translateY(0); }
          }
          .animate-slide-up { animation: slideUp 1.2s ease-out forwards; }
        `}
      </style>
    </section>
  );
};

export default Hero;
