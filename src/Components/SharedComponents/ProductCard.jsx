import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ProductCard = ({ product, index = 0, allProducts = [] }) => {
  const [open, setOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(index);

  if (!product) return null; // product undefined হলে render হবে না

  const nextProduct = () => {
    if (allProducts.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % allProducts.length);
  };

  const prevProduct = () => {
    if (allProducts.length === 0) return;
    setCurrentIndex((prev) =>
      prev === 0 ? allProducts.length - 1 : prev - 1
    );
  };

  const currentProduct =
    allProducts.length > 0 ? allProducts[currentIndex] : product;

  return (
    <>
      {/* Product Card */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        className="group relative w-full rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer bg-white"
        onClick={() => setOpen(true)}
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-56 object-cover rounded-t-3xl"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent rounded-t-3xl"></div>
        <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
          <h2 className="text-xl font-bold truncate">{product.name}</h2>
          <p className="text-sm text-gray-300 truncate">{product.author}</p>
          <p className="text-sm capitalize text-gray-200">{product.category}</p>
          <p className="font-semibold text-green-400 mt-2">${product.price}</p>
        </div>
      </motion.div>

      {/* Fullscreen Modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              className="bg-white dark:bg-gray-900 w-11/12 max-w-6xl rounded-3xl shadow-xl flex flex-col md:flex-row overflow-hidden relative"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1, transition: { duration: 0.3 } }}
              exit={{ y: 50, opacity: 0, transition: { duration: 0.3 } }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Left: Info */}
              <div className="md:w-1/2 p-8 flex flex-col justify-between">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    {currentProduct.name}
                  </h2>
                  <p className="text-gray-600 dark:text-gray-300 mb-1 text-lg">
                    Author: {currentProduct.author}
                  </p>
                  <p className="capitalize text-gray-500 dark:text-gray-400 mb-1">
                    Category: {currentProduct.category}
                  </p>
                  <p className="text-green-600 dark:text-green-400 font-semibold text-xl mb-4">
                    Price: ${currentProduct.price}
                  </p>
                  <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                    {currentProduct.description || "No description available."}
                  </p>
                </div>

                <div className="mt-6 flex justify-between">
                  <button
                    onClick={prevProduct}
                    className="px-4 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition"
                  >
                    ◀ Prev
                  </button>
                  <button
                    onClick={() => setOpen(false)}
                    className="px-6 py-2 bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-white rounded-full hover:bg-gray-300 dark:hover:bg-gray-700 transition"
                  >
                    Close
                  </button>
                  <button
                    onClick={nextProduct}
                    className="px-4 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition"
                  >
                    Next ▶
                  </button>
                </div>
              </div>

              {/* Right: Image */}
              <div className="md:w-1/2">
                <img
                  src={currentProduct.image}
                  alt={currentProduct.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ProductCard;
