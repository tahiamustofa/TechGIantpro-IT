import React from 'react';
import { GiTwirlyFlower } from "react-icons/gi";

const ContactForm = () => {
  return (
    <div className="bg-black text-white p-8 sm:p-12 lg:p-24 flex flex-col lg:flex-row gap-12">
      
      {/* Left Section */}
      <div className="flex-1 space-y-8 ">
        <div>
          <div className="flex items-center p-3">
            <GiTwirlyFlower className="text-blue-500 w-5 h-5" />
            <h1 className="text-blue-500 text-sm sm:text-md font-bold ml-2 tracking-wider uppercase">
              CONTACT US
            </h1>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight font-mono">
            Need Assistance?<br />
            Please Fill The<br />
            Form
          </h1>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-8 space-y-6 sm:space-y-0">
          {/* Phone */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-black">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.293 1.147a1 1 0 00-.487.842v1.373a1 1 0 00.49.868l2.977 1.71a1 1 0 001.026-.145l4.168-3.57a1 1 0 00.177-1.127l-.023-.04a1 1 0 00-1.077-.367l-2.215.739a1 1 0 00-.651.983V16a1 1 0 001 1h4a1 1 0 001-1v-2.222a1 1 0 00-.327-.723l-3.32-3.32a1 1 0 00-1.414 0L10.5 13.5l-3.5-3.5a1 1 0 00-1.414 0L4.5 12.5l-1.414-1.414a1 1 0 010-1.414l3.5-3.5a1 1 0 011.414 0L10.5 8.5l3.5-3.5a1 1 0 011.414 0L18.5 7.5l-1.414 1.414a1 1 0 01-1.414 0L13.5 6.5l-3.5 3.5a1 1 0 01-1.414 0L5.5 5.5a1 1 0 010-1.414L7.5 2.5a1 1 0 011.414 0L11.5 5.5a1 1 0 001.414 0l3.5-3.5a1 1 0 011.414 0L20.5 5.5a1 1 0 010 1.414L17.5 10.5a1 1 0 01-1.414 0z" />
              </svg>
            </div>
            <div>
              <p className="font-semibold">001123456789</p>
              <p className="text-sm text-gray-400">Mon-Fri 8:30am 6:30pm</p>
            </div>
          </div>
          
          {/* Email */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-black">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <p className="font-semibold">Info@example.com</p>
              <p className="text-sm text-gray-400">24x7 online-support</p>
            </div>
          </div>
        </div>

        {/* How We Works */}
        <div className="mt-8">
          <h2 className="text-2xl font-bold mb-4 font-mono">How We Works?</h2>
          <div className="grid grid-cols-2 gap-y-4">
            <div className="flex items-center space-x-4">
              <span className="text-xl font-bold">01</span>
              <p>Let us know your need</p>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-xl font-bold">02</span>
              <p>Meet the team</p>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-xl font-bold">03</span>
              <p>Find Your Ideal Infinite</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Section (Form) */}
      <div className="flex-1 bg-black border border-gray-800 rounded-lg p-6 sm:p-8">
        <h2 className="text-2xl font-bold mb-6">Please Fill In The Information Below</h2>
        
        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" placeholder="Name" className="bg-black border border-gray-700 p-3 rounded-lg" />
            <input type="email" placeholder="Email" className="bg-black border border-gray-700 p-3 rounded-lg" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" placeholder="Phone" className="bg-black border border-gray-700 p-3 rounded-lg" />
            <input type="text" placeholder="Subject" className="bg-black border border-gray-700 p-3 rounded-lg" />
          </div>
          <input type="text" placeholder="Company / Organization about*" className="w-full bg-black border border-gray-700 p-3 rounded-lg" />
          <textarea placeholder="Describe your message*" rows="4" className="w-full bg-black border border-gray-700 p-3 rounded-lg"></textarea>
          
          <div className="flex justify-center mt-8">
            <button
              type="submit"
              className="bg-blue-600 text-white p-4 rounded-full text-lg font-bold flex items-center justify-center space-x-2 transition-transform transform hover:scale-105"
            >
              <span>Send Message</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;
