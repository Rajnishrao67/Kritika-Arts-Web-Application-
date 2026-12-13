"use client";

interface DiyaIllustrationProps {
  lit: boolean;
  className?: string;
}

export function DiyaIllustration({ lit, className = "" }: DiyaIllustrationProps) {
  return (
    <svg
      viewBox="0 0 120 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Soft warm halo when lit */}
      {lit && (
        <circle
          cx="60"
          cy="34"
          r="30"
          fill="url(#diyaHalo)"
        />
      )}

      {/* Cotton wick */}
      <path
        d="M59 48 C59 42, 60 39, 60 36"
        stroke="#2A1810"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Animated flame */}
      {lit ? (
        <g className="diya-flame-active">
          <path
            d="M60 12 C67 22, 70 31, 66 38 C64 41.5, 56 41.5, 54 38 C50 31, 53 22, 60 12 Z"
            fill="#E09F3E"
          />
          <path
            d="M60 20 C64 27, 65 33, 62.5 37 C61.2 38.8, 58.8 38.8, 57.5 37 C55 33, 56 27, 60 20 Z"
            fill="#FFF2C2"
          />
        </g>
      ) : (
        <circle cx="60" cy="35" r="2" fill="#5C493E" opacity="0.55" />
      )}

      {/* Brass diya bowl */}
      <path
        d="M22 52 C28 73, 43 81, 60 81 C77 81, 92 73, 98 52 C82 55, 71 49, 60 47 C49 49, 38 55, 22 52 Z"
        fill="#B8923F"
        stroke="#7A5C1B"
        strokeWidth="1.5"
      />
      {/* Oil surface rim */}
      <ellipse
        cx="60"
        cy="52"
        rx="28"
        ry="5.5"
        fill={lit ? "#D7A94E" : "#9E7B2F"}
        stroke="#7A5C1B"
        strokeWidth="1.2"
      />
      {/* Carved pedestal base */}
      <path
        d="M46 81 L74 81 L79 90 C79 92, 41 92, 41 90 Z"
        fill="#9C7A2E"
        stroke="#7A5C1B"
        strokeWidth="1.4"
      />
      <rect x="34" y="90" width="52" height="5" rx="2.5" fill="#7A5C1B" />

      <defs>
        <radialGradient id="diyaHalo" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(60 34) rotate(90) scale(30)">
          <stop stopColor="#E6A93B" stopOpacity="0.48" />
          <stop offset="0.6" stopColor="#D68B28" stopOpacity="0.16" />
          <stop offset="1" stopColor="#D68B28" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}
