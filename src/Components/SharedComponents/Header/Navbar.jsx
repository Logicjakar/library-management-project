import React, { useState, useEffect } from "react";
import { TbBook } from "react-icons/tb";
import { NavLink } from "react-router-dom";
import { PiShoppingCartFill } from "react-icons/pi";
import { Moon, Sun, Menu, X } from "lucide-react";

const Navbar = () => {
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);
  const cartCount = 3; // demo cart count

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Library", path: "/library" },
    { name: "Books", path: "/books" },
    { name: "Contact", path: "/contact" },
  ];

  // Apply dark mode class to <html>
  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-gray-900 dark:to-gray-800 shadow-lg transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 text-2xl font-bold text-white">
          <TbBook className="text-3xl" />
          <span>BookStore</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6 text-white font-medium">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `hover:underline transition-all ${
                  isActive ? "font-bold underline text-yellow-300" : ""
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </div>

        {/* Right */}
        <div className="flex items-center gap-4 text-white">
          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDark(!dark)}
            className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Cart */}
          <div className="relative cursor-pointer">
            <PiShoppingCartFill className="text-2xl" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-xs w-5 h-5 flex items-center justify-center rounded-full animate-pulse">
                {cartCount}
              </span>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-full bg-white/20 hover:bg-white/30 transition"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-indigo-700 dark:bg-gray-900 px-6 py-4 space-y-3 text-white transform transition-transform duration-300 ${
          open ? "translate-y-0 opacity-100" : "-translate-y-96 opacity-0"
        }`}
      >
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className="block py-2 px-3 rounded hover:bg-blue-500 transition"
            onClick={() => setOpen(false)}
          >
            {item.name}
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
