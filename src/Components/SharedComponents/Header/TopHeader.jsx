import React from "react";
import { FaPhoneVolume } from "react-icons/fa6";
import { FaWhatsapp } from "react-icons/fa";

const TopHeader = () => {
  return (
    <div className="bg-slate-800 text-slate-200 text-xs">
      <div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap justify-between items-center gap-3">

        {/* Left: Phone & WhatsApp */}
        <div className="flex items-center gap-4">
          <a
            href="tel:01608814076"
            className="flex items-center gap-2 hover:underline"
          >
            <FaPhoneVolume />
            <span>01608814076</span>
          </a>

          <a
            href="https://wa.me/8801608814076"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 hover:underline"
          >
            <FaWhatsapp />
            <span>01608814076</span>
          </a>
        </div>

        {/* Middle: Library Name */}
        <div className="font-medium text-center">
          Sirajganj Polytechnic Book Library
        </div>

        {/* Right: Help & Contact */}
        <div className="flex items-center gap-2">
          <span>Help?</span>
          <span></span>
          <span>Tack-Order?</span>
          <span></span>
          <span>English</span>
          <span></span>
          <span>Contact Us</span>
        </div>

      </div>
    </div>
  );
};

export default TopHeader;
