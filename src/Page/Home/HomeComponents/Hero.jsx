import React from "react";
import bg from "../../../assets/image/bookimg.jpg";


const Hero = () => {
    return (
        <section
            className="w-full h-screen relative overflow-hidden"
            style={{ backgroundImage: `url(${bg})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}
        >


            {/* Parallax Overlay */}
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <div className="text-center px-4 text-white animate-fade-in">


                    {/* Badge */}
                    <div className="animate-pulse mb-5">
                        <span className="inline-block px-5 py-1 bg-blue-600 rounded-full text-sm tracking-wide">
                            📚 SPI Virtual Library System
                        </span>
                    </div>


                    {/* Title */}
                    <h1 className="text-4xl md:text-6xl font-extrabold mb-5 drop-shadow-lg animate-slide-up">
                        Welcome to <span className="text-blue-400">BookStore</span>
                    </h1>


                    {/* Subtitle */}
                    <p className="max-w-3xl mx-auto text-gray-200 mb-8 text-base md:text-lg animate-slide-up animate-delay-200">
                        Discover thousands of books, manage your digital library,
                        and explore knowledge with our modern & powerful virtual library platform.
                    </p>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row justify-center gap-4 animate-slide-up animate-delay-600">
                        <button className="px-8 py-3 bg-blue-600 rounded-xl font-semibold hover:bg-blue-700 transition shadow-lg">
                            Explore Books
                        </button>
                        <button className="px-8 py-3 border border-white rounded-xl hover:bg-white hover:text-black transition shadow-lg">
                            Learn More
                        </button>
                    </div>


                </div>
            </div>
        </section>
    );
};


export default Hero;