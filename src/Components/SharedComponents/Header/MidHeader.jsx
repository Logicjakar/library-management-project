import React, { useState } from 'react';
import images from '../../../assets/image/images.png';
import { FaUserLock, FaList } from "react-icons/fa";
import { MdCardTravel } from "react-icons/md";

// Login Modal
const LoginModal = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  if (!isOpen) return null;

  const handleLogin = (e) => {
    e.preventDefault();
    alert(`Logged in as ${email}`);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl w-80">
        <h2 className="text-xl font-bold mb-4 text-center text-gray-800 dark:text-white">
          Login
        </h2>
        <form onSubmit={handleLogin} className="space-y-3">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2 border rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2 border rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            Login
          </button>
        </form>
        <button
          onClick={onClose}
          className="mt-3 w-full text-center text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

// MidHeader
const MidHeader = () => {
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  const handleWishlistClick = () => alert("Wishlist clicked!");
  const handleCartClick = () => alert("Cart clicked!");

  return (
    <div className="bg-white shadow-sm px-3 py-1.5">
      <div className="grid grid-cols-12 items-center gap-1.5">

        {/* Logo */}
        <div className="col-span-6 md:col-span-2">
          <img src={images} alt="Logo" className="w-20 md:w-24 object-contain" />
        </div>

        {/* Search */}
<div className="col-span-12 md:col-span-6 flex justify-center order-last md:order-none">
  <input
    type="search"
    placeholder="Search books..."
    className="w-full max-w-lg px-3 py-2 border rounded text-xs"
  />
</div>
        {/* Account */}
        <div
          className="col-span-3 md:col-span-2 flex items-center gap-1.5 cursor-pointer hover:text-primary"
          onClick={() => setIsLoginOpen(true)}
        >
          <FaUserLock className="text-sm md:text-base" />
          <div className="hidden md:block text-[11px] leading-tight">
            <p className="font-semibold">ACCOUNT</p>
            <p className="text-gray-500">LOGIN</p>
          </div>
        </div>

        {/* Wishlist */}
        <div
          className="col-span-2 md:col-span-1 flex items-center gap-1.5 cursor-pointer hover:text-primary"
          onClick={handleWishlistClick}
        >
          <FaList className="text-sm md:text-base" />
          <div className="hidden md:block text-[11px] leading-tight">
            <p className="font-semibold">WISHLIST</p>
            <p className="text-gray-500">(0)</p>
          </div>
        </div>

        {/* Cart */}
        <div
          className="col-span-1 md:col-span-1 flex items-center gap-1.5 cursor-pointer hover:text-primary justify-end md:justify-start"
          onClick={handleCartClick}
        >
          <MdCardTravel className="text-base md:text-lg" />
          <div className="hidden md:block text-[11px] leading-tight">
            <p className="font-semibold">CART</p>
            <p className="text-gray-500">(0)</p>
          </div>
        </div>

      </div>

      {/* Login Modal */}
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </div>
  );
};

export default MidHeader;
