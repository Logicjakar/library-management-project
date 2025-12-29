import React from 'react';
import { motion } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';
import { useNavigate } from 'react-router-dom';
import img01 from "../../../assets/image/book-6957870_640.jpg";
import img02 from "../../../assets/image/bookimg.jpg";
import img03 from "../../../assets/image/gettyimages-115902025-612x612.jpg";

const Collection = () => {
  const navigate = useNavigate();

  const collections = [
    {
      id: 1,
      title: "Collection 1",
      description: [
        "Explore our exclusive collection of study books, story novels, language books, motivational reads, and tech books.",
        "Dive into a world of knowledge and inspiration with our handpicked selections."
      ],
      image: img01,
    },
    {
      id: 2,
      title: "Collection 2",
      description: [
        "Discover amazing stories, learning materials, and tech guides carefully selected for your growth and inspiration."
      ],
      image: img02,
    },
    {
      id: 3,
      title: "Collection 3",
      description: [
        "A curated mix of motivational reads, language guides, and tech books to help you excel in knowledge and creativity."
      ],
      image: img03,
    },
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2, duration: 0.6, type: "spring" }
    }),
  };

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-3xl md:text-4xl font-extrabold text-center mb-10"
      >
        Our Books Collections
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {collections.map((col, i) => (
          <motion.div
            key={col.id}
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={cardVariants}
            className="relative h-96 rounded-3xl overflow-hidden shadow-lg group"
            style={{ backgroundImage: `url(${col.image})` }}
          >
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/50 group-hover:bg-black/40 transition"></div>

            {/* Text */}
            <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white px-6">
              <motion.h3
                variants={textVariants}
                className="text-2xl font-bold mb-2 drop-shadow-lg"
              >
                {col.title}
              </motion.h3>

              <motion.p
                variants={textVariants}
                className="text-sm md:text-base mb-4 drop-shadow"
              >
                <Typewriter
                  words={col.description}
                  loop={0}
                  cursor
                  cursorStyle="|"
                  typeSpeed={50}
                  deleteSpeed={20}
                  delaySpeed={1500}
                />
              </motion.p>

              <motion.button
                whileHover={{ scale: 1.05 }}
                variants={textVariants}
                onClick={() => navigate("/library")} // 🔹 Navigate to Library page
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-full text-white font-semibold transition"
              >
                Explore Now
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Collection;
