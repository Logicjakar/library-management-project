
import useData from '../../../Hooks/useData.js';
const HomeCategory = () => {
  
const {categorys} = useData()
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      
      {/* Heading */}
      <h2 className="text-2xl font-bold text-center mb-8">
        All Technologies ({categorys.length})
      </h2>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {categorys.map((category) => (
          <div
            key={category.id}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-5 flex flex-col items-center"
          >
            <img
              src={category.image}
              alt={category.name}
              className="w-20 h-20 object-contain mb-4"
            />

            <h3 className="font-semibold text-gray-800 text-center">
              {category.name}
            </h3>

            <p className="text-sm text-gray-500">
              {category.slug}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomeCategory;
