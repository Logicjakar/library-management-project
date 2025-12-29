import React, { useMemo } from 'react';
import { Outlet } from 'react-router';
import Header from '../Components/SharedComponents/Header/Header';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

const generateParticles = () => 
    [...Array(50)].map(() => ({
        top: Math.random() * 100,
        left: Math.random() * 100,
        delay: Math.random() * 5,
        opacity: Math.random()
    }));

const Root = () => {
    const particles = useMemo(() => generateParticles(), []);
    return (
        <div className="flex flex-col min-h-screen">
            <Header />

            <main className="flex-grow">
                <Outlet />
            </main>

            <footer className="bg-gradient-to-r from-gray-900 to-gray-800 text-gray-200 py-12 mt-10 relative overflow-hidden">
                {/* Particles */}
                <div className="absolute inset-0 z-0 pointer-events-none">
                    {particles.map((particle, i) => (
                        <div key={i} className="absolute w-1 h-1 bg-white rounded-full animate-bounce-slow" style={{
                            top: `${particle.top}%`,
                            left: `${particle.left}%`,
                            animationDelay: `${particle.delay}s`,
                            opacity: particle.opacity
                        }}></div>
                    ))}
                </div>

                <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">

                    {/* About */}
                    <div className="animate-slide-up">
                        <h3 className="text-2xl font-bold mb-4">About SPI Library</h3>
                        <p className="text-gray-400 text-sm">
                            Discover thousands of books, manage your digital library, and explore knowledge with our modern & powerful virtual library platform.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="animate-slide-up delay-200">
                        <h3 className="text-2xl font-bold mb-4">Quick Links</h3>
                        <ul className="text-gray-400 text-sm space-y-2">
                            <li><a href="/" className="hover:text-white transition transform hover:translate-x-2">Home</a></li>
                            <li><a href="/books" className="hover:text-white transition transform hover:translate-x-2">Books</a></li>
                            <li><a href="/support" className="hover:text-white transition transform hover:translate-x-2">Support</a></li>
                            <li><a href="/contact" className="hover:text-white transition transform hover:translate-x-2">Contact</a></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="animate-slide-up delay-400">
                        <h3 className="text-2xl font-bold mb-4">Contact Info</h3>
                        <div className="flex items-center gap-2 text-gray-400 mb-2">
                            <FaMapMarkerAlt />
                            <span>123 Library Street, Dhaka, Bangladesh</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-400 mb-2">
                            <FaPhoneAlt />
                            <span>+880 1608814076</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-400">
                            <FaEnvelope />
                            <span>mdjakariakhan114@gmail.com</span>
                        </div>
                    </div>

                    {/* Newsletter */}
                    <div className="animate-slide-up delay-600">
                        <h3 className="text-2xl font-bold mb-4">Subscribe</h3>
                        <p className="text-gray-400 text-sm mb-3">Get updates about new books and exclusive offers.</p>
                        <div className="flex gap-2">
                            <input 
                                type="email" 
                                placeholder="Your email..." 
                                className="flex-grow px-4 py-2 rounded-l-full border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                            />
                            <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-r-full text-white font-semibold transition transform hover:scale-105">Subscribe</button>
                        </div>
                        <div className="flex gap-4 mt-6 text-gray-400">
                            {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map((Icon, idx) => (
                                <a 
                                    key={idx} 
                                    href="#" 
                                    className="hover:text-white transition transform hover:scale-125 duration-300 animate-bounce-slow"
                                >
                                    <Icon />
                                </a>
                            ))}
                        </div>
                    </div>

                </div>

                <div className="mt-12 border-t border-gray-700 pt-6 text-center text-gray-500 text-sm animate-slide-up delay-800">
                    © {new Date().getFullYear()} SPI Virtual Library. All rights reserved.
                </div>

                <style>
                    {`
                        @keyframes slideUp {
                            0% { opacity:0; transform: translateY(40px); }
                            100% { opacity:1; transform: translateY(0); }
                        }
                        .animate-slide-up { animation: slideUp 1.2s ease-out forwards; }
                        .animate-slide-up.delay-200 { animation-delay: 0.2s; }
                        .animate-slide-up.delay-400 { animation-delay: 0.4s; }
                        .animate-slide-up.delay-600 { animation-delay: 0.6s; }
                        .animate-slide-up.delay-800 { animation-delay: 0.8s; }

                        @keyframes bounceSlow {
                            0%, 100% { transform: translateY(0); }
                            50% { transform: translateY(-6px); }
                        }
                        .animate-bounce-slow { animation: bounceSlow 2s infinite ease-in-out; }
                    `}
                </style>
            </footer>
        </div>
    );
};

export default Root;
