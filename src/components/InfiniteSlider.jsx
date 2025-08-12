import React from 'react';
const InfiniteSlider = () => {
  const items = [
    { icon: "🎨", text: "UI/UX Design" },
    { icon: "💻", text: "Web Development" },
    { icon: "📱", text: "App Developer" },
    { icon: "🔧", text: "ISO Developer" },
    { icon: "🚀", text: "Digital Marketing" },
    { icon: "⚡", text: "Performance" },
    { icon: "🛡️", text: "Security" },
    { icon: "📊", text: "Analytics" }
  ];

  const sliderStyles = `
    @keyframes infiniteScroll {
      0% { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }

    .slider-wrapper {
      position: relative;
      overflow: hidden;
      width: 100%;
      background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #0a0a0a 100%);
    }

    .top-line {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 2px;
      background: #00ccff;
      box-shadow: 
        0 0 10px #00ccff,
        0 0 20px #00ccff,
        0 0 40px #00ccff;
      z-index: 2;
    }

    .bottom-line {
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 2px;
      background: #0066ff;
      box-shadow: 
        0 0 10px #0066ff,
        0 0 20px #0066ff,
        0 0 40px #0066ff;
      z-index: 2;
    }

    .slider-track {
      display: flex;
      animation: infiniteScroll 15s linear infinite;
      padding: 20px 0;
    }

    .slider-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 16px 32px;
      margin: 0 16px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 50px;
      white-space: nowrap;
      backdrop-filter: blur(10px);
      transition: all 0.3s ease;
      min-width: 410px;
      justify-content: center;
    }

    .slider-item:hover {
      background: rgba(33, 150, 243, 0.15);
      border-color: rgba(33, 150, 243, 0.3);
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(33, 150, 243, 0.2);
    }

    .item-icon {
      filter: drop-shadow(0 0 8px rgba(33, 150, 243, 0.5));
    }

    .item-text {
      color: #ffffff;
      text-shadow: 0 0 10px rgba(255, 255, 255, 0.3);
    }

    .fade-edges {
      position: absolute;
      top: 0;
      bottom: 0;
      width: 100px;
      z-index: 1;
      pointer-events: none;
    }

    .fade-left {
      left: 0;
      background: linear-gradient(to right, #000000, transparent);
    }

    .fade-right {
      right: 0;
      background: linear-gradient(to left, #000000, transparent);
    }

    /* Responsive Styles */
    @media (max-width: 1024px) { /* Tablet */
      .slider-item {
        min-width: 280px;
        padding: 12px 24px;
        margin: 0 12px;
      }
      .item-icon {
        font-size: 1.5rem; /* smaller icon */
      }
      .item-text {
        font-size: 1.5rem;
      }
      .slider-track {
        animation-duration: 20s; /* slower on tablet */
      }
    }

    @media (max-width: 640px) { /* Mobile */
      .slider-item {
        min-width: 200px;
        padding: 10px 16px;
        margin: 0 8px;
        gap: 8px;
      }
      .item-icon {
        font-size: 1.25rem;
      }
      .item-text {
        font-size: 1.1rem;
      }
      .slider-track {
        animation-duration: 25s; /* even slower on mobile */
      }
    }
  `;

  return (
    <div className="bg-black flex items-center justify-center p-4">
      <style>{sliderStyles}</style>
      <div className="w-full max-w-full">
        <div className="slider-wrapper">
          <div className="top-line"></div>
          <div className="fade-edges fade-left"></div>
          <div className="fade-edges fade-right"></div>
          <div className="slider-track">
            {[...items, ...items, ...items].map((item, index) => (
              <div key={index} className="slider-item">
                <span className="item-icon lg:text-xl">{item.icon}</span>
                <span className="item-text font-bold lg:text-3xl">{item.text}</span>
              </div>
            ))}
          </div>
          <div className="bottom-line"></div>
        </div>
      </div>
    </div>
  );
};

export default InfiniteSlider;
