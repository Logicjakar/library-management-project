import { useEffect, useRef } from "react";
import useData from "../../../Hooks/useData.js";

const HomeCategory = () => {
  const { categorys } = useData();
  const scrollRef = useRef(null);

  useEffect(() => {
    const container = scrollRef.current;

    const scrollInterval = setInterval(() => {
      if (!container) return;

      container.scrollLeft += 1;

      // end এ গেলে আবার শুরু
      if (
        container.scrollLeft + container.clientWidth >=
        container.scrollWidth
      ) {
        container.scrollLeft = 0;
      }
    }, 20); // speed control

    return () => clearInterval(scrollInterval);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold text-center mb-8">
        All BOOKS
        <span className="text-gray-500 text-lg ml-2">
          ({categorys.length})
        </span>
      </h2>

      {/* Auto Scroll Container */}
      <div
        ref={scrollRef}
        className="
          flex flex-nowrap gap-6 overflow-x-auto
          scroll-smooth scrollbar-hide
        "
        onMouseEnter={() => (scrollRef.current.style.scrollBehavior = "auto")}
        onMouseLeave={() =>
          (scrollRef.current.style.scrollBehavior = "smooth")
        }
      >
        {categorys.map((category) => (
          <div
            key={category.id}
            className="
              min-w-[220px] bg-white rounded-3xl overflow-hidden
              shadow-md hover:shadow-2xl transition-all duration-300
              flex-shrink-0 group
            "
          >
            <div className="overflow-hidden">
              <img
                src={category.image}
                alt={category.name}
                className="
                  w-full h-40 object-cover
                  group-hover:scale-110
                  transition-transform duration-500
                "
              />
            </div>

            <div className="p-4 text-center">
              <h3 className="font-semibold text-gray-800">
                {category.name}
              </h3>
              <p className="text-sm text-gray-500">
                {category.slug}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomeCategory;
