import React, { useState, useMemo } from "react";
import useData from "../../Hooks/useData.js";
import ProductCard from "../../Components/SharedComponents/ProductCard.jsx";
import SectionHeading from "../../Components/SharedComponents/SectionHeading.jsx";
import { AnimatePresence, motion } from "framer-motion";

const Books = () => {
  const { products = [], categorys = [] } = useData();

  const [selectedCategory, setSelectedCategory] = useState("");
  const [search, setSearch] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [modalIndex, setModalIndex] = useState(0);
  const [modalProducts, setModalProducts] = useState([]);

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchCategory = selectedCategory
        ? product.category.toLowerCase() === selectedCategory.toLowerCase()
        : true;

      const matchSearch = search
        ? product.name.toLowerCase().includes(search.toLowerCase()) ||
          product.author?.toLowerCase().includes(search.toLowerCase())
        : true;

      return matchCategory && matchSearch;
    });
  }, [products, selectedCategory, search]);

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentProducts = filteredProducts.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  // Open modal
  const openModal = (index) => {
    setModalIndex(index);
    setModalProducts(currentProducts);
    setModalOpen(true);
  };

  // Next/Prev in modal
  const handleNext = () => {
    setModalIndex((prev) => (prev + 1) % modalProducts.length);
  };
  const handlePrev = () => {
    setModalIndex((prev) =>
      prev === 0 ? modalProducts.length - 1 : prev - 1
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-10">
      <SectionHeading
        heading="Our"
        colorHeading="Books"
        description="Explore all books available in different categories"
      />

      {/* Search */}
      <div className="flex justify-center">
        <input
          type="text"
          placeholder="Search books..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
          className="w-full max-w-md px-4 py-2 rounded-full border focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Categories */}
      <div className="flex flex-wrap justify-center gap-4">
        <button
          onClick={() => {
            setSelectedCategory("");
            setCurrentPage(1);
          }}
          className={`px-5 py-2 rounded-full font-semibold transition
          ${selectedCategory === ""
            ? "bg-blue-600 text-white"
            : "bg-blue-100 text-blue-700 hover:bg-blue-200"}`}
        >
          All
        </button>

        {categorys.map((category) => (
          <button
            key={category.id}
            onClick={() => {
              setSelectedCategory(category.slug);
              setCurrentPage(1);
            }}
            className={`px-5 py-2 rounded-full font-semibold transition
              ${selectedCategory === category.slug
                ? "bg-blue-600 text-white"
                : "bg-blue-100 text-blue-700 hover:bg-blue-200"}`}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {currentProducts.length > 0 ? (
          currentProducts.map((product, index) => (
            <div
              key={product.id}
              onClick={() => openModal(index)}
              className="cursor-pointer"
            >
              <ProductCard product={product} />
            </div>
          ))
        ) : (
          <p className="text-center col-span-full text-gray-500">
            No books found
          </p>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-8">
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            className="px-4 py-2 rounded-full bg-gray-200 hover:bg-gray-300"
          >
            Prev
          </button>

          {[...Array(totalPages).keys()].map((num) => (
            <button
              key={num}
              onClick={() => setCurrentPage(num + 1)}
              className={`px-4 py-2 rounded-full font-semibold transition
                ${currentPage === num + 1
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 hover:bg-gray-300"}`}
            >
              {num + 1}
            </button>
          ))}

          <button
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            className="px-4 py-2 rounded-full bg-gray-200 hover:bg-gray-300"
          >
            Next
          </button>
        </div>
      )}

      {/* Modal */}
      <AnimatePresence>
        {modalOpen && modalProducts[modalIndex] && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-2xl p-6 max-w-3xl w-full relative overflow-auto"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
            >
              <button
                className="absolute top-4 right-4 text-gray-600 hover:text-gray-900 text-2xl font-bold"
                onClick={() => setModalOpen(false)}
              >
                &times;
              </button>

              {/* Image + Details */}
              <div className="flex flex-col md:flex-row gap-6">
                <img
                  src={modalProducts[modalIndex].image}
                  alt={modalProducts[modalIndex].name}
                  className="w-full md:w-1/2 h-auto object-cover rounded-lg shadow"
                />
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-2">
                    {modalProducts[modalIndex].name}
                  </h2>
                  <p className="mb-2">
                    <strong>Author:</strong> {modalProducts[modalIndex].author}
                  </p>
                  <p className="mb-2">
                    <strong>Category:</strong> {modalProducts[modalIndex].category}
                  </p>
                  <p className="mb-4">{modalProducts[modalIndex].description}</p>

                  {/* Next / Prev */}
                  <div className="flex justify-between mt-4">
                    <button
                      onClick={handlePrev}
                      className="px-4 py-2 rounded-full bg-gray-200 hover:bg-gray-300"
                    >
                      Prev
                    </button>
                    <button
                      onClick={handleNext}
                      className="px-4 py-2 rounded-full bg-gray-200 hover:bg-gray-300"
                    >
                      Next
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Books;
