import React from 'react';

export function BrandLogo({ variant = 'light', className = '' }) {
  const isLightText = variant === 'dark-bg';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Geometric monogram recreating the MM Bituminous Navy + Crimson + Highway Amber mark */}
      <svg
        width="40"
        height="30"
        viewBox="0 0 80 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        {/* Left Navy M */}
        <path
          d="M4 50V10H16L25 32L34 10H45V50H35V28L27 46H22L14 28V50H4Z"
          fill={isLightText ? '#1D62B8' : '#0B3C78'}
        />
        {/* Right Crimson M */}
        <path
          d="M36 50V10H47L56 32L65 10H76V50H66V28L58 46H53L45 28V50H36Z"
          fill="#C41E22"
        />
        {/* Curved Asphalt Highway cutting across */}
        <path
          d="M2 53C22 33 48 21 79 18L79 26C52 29 29 40 12 56L2 53Z"
          fill={isLightText ? '#2D343E' : '#4B5563'}
          stroke={isLightText ? '#0E1116' : '#FFFFFF'}
          strokeWidth="1.8"
        />
        {/* Highway edge markings */}
        <path
          d="M6 53.5C25 35 49 23.5 78 20"
          stroke="#E5E7EB"
          strokeWidth="0.9"
          strokeOpacity="0.85"
        />
        {/* Yellow dashed centerline */}
        <path
          d="M9 54.5C27 37 51 25.5 78 22.5"
          stroke="#F2B705"
          strokeWidth="1.8"
          strokeDasharray="4.5 3.5"
        />
      </svg>

      <div className="leading-none">
        <div
          className={`font-display font-bold tracking-[0.06em] text-[15px] ${
            isLightText ? 'text-white' : 'text-[#0B3C78]'
          }`}
        >
          MM BITUMINOUS
        </div>
        <div
          className={`font-mono-tech text-[9.5px] tracking-[0.22em] uppercase mt-1 ${
            isLightText ? 'text-white/55' : 'text-[#525D6C]'
          }`}
        >
          MM Emulsion
        </div>
      </div>
    </div>
  );
}
