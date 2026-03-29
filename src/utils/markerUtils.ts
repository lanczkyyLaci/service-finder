export const getCustomMarkerIcon = (active: boolean = false, isDarkMode: boolean = true) => {
  // Dark mode: Greenish, Light mode: Bluish
  const primaryColor = isDarkMode ? "#22c55e" : "#3d64ff";
  const lightColor = isDarkMode ? "#4ade80" : "#66b3ff";
  const darkColor = isDarkMode ? "#166534" : "#0052a3";
  
  const size = active ? "active" : "normal";
  const theme = isDarkMode ? "dark" : "light";
  
  const svg = `
    <svg width="60" height="80" viewBox="-6 -14 60 80" fill="none" xmlns="http://www.w3.org/2000/svg" style="overflow: visible;">
      <style>
        @keyframes bounce-in {
          0% { transform: scale(0.3); opacity: 0; }
          50% { transform: scale(1.05); opacity: 1; }
          70% { transform: scale(0.9); }
          100% { transform: scale(1); }
        }
        .marker-body {
          transform-origin: 24px 64px;
        }
        .marker-active {
          transform-origin: 24px 64px;
          animation: bounce-in 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }
      </style>
      <defs>
        <linearGradient id="pinGrad-${size}-${theme}" x1="24" y1="0" x2="24" y2="48" gradientUnits="userSpaceOnUse">
          <stop stop-color="${active ? lightColor : primaryColor}" />
          <stop offset="1" stop-color="${active ? primaryColor : darkColor}" />
        </linearGradient>
        <filter id="pinShadow-${size}" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#000" flood-opacity="0.35" />
        </filter>
      </defs>
      <g class="${active ? 'marker-active' : 'marker-body'}">
        <g filter="url(#pinShadow-${size})">
          <path
            d="M24 62 C24 62 4 36 4 22 C4 10.954 12.954 2 24 2 C35.046 2 44 10.954 44 22 C44 36 24 62 24 62Z"
            fill="url(#pinGrad-${size}-${theme})"
          />
          <path
            d="M24 62 C24 62 4 36 4 22 C4 10.954 12.954 2 24 2 C35.046 2 44 10.954 44 22 C44 36 24 62 24 62Z"
            stroke="${active ? lightColor : darkColor}"
            stroke-width="1.5"
            fill="none"
          />
        </g>
        <circle cx="24" cy="22" r="14" fill="white" />
        <circle
          cx="24"
          cy="22"
          r="14"
          stroke="${active ? lightColor : "#e2e8f0"}"
          stroke-width="1"
          fill="none"
        />
        <text
          x="24"
          y="28"
          text-anchor="middle"
          font-size="18"
          font-weight="bold"
          font-family="Arial, sans-serif"
          fill="${active ? lightColor : primaryColor}"
        >S</text>
        <ellipse cx="24" cy="12" rx="12" ry="6" fill="white" opacity="0.2" />
      </g>
    </svg>
  `.trim().replace(/\n/g, "").replace(/"/g, "'");

  return {
    url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}#${active ? 'active-' + Date.now() : 'normal-' + theme}`,
    scaledSize: active ? { width: 60, height: 80 } : { width: 36, height: 48 },
    anchor: active ? { x: 30, y: 78 } : { x: 18, y: 48 },
  } as google.maps.Icon;
};

export const getUserMarkerIcon = () => {
  const size = 32;
  const svg = `
    <svg 
      width="${size}" 
      height="${size + size * 0.25}" 
      viewBox="0 0 40 50" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="orangeGradient" x1="20" y1="0" x2="20" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FB923C" />
          <stop offset="100%" stop-color="#EA580C" />
        </linearGradient>
        <filter id="markerShadow" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#000" flood-opacity="0.3" />
        </filter>
      </defs>
      <g filter="url(#markerShadow)">
        <path
          d="M20 0C8.954 0 0 8.954 0 20c0 14 20 30 20 30s20-16 20-30C40 8.954 31.046 0 20 0z"
          fill="url(#orangeGradient)"
        />
        <circle cx="20" cy="18" r="12" fill="white" />
      </g>
    </svg>
  `.trim().replace(/\s+/g, " ");

  return {
    url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`,
    scaledSize: { width: size, height: size + size * 0.25 },
    anchor: { x: size / 2, y: size + size * 0.25 },
  } as google.maps.Icon;
};
