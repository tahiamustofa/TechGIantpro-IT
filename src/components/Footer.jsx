import React from 'react';
import { FaFacebookF, FaDribbble, FaTwitter, FaBehance, FaChevronUp, FaPaperPlane } from 'react-icons/fa';
import { MdLocationOn, MdPhone, MdEmail } from 'react-icons/md';

import logo from "../assets/images/logo.svg"
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-black text-white py-8 md:py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
            <div className="w-11/12 mx-auto ">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
                    {/* Where To Find Us Section */}
                    <div className="order-1">
                        <h3 className="text-lg md:text-xl font-bold mb-6 md:mb-8 text-white font-mono">Where To Find Us</h3>
                        <div className="space-y-4 md:space-y-6">
                            <div className="flex items-start">
                                <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-600 rounded-lg flex items-center justify-center mr-3 md:mr-4 flex-shrink-0">
                                    <MdLocationOn className="text-lg md:text-xl text-white" />
                                </div>
                                <div>
                                    <p className="text-white font-medium text-sm md:text-base">17504 Carlton Cuevas Rd</p>
                                    <p className="text-gray-400 text-sm">Gulfport, MS, 39503</p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-600 rounded-lg flex items-center justify-center mr-3 md:mr-4 flex-shrink-0">
                                    <MdPhone className="text-lg md:text-xl text-white" />
                                </div>
                                <div>
                                    <p className="text-white font-medium text-sm md:text-base">001123456789</p>
                                    <p className="text-gray-400 text-sm">Mon-fri 8:30am 6:30pm</p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-600 rounded-lg flex items-center justify-center mr-3 md:mr-4 flex-shrink-0">
                                    <MdEmail className="text-lg md:text-xl text-white" />
                                </div>
                                <div>
                                    <p className="text-white font-medium text-sm md:text-base">Info@example.com</p>
                                    <p className="text-gray-400 text-sm">24x7 online support</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Newsletter & Quick Links Section */}
                    <div className="order-2 lg:order-2">
                        {/* Newsletter */}
                        <div className="mb-8 lg:mb-10">
                            <h3 className="text-lg md:text-xl font-bold mb-6 md:mb-8 text-white font-mono">Newsletter</h3>
                            <div className="relative">
                                <input
                                    type="email"
                                    placeholder="Enter Your Email"
                                    className="w-full bg-gray-900 border border-gray-700 text-gray-300 p-3 md:p-4 rounded-lg focus:outline-none focus:border-blue-500 placeholder-gray-500 text-sm md:text-base pr-12"
                                />
                                <button className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 text-blue-500 hover:text-blue-400 transition-colors duration-300">
                                    <FaPaperPlane className="h-4 w-4 md:h-5 md:w-5" />
                                </button>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h3 className="text-lg md:text-xl font-bold mb-6 md:mb-8 text-white font-mono">Quick Links</h3>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 md:gap-x-6 lg:gap-x-8 gap-y-2 md:gap-y-3 text-gray-400 text-sm md:text-base">
                                <div className="space-y-2 md:space-y-3">
                                    <Link to="#" className="hover:text-white transition-colors duration-300 block">Home</Link>
                                    <Link to="#" className="hover:text-white transition-colors duration-300 block">About us</Link>
                                    <Link to="#" className="hover:text-white transition-colors duration-300 block">Team Single</Link>
                                </div>
                                <div className="space-y-2 md:space-y-3">
                                    <Link to="#" className="hover:text-white transition-colors duration-300 block">Service</Link>
                                    <Link to="#" className="hover:text-white transition-colors duration-300 block">Blog</Link>
                                    <Link to="#" className="hover:text-white transition-colors duration-300 block">Blog Single</Link>
                                </div>
                                <div className="space-y-2 md:space-y-3 col-span-2 md:col-span-1">
                                    <Link to="#" className="hover:text-white transition-colors duration-300 block">Team</Link>
                                    <Link to="#" className="hover:text-white transition-colors duration-300 block">Service Single</Link>
                                    <Link to="#" className="hover:text-white transition-colors duration-300 block">Contact</Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Call Center Section */}
                    <div className="order-3 lg:order-3">
                        <h3 className="text-lg md:text-xl font-bold mb-6 md:mb-8 text-white font-mono">Call Center</h3>
                        <div className="mb-6 md:mb-8">
                            <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-blue-500 mb-2">1-800-555-500</p>
                            <p className="text-gray-400 text-sm md:text-base">and get a free estimate</p>
                        </div>

                        <div className="flex flex-wrap gap-3 md:gap-4">
                            <Link to="#" className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full border border-gray-600 text-gray-400 hover:bg-blue-500 hover:text-white hover:border-blue-500 transition-all duration-300">
                                <FaFacebookF className="text-sm md:text-base" />
                            </Link>
                            <Link to="#" className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full border border-gray-600 text-gray-400 hover:bg-blue-500 hover:text-white hover:border-blue-500 transition-all duration-300">
                                <FaDribbble className="text-sm md:text-base" />
                            </Link>
                            <Link to="#" className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full border border-gray-600 text-gray-400 hover:bg-blue-500 hover:text-white hover:border-blue-500 transition-all duration-300">
                                <FaTwitter className="text-sm md:text-base" />
                            </Link>
                            <Link to="#" className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full border border-gray-600 text-gray-400 hover:bg-blue-500 hover:text-white hover:border-blue-500 transition-all duration-300">
                                <FaBehance className="text-sm md:text-base" />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Footer Bottom */}
                <div className="mt-12 md:mt-16 pt-6 md:pt-8 border-t border-gray-800">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
                        <div className="flex items-center">
                            <div className="flex items-center space-x-2 w-1/2 md:w-2/3 lg:w-full">
                               
                                <img src={logo} alt="" />
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row items-end sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 self-end sm:self-center">
                            <p className="text-gray-400 text-xs md:text-sm text-right">
                                Develop and design by <span className="text-blue-400">Potenza Global Solutions</span>
                            </p>
                            <a href="#top" className="w-10 h-10 bg-blue-500 text-white flex items-center justify-center rounded-full hover:bg-blue-600 transition-colors duration-300 flex-shrink-0">
                                <FaChevronUp className="text-sm" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;