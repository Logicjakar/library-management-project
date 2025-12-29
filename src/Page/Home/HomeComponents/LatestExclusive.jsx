import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { useNavigate } from "react-router-dom";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f",
    title: "Latest & Exclusive Books",
    subtitle: ["Discover trending books", "Curated just for you"],
  },
  {
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794",
    title: "Study & Knowledge Hub",
    subtitle: ["Learn, grow", "Achieve your goals"],
  },
  {
    image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d",
    title: "Tech & Motivation",
    subtitle: ["Upgrade your skills", "And mindset"],
  },
];

const LatestExclusive = () => {
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();

  // 🔄 Slide auto-change
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[80vh] w-full rounded-3xl overflow-hidden shadow-2xl mb-16">
      
      {/* Background Image */}
      <AnimatePresence>
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 1 }}
          style={{ backgroundImage: `url(${slides[index].image})` }}
          className="absolute inset-0 bg-cover bg-center"
        />
      </AnimatePresence>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Center Text */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center text-white px-6">
        <motion.h1
          key={slides[index].title}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-6xl font-extrabold mb-5 drop-shadow-lg"
        >
          {slides[index].title}
        </motion.h1>

        {/* Typing Effect Subtitle */}
        <motion.p
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-lg md:text-xl max-w-2xl text-gray-200 mb-8"
        >
          <Typewriter
            words={slides[index].subtitle}
            loop={0}
            cursor
            cursorStyle="|"
            typeSpeed={70}
            deleteSpeed={50}
            delaySpeed={1500}
          />
        </motion.p>

        {/* Explore Books Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/books")} // Navigate to books page
          className="px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-full text-lg transition"
        >
          Explore Books
        </motion.button>
      </div>

      {/* Dots Navigation */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, i) => (
          <span
            key={i}
            onClick={() => setIndex(i)}
            className={`w-3 h-3 rounded-full cursor-pointer ${
              index === i ? "bg-blue-500" : "bg-white/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default LatestExclusive;
