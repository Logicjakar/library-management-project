import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import img1 from "../../assets/image/jk.jpg";
import img2 from "../../assets/image/jk1.jpg";
import img3 from "../../assets/image/jk2.jpg";
import img4 from "../../assets/image/jakar.jpg";
import img5 from "../../assets/image/toudid.jpg";
import img6 from "../../assets/image/sakil.jpg";
import img7 from "../../assets/image/iskendar.jpg";
import img8 from "../../assets/image/toha.jpg";

const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16 space-y-20">

      {/* Why Choose Us */}
<motion.div
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  className="space-y-10"
>
  <h2 className="text-3xl font-bold text-center">
    Why Choose <span className="text-blue-600">SPI Library</span>
  </h2>

  <div className="grid md:grid-cols-3 gap-6">
    <div className="p-6 rounded-2xl shadow bg-white">
      <h3 className="text-xl font-semibold mb-2">📖 Huge Collection</h3>
      <p className="text-gray-600">
        Thousands of books from academic to motivational categories.
      </p>
    </div>

    <div className="p-6 rounded-2xl shadow bg-white">
      <h3 className="text-xl font-semibold mb-2">⚡ Fast Access</h3>
      <p className="text-gray-600">
        Read books anytime with smooth and fast experience.
      </p>
    </div>

    <div className="p-6 rounded-2xl shadow bg-white">
      <h3 className="text-xl font-semibold mb-2">🔒 Secure Platform</h3>
      <p className="text-gray-600">
        Your data and reading history are fully protected.
      </p>
    </div>
  </div>
</motion.div>


      {/* Images */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={{
          hidden: { opacity: 0 },
          show: {
            opacity: 1,
            transition: { staggerChildren: 0.2 },
          },
        }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {[img1, img2, img3].map((img, i) => (
          <motion.img
            key={i}
            src={img}
            className="rounded-3xl shadow-lg"
            whileHover={{ scale: 1.05 }}
            variants={{
              hidden: { opacity: 0, y: 30 },
              show: { opacity: 1, y: 0 },
            }}
          />
        ))}
      </motion.div>

      {/* Mission & Vision */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="grid md:grid-cols-2 gap-12"
      >
        <div>
          <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
          <p className="text-gray-600">
            Making knowledge accessible through a smart and simple virtual library.
          </p>
        </div>
        <div>
          <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
          <p className="text-gray-600">
            Building a global digital library for future learners.
          </p>
        </div>
      </motion.div>


      {/* Features */}
<motion.div
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  className="grid md:grid-cols-2 gap-12 items-center"
>
  <div>
    <h2 className="text-3xl font-bold mb-4">
      Platform <span className="text-blue-600">Features</span>
    </h2>
    <ul className="space-y-3 text-gray-600">
      <li>✔ Smart book categorization</li>
      <li>✔ Search & filter system</li>
      <li>✔ Mobile friendly design</li>
      <li>✔ Free & premium content</li>
      <li>✔ 24/7 virtual access</li>
    </ul>
  </div>

  <div className="bg-blue-50 p-8 rounded-3xl shadow text-center">
    <h3 className="text-2xl font-bold mb-2">Future Ready 🚀</h3>
    <p className="text-gray-600">
      Designed with modern technologies for scalability and performance.
    </p>
  </div>
</motion.div>


   {/* Team Section */}
<motion.div
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  className="space-y-10"
>
  <h2 className="text-3xl font-bold text-center">
    Meet Our <span className="text-blue-600">Team</span>
  </h2>

  <div className="grid md:grid-cols-3 gap-6">
    {[
      { name: "JAKARIA", role: "Frontend Developer", img: img4 },
      { name: "touhid", role: "Marketing Specialist", img: img5 },
      { name: "shakil", role: "UI Designer", img: img6 },
      { name: "iskendar", role: "Content Manager", img: img7 },
      { name: "toha", role: "Support Leadt", img: img8 },
      
    ].map((member, i) => (
      <motion.div
        key={i}
        whileHover={{ scale: 1.05, y: -5 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 300 }}
        className="p-6 rounded-2xl shadow-lg bg-white text-center hover:shadow-2xl"
      >
        <img
          src={member.img}
          alt={member.name}
          className="w-28 h-28 mx-auto rounded-full object-cover mb-4 border-2 border-blue-500"
        />
        <h3 className="text-xl font-semibold">{member.name}</h3>
        <p className="text-gray-500">{member.role}</p>
      </motion.div>
    ))}
  </div>
</motion.div>




      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h2 className="text-3xl font-bold mb-4">
          Start Reading Today 📚
        </h2>
        <p className="text-gray-600 mb-6">
          Explore thousands of books anytime, anywhere.
        </p>

        <Link to="/books">
          <button className="px-8 py-3 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition">
            Explore Books
          </button>
        </Link>
      </motion.div>

    </div>
  );
};

export default About;
