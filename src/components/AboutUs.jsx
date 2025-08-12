// src/components/AboutUs.jsx
import React from 'react';
import about from '../assets/images/about-08.png';
import dev from '../assets/images/dev.jpg';
import { GiTwirlyFlower } from "react-icons/gi";

const AboutUs = () => {
    return (
        <section className="bg-black text-white ">
            <div className="w-11/12 mx-auto py-16 md:py-20 px-4 sm:px-6 lg:px-12">

                {/* Heading */}
                <div>
                    <div className="flex items-center p-3">
                        <GiTwirlyFlower className="text-blue-500 w-5 h-5" />
                        <h1 className="text-blue-500 text-sm sm:text-md font-bold ml-2 tracking-wider uppercase">
                            About Us
                        </h1>
                    </div>

                    <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-6">
                        <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold leading-tight md:w-1/2 lg:w-3/4 font-mono">
                            Your Experience Is Everything To Us
                        </h2>
                        <p className="text-gray-400 text-base sm:text-lg lg:text-xl leading-relaxed md:w-1/2 lg:w-3/4">
                            This is what we do, executed with perfection. Our dedication and expertise ensure every detail is flawless, setting the standard in our pursuit of excellence.
                        </p>
                    </div>
                </div>

                {/* Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10 lg:mt-16 w-full">
                    
                    {/* 1st Image */}
                    <div className="relative w-full h-auto">
                        <img
                            src={dev}
                            alt="Website Hosting"
                            className="w-full h-full object-cover rounded-lg"
                        />
                    </div>

                    {/* 2nd Info Box */}
                    <div className="w-full">
                        <div className="bg-black p-6 rounded-lg border border-gray-800">
                            {/* Rating */}
                            <div className="p-6 flex items-center justify-center">
                                <div className="flex items-center gap-3 text-center sm:text-left">
                                    <div className="text-white text-3xl sm:text-4xl font-bold">5</div>
                                    <div className="text-yellow-400 text-2xl sm:text-3xl">⭐</div>
                                    <div>
                                        <span className="text-sm sm:text-lg font-medium text-white">
                                            Rated 4.80 out of 5 based on over
                                            <span className="text-blue-400"> 1000+ reviews</span>
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Services List */}
                            <div className="flex justify-center md:justify-end">
                                <ul className="space-y-2 text-gray-300 text-sm sm:text-base">
                                    {["Marketing Strategy", "Paid Media", "Influencer Marketing", "Marketing Strategy"].map((item, idx) => (
                                        <li key={idx} className="flex items-center space-x-2">
                                            <span className="text-blue-400 text-xl font-bold">→</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="flex flex-col items-center md:items-start gap-7 mt-10 sm:mt-12">
                            {/* Business People */}
                            <div className="w-full space-y-2">
                                <dl>
                                    <div className="flex flex-col sm:flex-row gap-3 items-center mb-3">
                                        <h3 className="text-4xl sm:text-6xl font-bold text-blue-400">240+</h3>
                                        <p className="text-lg sm:text-2xl font-bold sm:w-1/2 text-center sm:text-left">Business Peoples</p>
                                    </div>
                                    <dd className="w-full bg-gray-200 rounded-sm h-0.5">
                                        <div className="bg-blue-600 h-0.5 rounded-sm" style={{ width: '54%' }}></div>
                                    </dd>
                                </dl>
                            </div>

                            {/* Customer Satisfaction */}
                            <div className="w-full space-y-2">
                                <dl>
                                    <div className="flex flex-col sm:flex-row gap-3 items-center mb-3">
                                        <h3 className="text-4xl sm:text-6xl font-bold text-blue-400">100%</h3>
                                        <p className="text-lg sm:text-2xl font-bold sm:w-1/2 text-center sm:text-left">Customer Satisfaction</p>
                                    </div>
                                    <dd className="w-full bg-gray-200 rounded-sm h-0.5">
                                        <div className="bg-blue-600 h-0.5 rounded-sm" style={{ width: '54%' }}></div>
                                    </dd>
                                </dl>
                            </div>
                        </div>
                    </div>

                    {/* 3rd Image & Button */}
                    <div className="w-full">
                        <img
                            src={about}
                            alt="A person working on a computer"
                            className="w-full h-auto object-cover rounded-lg"
                        />
                        <div className="flex justify-center md:justify-end mt-8">
                            <button className="bg-gray-800 hover:bg-gray-700 transition-colors duration-300 text-white font-semibold py-3 px-6 sm:py-4 sm:px-8 rounded-full flex items-center gap-2 text-sm sm:text-base">
                                <span>About Us</span>
                                <span>↓</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutUs;
