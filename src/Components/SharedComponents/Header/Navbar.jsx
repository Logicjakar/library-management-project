import React, { useState } from "react";
import { TbBook } from "react-icons/tb";
import { NavLink } from "react-router-dom";
import { PiShoppingCartFill } from "react-icons/pi";
import { Moon, Sun, Menu, X } from "lucide-react";


const Navbar = () => {
const [dark, setDark] = useState(false);
const [open, setOpen] = useState(false);
const cartCount = 3; // demo cart count


return (
<div className={dark ? "dark" : ""}>
<nav className="sticky top-0 z-50 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-gray-900 dark:to-gray-800 shadow-lg">
<div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
{/* Logo */}
<div className="flex items-center gap-2 text-2xl font-bold text-white">
<TbBook className="text-3xl" />
<span>BookStore</span>
</div>


{/* Desktop Menu */}
<div className="hidden md:flex items-center gap-6 text-white font-medium">
{["/", "/about", "/library", "/books", "/contact"].map((path, i) => (
<NavLink
key={i}
to={path}
className={({ isActive }) =>
`hover:underline ${isActive ? "font-bold underline" : ""}`
}
>
{path === "/" && "Home"}
{path === "/about" && "About"}
{path === "/library" && "Library"}
{path === "/books" && "Books"}
{path === "/contact" && "Contact"}
</NavLink>
))}
</div>


{/* Right */}
<div className="flex items-center gap-4 text-white">
{/* Dark Mode */}
<button
onClick={() => setDark(!dark)}
className="p-2 rounded-full bg-white/20"
>
{dark ? <Sun size={18} /> : <Moon size={18} />}
</button>


{/* Cart */}
<div className="relative cursor-pointer">
<PiShoppingCartFill className="text-2xl" />
{cartCount > 0 && (
<span className="absolute -top-2 -right-2 bg-red-500 text-xs w-5 h-5 flex items-center justify-center rounded-full">
{cartCount}
</span>
)}
</div>


{/* Mobile Menu Button */}
<button className="md:hidden" onClick={() => setOpen(!open)}>
{open ? <X /> : <Menu />}
</button>
</div>
</div>


{/* Mobile Menu */}
{open && (
<div className="md:hidden bg-indigo-700 dark:bg-gray-900 px-6 py-4 space-y-3 text-white">
<NavLink to="/" onClick={() => setOpen(false)}>Home</NavLink>
<NavLink to="/about" onClick={() => setOpen(false)}>About</NavLink>
<NavLink to="/library" onClick={() => setOpen(false)}>Library</NavLink>
<NavLink to="/books" onClick={() => setOpen(false)}>Books</NavLink>
<NavLink to="/contact" onClick={() => setOpen(false)}>Contact</NavLink>

</div>
)}
</nav>
</div>
);
};


export default Navbar;