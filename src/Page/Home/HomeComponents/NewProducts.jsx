import React from 'react';
import SectionHeading from '../../../Components/SharedComponents/SectionHeading';
import ProductCard from '../../../Components/SharedComponents/ProductCard';
import useData from '../../../Hooks/useData';

const NewProducts = () => {
  const { products } = useData();

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      
      {/* Section Heading */}
      <SectionHeading
        heading={"New library"} 
        colorHeading={" Books"}
        description={"Check out our latest collection of books"}
      />

      {/* Products Grid */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.slice(-6).map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

    </div>
  );
};

export default NewProducts;
