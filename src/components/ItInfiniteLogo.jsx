import React from 'react';
import { GiTwirlyFlower } from "react-icons/gi";

const ItInfiniteLogo = () => {
  return (
    <div className="flex items-center p-3 font-mono">
      {/* Logo image or SVG can go here. For now, a placeholder div is used. */}
      {/* You would replace this with the actual SVG code for the logo. */}
      <div className="relative ">
        {/* Replace this with your SVG or image component */}
      <GiTwirlyFlower className='text-blue-500 w-5 h-5' />
      </div>
      
      {/* ITINFINITE Text */}
      <h1 className="text-blue-500 text-md font-sans font-bold ml-2 tracking-wider">
        ITINFINITE
      </h1>
    </div>
  );
};

export default ItInfiniteLogo;