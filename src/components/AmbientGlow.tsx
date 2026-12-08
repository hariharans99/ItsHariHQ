import React, { useEffect, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

export const AmbientGlow: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const [pos, setPos] = useState({ x: 50, y: 30 });

  useEffect(() => {
    if (reducedMotion) return;

    let rafId = 0;
    let targetX = 50;
    let targetY = 30;
    let currentX = 50;
    let currentY = 30;

    const onMove = (e: PointerEvent) => {
      targetX = (e.clientX / window.innerWidth) * 100;
      targetY = (e.clientY / window.innerHeight) * 100;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      setPos({ x: currentX, y: currentY });
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Interactive champagne-gold radial cursor spotlight */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(640px circle at ${pos.x}% ${pos.y}%, rgba(212, 175, 55, 0.1), rgba(247, 226, 156, 0.04) 36%, transparent 72%)`,
        }}
      />
      {/* Static atmospheric warm gold flanks */}
      <div className="absolute -left-40 top-1/4 h-[520px] w-[520px] rounded-full bg-[#D4AF37]/8 blur-[150px]" />
      <div className="absolute -right-40 top-1/2 h-[540px] w-[540px] rounded-full bg-[#9A6E14]/10 blur-[160px]" />
    </div>
  );
};
