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
            className="absolute -inset-1 rounded-xl bg-gradient-to-tr from-[#F7E29C]/35 via-[#D4AF37]/30 to-[#9A6E14]/35 blur-md opacity-65 group-hover:opacity-100 transition-opacity duration-500"
          />
        )}
        <svg
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
          className="relative h-full w-full drop-shadow-[0_0_14px_rgba(212,175,55,0.42)]"
        >
          <defs>
            <linearGradient id="hqGoldBorder" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F7E29C" />
              <stop offset="50%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#9A6E14" />
            </linearGradient>
            <linearGradient id="hqGoldBg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#141311" />
              <stop offset="100%" stopColor="#050505" />
            </linearGradient>
          </defs>
          <polygon
            points="32,3 58,17 58,47 32,61 6,47 6,17"
            fill="url(#hqGoldBg)"
            stroke="url(#hqGoldBorder)"
            strokeWidth="2.5"
          />
          <polygon
            points="32,10 52,21 52,43 32,54 12,43 12,21"
            fill="none"
            stroke="#D4AF37"
            strokeOpacity="0.3"
            strokeWidth="1"
          />
          <path
            d="M17 22V42M28 22V42M17 32H28"
            stroke="#FAFAFA"
            strokeWidth="3.2"
            strokeLinecap="square"
          />
          <circle
            cx="40.5"
            cy="32"
            r="7.5"
            stroke="url(#hqGoldBorder)"
            strokeWidth="3"
          />
          <path
            d="M42.5 34.5L47.5 41.5"
            stroke="#F7E29C"
            strokeWidth="3.2"
            strokeLinecap="square"
          />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-[0.16em] text-white ${titleSizes[size]}`}
        >
          HARI{' '}
          <span className="text-gold-gradient">
            HQ
          </span>
        </span>
        {showTagline && (
          <span className="font-mono-hud mt-1 text-[10px] tracking-[0.26em] text-zinc-400 uppercase">
            CREATE. PLAY. EXPLORE.
          </span>
        )}
      </div>
    </div>
  );
};
