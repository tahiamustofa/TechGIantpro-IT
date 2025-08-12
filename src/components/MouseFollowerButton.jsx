import React, { useRef, useState } from "react";

const MouseFollowerButton = () => {
  const btnRef = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = btnRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPos({ x, y });
  };

  const handleMouseLeave = () => {
    setPos({ x: 0, y: 0 });
  };

  return (
    <div
      ref={btnRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-40 h-40 md:w-60 md:h-60 rounded-full  cursor-pointer flex flex-col items-center justify-center select-none  duration-300 overflow-hidden"
      style={{
        background:
          "",
        backdropFilter: "blur(8px)",
      }}
    >
      {/* Text */}
      <span
        className="text-white uppercase font-semibold tracking-widest text-base md:text-lg z-20"
        style={{ letterSpacing: "0.25em" }}
      >
        Get A Quote
      </span>

      {/* Arrow */}
      <div className="absolute bottom-8 z-20">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>

      {/* Mouse Follower Circle */}
      <span
        className="absolute w-42 h-42 rounded-full border border-white/30 pointer-events-none"
        style={{
          transform: `translate(calc(${pos.x * 0.25}px), calc(${pos.y * 0.25}px))`,
          transition: "transform 0.15s ease-out",
          filter: "blur(1px)",
          mixBlendMode: "screen",
        }}
      />
           <span
        className="absolute w-44 h-44 rounded-full border border-white/30 pointer-events-none"
        style={{
          transform: `translate(calc(${pos.x * 0.25}px), calc(${pos.y * 0.25}px))`,
          transition: "transform 0.15s ease-out",
          filter: "blur(1px)",
          mixBlendMode: "screen",
        }}
      />

      {/* Outer subtle pulse ring on hover */}
      <span
        className="absolute inset-0 rounded-full border border-white opacity-0 group-hover:opacity-100 transition-opacity duration-700 animate-pulse pointer-events-none"
        style={{ mixBlendMode: "screen" }}
      />
    </div>
  );
};

export default MouseFollowerButton;
