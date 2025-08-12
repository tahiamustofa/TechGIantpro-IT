import React from "react";
import pp1 from '../assets/images/01.jpg';
import pp2 from '../assets/images/03.jpg';
import bg from '../assets/images/bg.webp';
import ItInfiniteLogo from "./ItInfiniteLogo";
import MouseFollowerButton from "./MouseFollowerButton";

const Hero = () => {
    return (
        <section
            className="relative font-mono min-h-screen flex items-center justify-center px-4 md:px-6 bg-black md:bg-cover md:bg-center md:bg-no-repeat"
            style={{
                backgroundImage: window.innerWidth >= 768 ? `url(${bg})` : "none"
            }}
        >
            {/* Mobile black overlay to hide background */}
            <div className="absolute inset-0 bg-black md:hidden z-0"></div>

            {/* Container */}
            <div className="flex flex-col items-center justify-center w-11/12 mx-auto relative z-10 py-12 md:py-20 lg:py-60">
                {/* Logo */}
                <div className="w-full flex justify-center md:justify-start mb-6 md:mb-8">
                    <ItInfiniteLogo />
                </div>

                {/* Heading */}
                <div className="w-full text-center md:text-left mb-8 md:mb-12">
                    <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
                        Smart IT Solutions For
                        <br className="hidden sm:block" />
                        <span className="sm:hidden"> </span>
                        A Connected World
                    </h1>
                </div>

                {/* Bottom Section */}
                <div className="w-full flex flex-col md:flex-row items-center  md:justify-start gap-8 md:gap-12">
                    {/* Button */}
                    <div className="order-2 md:order-1">
                        <MouseFollowerButton />
                    </div>

                    {/* Clients */}
                    <div className="order-1 md:order-2 flex items-center gap-3 justify-center md:justify-start">
                        <div className="flex -space-x-3">
                            {[pp1, pp2, pp1, pp2].map((img, i) => (
                                <img
                                    key={i}
                                    src={img}
                                    alt={`client${i + 1}`}
                                    className="w-12 h-12 rounded-full border-2 border-white object-cover"
                                />
                            ))}
                        </div>
                        <div className="text-center md:text-left">
                            <p className="text-2xl md:text-3xl font-bold text-white">1,250+</p>
                            <p className="text-gray-300 text-sm">Satisfied clients</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
