import React from "react";
import { motion } from "framer-motion";
import { FaBookOpen, FaSearch, FaUsers, FaClock } from "react-icons/fa";

const Library = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16 space-y-20">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
          📚 Our <span className="text-blue-600">Library</span>
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Explore a vast collection of books, manage your reading journey,
          and discover knowledge anytime, anywhere.
        </p>
      </motion.div>

      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="flex justify-center"
      >
        <div className="flex items-center bg-white shadow-lg rounded-full px-4 py-3 w-full max-w-xl">
          <FaSearch className="text-gray-400 mr-3" />
          <input
            type="text"
            placeholder="Search books, authors, categories..."
            className="w-full outline-none text-gray-700"
          />
        </div>
      </motion.div>

      {/* Features */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          {
            icon: <FaBookOpen />,
            title: "Huge Collection",
            desc: "Thousands of books in different categories",
            color: "bg-blue-100 text-blue-600",
          },
          {
            icon: <FaUsers />,
            title: "Active Readers",
            desc: "Growing community of learners",
            color: "bg-green-100 text-green-600",
          },
          {
            icon: <FaClock />,
            title: "24/7 Access",
            desc: "Read anytime from anywhere",
            color: "bg-purple-100 text-purple-600",
          },
          {
            icon: <FaBookOpen />,
            title: "Smart Library",
            desc: "Organized & easy navigation",
            color: "bg-orange-100 text-orange-600",
          },
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-3xl shadow hover:shadow-xl transition text-center"
          >
            <div
              className={`w-14 h-14 mx-auto mb-4 flex items-center justify-center rounded-full ${item.color}`}
            >
              {item.icon}
            </div>
            <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
            <p className="text-gray-600 text-sm">{item.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Library Sections */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="grid md:grid-cols-2 gap-10"
      >
        <div className="bg-blue-600 text-white p-10 rounded-3xl shadow-lg">
          <h2 className="text-3xl font-bold mb-4">Digital Library</h2>
          <p className="mb-6 text-blue-100">
            Access digital books, manage your collections, and track your reading progress.
          </p>
          <button className="px-6 py-3 bg-white text-blue-600 rounded-full font-semibold hover:bg-gray-100 transition">
            Browse Books
          </button>
        </div>

        <div className="bg-gray-900 text-white p-10 rounded-3xl shadow-lg">
          <h2 className="text-3xl font-bold mb-4">Student Friendly</h2>
          <p className="mb-6 text-gray-300">
            Designed specially for students with organized categories and easy search.
          </p>
          <button className="px-6 py-3 bg-blue-600 rounded-full font-semibold hover:bg-blue-700 transition">
            Start Learning
          </button>
        </div>
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h2 className="text-3xl font-bold mb-4">
          Ready to Explore the Library?
        </h2>
        <p className="text-gray-600 mb-6">
          Discover books that inspire, educate, and empower you.
        </p>
        <button className="px-10 py-3 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition">
          Explore Now 📖
        </button>
      </motion.div>

    </div>
  );
};

export default Library;
