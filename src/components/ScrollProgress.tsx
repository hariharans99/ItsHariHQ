import React from 'react';
import { useScrollProgress } from '../hooks/useScrollProgress';

export const ScrollProgress: React.FC = () => {
  const progress = useScrollProgress();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 right-0 left-0 z-[60] h-[3px] bg-white/5"
    >
      <div
        className="h-full origin-left bg-gradient-to-r from-[#9A6E14] via-[#D4AF37] to-[#F7E29C] shadow-[0_0_16px_rgba(212,175,55,0.85)] transition-transform duration-75"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
};
