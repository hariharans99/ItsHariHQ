import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  animated?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showTagline = false,
  animated = false,
}) => {
  const iconSizes = {
    sm: 'h-8 w-8',
    md: 'h-10 w-10',
    lg: 'h-14 w-14',
  };

  const titleSizes = {
    sm: 'text-base',
    md: 'text-xl',
    lg: 'text-2xl sm:text-3xl',
  };

  return (
    <div className="inline-flex items-center gap-3 select-none group">
      <div className={`relative shrink-0 ${iconSizes[size]}`}>
        {animated && (
          <span
            aria-hidden="true"
            className="absolute -inset-1 rounded-xl bg-gradient-to-tr from-blue-500/40 via-purple-500/40 to-fuchsia-500/40 blur-md opacity-70 group-hover:opacity-100 transition-opacity duration-500"
          />
        )}
        <svg
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
          className="relative h-full w-full drop-shadow-[0_0_14px_rgba(168,85,247,0.45)]"
        >
          <defs>
            <linearGradient id="crestBorder" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="50%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>
            <linearGradient id="crestBg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#12152a" />
              <stop offset="100%" stopColor="#07070f" />
            </linearGradient>
          </defs>
          <polygon
            points="32,3 58,17 58,47 32,61 6,47 6,17"
            fill="url(#crestBg)"
            stroke="url(#crestBorder)"
            strokeWidth="2.5"
          />
          <polygon
            points="32,10 52,21 52,43 32,54 12,43 12,21"
            fill="none"
            stroke="#3b82f6"
            strokeOpacity="0.28"
            strokeWidth="1"
          />
          <path
            d="M17 24H30M23.5 24V42M33 42V24L45 42V24"
            stroke="#ffffff"
            strokeWidth="3.2"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <circle cx="49" cy="18" r="3" fill="#00d4ff" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-[0.14em] text-white ${titleSizes[size]}`}
        >
          TN29
          <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
            LIVE
          </span>
        </span>
        {showTagline && (
          <span className="font-mono-hud mt-1 text-[10px] tracking-[0.26em] text-slate-400 uppercase">
            PLAY. STREAM. CONQUER.
          </span>
        )}
      </div>
    </div>
  );
};
