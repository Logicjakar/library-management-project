import React from 'react';
import SectionHeading from '../../../../Components/SharedComponents/SectionHeading';
import useData from "../../../../Hooks/useData";
import ProductCard from '../../../../Components/SharedComponents/ProductCard';

const PopularProducts = () => {

  const { categorys, products } = useData();

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">

      {/* Section Heading - TOP */}
      <SectionHeading
        heading="Popular"
        colorHeading="Books"
        description="Explore our library’s most popular books carefully selected for polytechnic students and learners."
      />

      {/* Category Navbar */}
      <div className="mt-6 flex flex-wrap justify-center gap-4">
        {
          categorys.map(category => (
            <button
              key={category.id}
              className="px-5 py-2 rounded-full border border-gray-300
                         hover:bg-blue-600 hover:text-white transition"
            >
              {category?.name}
            </button>
          ))
        }
      </div>
      

     

    </div>

  );
};

export default PopularProducts;
