import React from 'react';

interface CustomMarkerProps {
  active?: boolean;
}

const CustomMarker: React.FC<CustomMarkerProps> = ({ active = false }) => {
  const gradientId = `markerGradient-${active ? 'active' : 'inactive'}`;
  
  return (
    <div className="relative cursor-pointer transition-transform duration-300 hover:scale-110" style={{ width: '52px', height: '68px', transform: 'translate(-50%, -100%)' }}>
      <svg
        width="52"
        height="68"
        viewBox="0 0 52 68"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={gradientId} x1="26" y1="0" x2="26" y2="52" gradientUnits="userSpaceOnUse">
            <stop stopColor={active ? "#4ade80" : "#2a2a35"} />
            <stop offset="1" stopColor={active ? "#22c55e" : "#1a1a22"} />
          </linearGradient>
          <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#000" floodOpacity="0.4" />
          </filter>
        </defs>

        {/* Pointer */}
        <path d="M26 68L18 48H34L26 68Z" fill={active ? "#22c55e" : "#1f1f28"} />
        <path d="M19 48L26 64L33 48" stroke={active ? "#86efac" : "#3a3a45"} strokeWidth="1" fill="none" />

        {/* Main body */}
        <g filter="url(#shadow)">
          <rect x="4" y="4" width="44" height="44" rx="14" fill={`url(#${gradientId})`} />
          <rect x="4.5" y="4.5" width="43" height="43" rx="13.5" stroke={active ? "#86efac" : "#3a3a45"} strokeWidth="1" fill="none" />
        </g>

        {/* Tire icon */}
        <g transform="translate(26, 26)">
          <circle r="12" stroke={active ? "#f0fdf4" : "#e5e5e5"} strokeWidth="2.5" fill="none" />
          <circle r="4" fill={active ? "#f0fdf4" : "#e5e5e5"} />
          <g stroke={active ? "#f0fdf4" : "#e5e5e5"} strokeWidth="2" strokeLinecap="round">
            <line x1="0" y1="-6" x2="0" y2="-10" />
            <line x1="0" y1="6" x2="0" y2="10" />
            <line x1="-6" y1="0" x2="-10" y2="0" />
            <line x1="6" y1="0" x2="10" y2="0" />
          </g>
          <g stroke={active ? "#f0fdf4" : "#e5e5e5"} strokeWidth="1.5" strokeLinecap="round" opacity="0.7">
            <line x1="-4.2" y1="-4.2" x2="-7.8" y2="-7.8" />
            <line x1="4.2" y1="-4.2" x2="7.8" y2="-7.8" />
            <line x1="-4.2" y1="4.2" x2="-7.8" y2="7.8" />
            <line x1="4.2" y1="4.2" x2="7.8" y2="7.8" />
          </g>
        </g>

        {/* Glass effect */}
        <rect x="8" y="8" width="36" height="18" rx="10" fill="white" opacity="0.08" />
      </svg>
    </div>
  );
};

export default CustomMarker;
