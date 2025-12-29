import React, { useState, useMemo } from "react";
import SectionHeading from "../../../../Components/SharedComponents/SectionHeading.jsx";
import useData from "../../../../Hooks/useData.js";
import ProductCard from "../../../../Components/SharedComponents/ProductCard.jsx";

const PopularProducts = () => {
  const { categorys = [], products = [] } = useData();

  const [selectedCategory, setSelectedCategory] = useState("");
  const [search, setSearch] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // 🔍 Filter
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchCategory = selectedCategory
        ? product.category.toLowerCase() === selectedCategory.toLowerCase()
        : true;

      const matchSearch = search
        ? product.name.toLowerCase().includes(search.toLowerCase()) ||
          product.author.toLowerCase().includes(search.toLowerCase())
        : true;

      return matchCategory && matchSearch;
    });
  }, [products, selectedCategory, search]);

  // Pagination calculation
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentProducts = filteredProducts.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-10">
      <SectionHeading
        heading="Popular"
        colorHeading="Products"
        description="Browse the collection of popular products"
      />

      {/* 🔍 Search */}
      <div className="flex justify-center">
        <input
          type="text"
          placeholder="Search product..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
          className="w-full max-w-md px-4 py-2 rounded-full border focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* 🏷 Category */}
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

      {/* 📦 Products */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {currentProducts.length > 0 ? (
          currentProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p className="text-center col-span-full text-gray-500">
            No products found
          </p>
        )}
      </div>

      {/* 🔢 Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-8">
          {/* Prev */}
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            className="px-4 py-2 rounded-full bg-gray-200 hover:bg-gray-300"
          >
            Prev
          </button>

          {/* Page Numbers */}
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

          {/* Next */}
          <button
            onClick={() =>
              setCurrentPage((p) => Math.min(p + 1, totalPages))
            }
            className="px-4 py-2 rounded-full bg-gray-200 hover:bg-gray-300"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default PopularProducts;
