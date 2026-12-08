import React from 'react';

export const AmbientGlow: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Static atmospheric champagne/gold top wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(680px circle at 50% 24%, rgba(212, 175, 55, 0.075), rgba(247, 226, 156, 0.03) 38%, transparent 72%)',
        }}
      />
      {/* Static atmospheric warm gold flanks */}
      <div className="absolute -left-40 top-1/4 h-[520px] w-[520px] rounded-full bg-[#D4AF37]/8 blur-[150px]" />
      <div className="absolute -right-40 top-1/2 h-[540px] w-[540px] rounded-full bg-[#9A6E14]/10 blur-[160px]" />
    </div>
  );
};
