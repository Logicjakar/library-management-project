import React from 'react';
import images from '../../../assets/image/images.png';
import { FaUserLock, FaList } from "react-icons/fa";
import { MdCardTravel } from "react-icons/md";

const MidHeader = () => {
  return (
    <div className="bg-white shadow-sm px-3 py-1.5">
      <div className="grid grid-cols-12 items-center gap-1.5">

        {/* Logo */}
        <div className="col-span-6 md:col-span-2">
          <img
            src={images}
            alt="Logo"
            className="w-20 md:w-24 object-contain"
          />
        </div>

        {/* Search */}
        <div className="col-span-12 md:col-span-6 order-last md:order-none">
          <label className="input input-bordered flex items-center gap-1.5 h-8 w-full max-w-lg mx-auto">
            <svg
              className="h-[0.8em] opacity-50"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2.5"
                fill="none"
                stroke="currentColor"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </g>
            </svg>
            <input
              type="search"
              className="grow text-xs"
              placeholder="Search books..."
            />
          </label>
        </div>

        {/* Account */}
        <div className="col-span-3 md:col-span-2 flex items-center gap-1.5 cursor-pointer hover:text-primary">
          <FaUserLock className="text-sm md:text-base" />
          <div className="hidden md:block text-[11px] leading-tight">
            <p className="font-semibold">ACCOUNT</p>
            <p className="text-gray-500">LOGIN</p>
          </div>
        </div>

        {/* Wishlist */}
        <div className="col-span-2 md:col-span-1 flex items-center gap-1.5 cursor-pointer hover:text-primary">
          <FaList className="text-sm md:text-base" />
          <div className="hidden md:block text-[11px] leading-tight">
            <p className="font-semibold">WISHLIST</p>
            <p className="text-gray-500">(0)</p>
          </div>
        </div>

        {/* Cart */}
        <div className="col-span-1 md:col-span-1 flex items-center gap-1.5 cursor-pointer hover:text-primary justify-end md:justify-start">
          <MdCardTravel className="text-base md:text-lg" />
          <div className="hidden md:block text-[11px] leading-tight">
            <p className="font-semibold">CART</p>
            <p className="text-gray-500">(0)</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default MidHeader;
