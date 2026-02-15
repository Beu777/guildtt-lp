
import React from 'react';

const SectionDivider: React.FC = () => {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 pointer-events-none select-none h-4 flex items-end">
      <svg 
        width="820" 
        height="933" 
        viewBox="0 0 820 933" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
      >
        <path d="M0 928C0 925.239 2.23858 923 5 923H349C351.761 923 354 925.239 354 928C354 930.761 351.761 933 349 933H4.99999C2.23857 933 0 930.761 0 928Z" fill="#9BD120"/>
        <rect x="406" width="414" height="927" fill="url(#paint0_linear_661_36)"/>
        <defs>
          <linearGradient id="paint0_linear_661_36" x1="406" y1="463.5" x2="820" y2="463.5" gradientUnits="userSpaceOnUse">
            <stop/>
            <stop offset="1" stopOpacity="0"/>
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

export default SectionDivider;
