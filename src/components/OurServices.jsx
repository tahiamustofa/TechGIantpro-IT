import React from 'react';
import { GiTwirlyFlower } from "react-icons/gi";
import { VscServerProcess } from "react-icons/vsc";
import { AiFillNotification } from "react-icons/ai";
import { TbDatabaseExport } from "react-icons/tb";
import { TfiWrite } from "react-icons/tfi";
import { BsCalendar4Event } from "react-icons/bs";
import { MdOutlineContentPasteSearch } from "react-icons/md";

const services = [
    {
        id: 1,
        title: 'Process Automation',
        intro: 'There is really no magic to it...There is really no magic to  its really has nothing.Remind yourself of someone you know who died suddenly and the fact that there is no guarantee of tomorrow.',
        desc: 'It must come from the natural product of your desire to achieve something and your belief that you are capable.',
        icon: <VscServerProcess />,
    },
    {
        id: 2,
        title: 'Mobile Platforms',
       intro: 'There is really no magic to it...There is really no magic to  its really has nothing.Remind yourself of someone you know who died suddenly and the fact that there is no guarantee of tomorrow.',
        desc: 'There is really no magic to it and it’s not reserved only for a select few people. As such, success really has nothing.',
        icon: <AiFillNotification />,
    },
    {
        id: 3,
        title: 'Information Security',
        intro: 'There is really no magic to it...There is really no magic to  its really has nothing.Remind yourself of someone you know who died suddenly and the fact that there is no guarantee of tomorrow.',
        desc: 'Remind yourself of someone you know who died suddenly and the fact that there is no guarantee of tomorrow.',
        icon: <TbDatabaseExport />,
    },
    {
        id: 4,
        title: 'Data Synchronization',
       intro: 'There is really no magic to it...There is really no magic to  its really has nothing.Remind yourself of someone you know who died suddenly and the fact that there is no guarantee of tomorrow.',
        desc: 'Remind yourself of someone you know who died suddenly and the fact that there is no guarantee of tomorrow.',
        icon: <TfiWrite />,
    },
    {
        id: 5,
        title: 'Event Processing',
        intro: 'There is really no magic to it...There is really no magic to  its really has nothing.Remind yourself of someone you know who died suddenly and the fact that there is no guarantee of tomorrow.',
        desc: 'There is really no magic to it and it’s not reserved only for a select few people. As such, success really has nothing.',
        icon: <BsCalendar4Event />,
    },
    {
        id: 6,
        title: 'Content Management',
       intro: 'There is really no magic to it...There is really no magic to  its really has nothing.Remind yourself of someone you know who died suddenly and the fact that there is no guarantee of tomorrow.',
        desc: 'There are basically six key areas to higher achievement. Some people will tell you there are four while others.',
        icon: <MdOutlineContentPasteSearch />,
    },
];

export default function OurServices() {
    return (
        <section className="bg-black text-white py-20 ">
            <div className="w-11/12 mx-auto px-6 lg:px-20">
                {/* Header */}
                <div className="mb-14 max-w-4xl">
                   
                                        <div className="flex items-center p-3">
                                            <GiTwirlyFlower className="text-blue-500 w-5 h-5" />
                                            <h1 className="text-blue-500 text-sm sm:text-md font-bold ml-2 tracking-wider uppercase">
                                               Our Services
                                            </h1>
                                        </div>
                    <h2 className="mt-3 text-3xl sm:text-4xl lg:text-6xl font-bold leading-tight font-mono">Digital Marketing Services.</h2>
                    <p className="mt-4 text-gray-400 text-base leading-relaxed">
                        We all know that nothing moves until someone makes a decision. The first action is always in making the decision to proceed. Which most people overlook, we don’t do it intentionally or with malice.
                    </p>
                </div>

                {/* Cards grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                    {services.map((s) => (
                        <div
                            key={s.id}
                            className="border border-gray-800 rounded-lg overflow-hidden group hover:border-blue-500 transition duration-300 bg-black h-72 flex flex-col"
                        >
                            <div className="p-6 flex-1 flex flex-col justify-between relative">
                                {/* Top content */}
                                <div className="transition-transform duration-500 group-hover:-translate-y-20 mb-1">
                                    <div className="text-5xl mb-4">{s.icon}</div>
                                    <h3 className="text-lg font-bold">{s.title}</h3>
                                    <p className="mt-2 text-gray-400 md:text-lg">{s.intro}</p>
                                </div>
                                {/* Hidden bottom content */}
                                <div className="absolute bottom-6 left-6 right-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">

    <div className="relative w-12 h-12 rounded-full flex items-center justify-center">
      {/* Outer circle */}
      <div className="absolute w-12 h-12 border-2 border-blue-400 rounded-full"></div>
      {/* Inner circle */}
      <div className="absolute w-11 h-11 border-2 border-blue-400 rounded-full"></div>
      {/* Solid white arrow */}
      <div className="w-8 h-8">
        <svg
          className="w-full h-full text-white"
          fill="currentColor"
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            d="M10.293 15.707a1 1 0 010-1.414L13.586 11H4a1 1 0 110-2h9.586l-3.293-3.293a1 1 0 111.414-1.414l5 5a1 1 0 010 1.414l-5 5a1 1 0 01-1.414 0z"
            clipRule="evenodd"
          ></path>
        </svg>
      </div>
    </div>


                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
