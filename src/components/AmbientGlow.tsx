import React from 'react';

export const AmbientGlow: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(900px circle at 65% 8%, rgba(212, 175, 55, 0.065), rgba(247, 226, 156, 0.02) 42%, transparent 72%)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(760px circle at 15% 58%, rgba(154, 110, 20, 0.045), transparent 68%)',
        }}
      />
    </div>
  );
};
