import React, { useId } from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showTagline = false,
}) => {
  const uid = useId().replace(/:/g, '');
  const borderGradId = `hqGoldBorder-${uid}`;
  const bgGradId = `hqGoldBg-${uid}`;

  const iconSizes = {
    sm: 'h-9 w-9',
    md: 'h-10 w-10',
    lg: 'h-12 w-12',
  };

  const titleSizes = {
    sm: 'text-lg sm:text-[19px]',
    md: 'text-xl',
    lg: 'text-2xl',
  };

  return (
    <div className="inline-flex items-center gap-3 select-none group">
      <div className={`relative shrink-0 ${iconSizes[size]}`}>
        <svg
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
          className="relative h-full w-full"
        >
          <defs>
            <linearGradient
              id={borderGradId}
              x1="6"
              y1="6"
              x2="58"
              y2="58"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#F7E29C" />
              <stop offset="50%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#9A6E14" />
            </linearGradient>
            <linearGradient
              id={bgGradId}
              x1="0"
              y1="0"
              x2="64"
              y2="64"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#141311" />
              <stop offset="100%" stopColor="#070708" />
            </linearGradient>
          </defs>
          <polygon
            points="32,3 58,17 58,47 32,61 6,47 6,17"
            fill={`url(#${bgGradId})`}
            stroke={`url(#${borderGradId})`}
            strokeWidth="2.5"
          />
          <polygon
            points="32,10 52,21 52,43 32,54 12,43 12,21"
            fill="none"
            stroke="#D4AF37"
            strokeOpacity="0.28"
            strokeWidth="1"
          />
          <path
            d="M17 22V42M28 22V42M17 32H28"
            stroke="#F5F5F4"
            strokeWidth="3.2"
            strokeLinecap="square"
          />
          <circle
            cx="40.5"
            cy="32"
            r="7.5"
            stroke={`url(#${borderGradId})`}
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
          className={`font-display font-bold tracking-tight text-white ${titleSizes[size]}`}
        >
          HARI <span className="text-gold-gradient">HQ</span>
        </span>
        {showTagline && (
          <span className="mt-1.5 text-sm font-medium text-zinc-400">
            Create · Play · Explore
          </span>
        )}
      </div>
    </div>
  );
};
