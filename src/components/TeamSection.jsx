import React from "react";
import team1 from "../assets/images/team1 (1).jpg"
import { GiTwirlyFlower } from "react-icons/gi";

const TeamSection = () => {
  return (
    <section className=" bg-black text-white ">
      <div className="mx-auto w-11/12  py-16 md:py-20 px-4 sm:px-6 ">
        <div className="flex justify-between items-center flex-col lg:flex-row lg:gap-10">
          {/* Left Content */}
          <div className="w-full lg:w-1/2">
          <div className="flex items-center justify-center lg:justify-start  p-3">
                                  <GiTwirlyFlower className="text-blue-500 w-5 h-5" />
                                  <h1 className="text-blue-500 text-center lg:text-left text-sm sm:text-md font-bold ml-2 tracking-wider uppercase">
                                     Our Staff
                                  </h1>
                              </div>
            <h2 className="font-mono text-3xl sm:text-4xl lg:text-6xl text-white font-bold lg:leading-[4rem] mb-7 text-center lg:text-left">
              Our team is friendly, talkative, and fully reliable.
            </h2>
            <p className="text-lg text-white mb-16 text-center lg:text-left">
              We all carry a lot of baggage, thanks to our upbringing. The majority of people carry with them, an entire series of self-limiting beliefs.
            </p>
            <button className="cursor-pointer py-3 px-8 w-60 bg-indigo-600 text-white text-base font-semibold transition-all duration-500 block text-center rounded-full hover:bg-indigo-700 mx-auto lg:mx-0">
              Join our team
            </button>
          </div>

          {/* Right Content - Team Images */}
          <div className="w-full lg:w-1/2 lg:mt-0 md:mt-40 mt-16 max-lg:max-w-2xl">
            <div className="grid grid-cols-1 min-[450px]:grid-cols-2 md:grid-cols-2 gap-10">
              
              <img
                src={team1}
                alt="Team"
                className="  rounded-2xl object-cover mx-auto min-[450px]:ml-0 md:mx-auto"
              />
              <img
                src={team1}
                alt="Team"
                className=" rounded-2xl object-cover md:mt-20 mx-auto min-[450px]:mr-0 md:ml-0"
              />
            
              <img
                src={team1}
                alt="Team"
                className=" rounded-2xl object-cover md:-mt-20 mx-auto min-[450px]:mr-0 md:mx-auto"
              />
              <img
                src={team1}
                alt="Team"
                className=" rounded-2xl object-cover mx-auto min-[450px]:ml-0 md:mr-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
