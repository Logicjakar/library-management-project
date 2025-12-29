import React from 'react';
import { motion } from 'framer-motion';

const Support = () => {
  const supportData = [
    {
      id: 1,
      title: "24/7 Customer Support",
      description: "Our support team is available around the clock to assist you with any queries or issues.",
      icon: "📞"
    },
    {
      id: 2,
      title: "Secure Payments",
      description: "All transactions are protected with top-level encryption for your safety and peace of mind.",
      icon: "💳"
    },
    {
      id: 3,
      title: "Free Book Recommendations",
      description: "Get personalized book suggestions based on your interests and reading history.",
      icon: "📚"
    },
    {
      id: 4,
      title: "Easy Returns & Refunds",
      description: "Hassle-free returns and refunds if you are not satisfied with your purchase.",
      icon: "🔄"
    }
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-10">
        Our Support Services
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {supportData.map((item, index) => (
          <motion.div
            key={item.id}
            className="bg-white shadow-lg rounded-3xl p-6 text-center hover:shadow-2xl transition"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
          >
            <div className="text-5xl mb-4">{item.icon}</div>
            <h3 className="text-xl font-bold mb-2">{item.title}</h3>
            <p className="text-gray-600 text-sm">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Support;
