import React, { useState } from "react";
import { motion } from "framer-motion";
import { Toaster, toast } from "react-hot-toast";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});

  // Form validation
  const validate = () => {
    let temp = {};
    temp.name = form.name ? "" : "Name is required.";
    temp.email = /\S+@\S+\.\S+/.test(form.email) ? "" : "Email is not valid.";
    temp.message = form.message ? "" : "Message is required.";
    setErrors(temp);
    return Object.values(temp).every(x => x === "");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      toast.success("Message sent successfully!");
      setForm({ name: "", email: "", message: "" });
    } else {
      toast.error("Please fix the errors in the form.");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 space-y-16">
      <Toaster position="top-right" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
          Contact <span className="text-blue-600">Us</span>
        </h1>
        <p className="text-gray-600">
          Have a question or want to collaborate? Send us a message.
        </p>
      </motion.div>

      {/* Form + Map */}
      <div className="grid md:grid-cols-2 gap-12">
        {/* Contact Form */}
        <motion.form
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-4 bg-white p-8 rounded-3xl shadow-lg"
          onSubmit={handleSubmit}
        >
          <div>
            <label className="block font-semibold mb-1">Name</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className={`w-full border p-3 rounded-lg ${
                errors.name ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
          </div>

          <div>
            <label className="block font-semibold mb-1">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className={`w-full border p-3 rounded-lg ${
                errors.email ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
          </div>

          <div>
            <label className="block font-semibold mb-1">Message</label>
            <textarea
              rows="5"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className={`w-full border p-3 rounded-lg ${
                errors.message ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.message && (
              <p className="text-red-500 text-sm">{errors.message}</p>
            )}
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full py-3 bg-blue-600 text-white font-semibold rounded-full shadow-lg hover:bg-blue-700 transition"
          >
            Send Message
          </motion.button>
        </motion.form>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="rounded-3xl overflow-hidden shadow-lg"
        >
          <MapContainer
            center={[23.8103, 90.4125]} // Dhaka coordinates
            zoom={13}
            style={{ height: "100%", minHeight: "400px", width: "100%" }}
          >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <Marker position={[23.8103, 90.4125]}>
              <Popup>
                SPI Virtual Library <br /> Dhaka, Bangladesh
              </Popup>
            </Marker>
          </MapContainer>
        </motion.div>
      </div>

      <div>
{/* Contact Info */}
      <motion.div
        className="grid md:grid-cols-3 gap-6 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="bg-blue-100 p-8 rounded-2xl shadow hover:scale-105 transition">
          <h3 className="text-xl font-bold mb-2">Phone</h3>
          <p>+880 01608814076</p>
        </div>
        <div className="bg-green-100 p-8 rounded-2xl shadow hover:scale-105 transition">
          <h3 className="text-xl font-bold mb-2">Email</h3>
          <p>mdjakariakhan114@gmail.com</p>
        </div>
        <div className="bg-purple-100 p-8 rounded-2xl shadow hover:scale-105 transition">
          <h3 className="text-xl font-bold mb-2">Address</h3>
          <p>123 Library Street, Dhaka, Bangladesh</p>
        </div>
      </motion.div>

      </div>
    </div>
  );
};

export default Contact;
