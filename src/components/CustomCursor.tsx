import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

const LERP_FACTOR = 0.22;
const CONVERGE_EPSILON = 0.05;

function formatGlowBackground(x: number, y: number): string {
  return `radial-gradient(520px circle at ${x.toFixed(1)}px ${y.toFixed(1)}px, rgba(247, 226, 156, 0.11), rgba(212, 175, 55, 0.055) 38%, transparent 72%)`;
}

export const CustomCursor: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const spotlightRef = useRef<HTMLDivElement>(null);
  const [finePointer, setFinePointer] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(pointer: fine)').matches;
  });

  const enabled = !reducedMotion && finePointer;

  const stateRef = useRef({
    targetX: -100,
    targetY: -100,
    currentX: -100,
    currentY: -100,
    hasMoved: false,
    visible: false,
    dirty: false,
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(pointer: fine)');
    const onChange = (event: MediaQueryListEvent) => {
      setFinePointer(event.matches);
    };
    setFinePointer(mediaQuery.matches);
    mediaQuery.addEventListener('change', onChange);
    return () => mediaQuery.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') {
      return;
    }

    let rafId = 0;

    const applySpotlight = (x: number, y: number) => {
      const spotlight = spotlightRef.current;
      if (!spotlight) return;
      spotlight.style.background = formatGlowBackground(x, y);
      spotlight.dataset.cursorX = x.toFixed(1);
      spotlight.dataset.cursorY = y.toFixed(1);
    };

    const applyVisibility = (visible: boolean) => {
      if (stateRef.current.visible === visible) return;
      stateRef.current.visible = visible;
      if (spotlightRef.current) {
        spotlightRef.current.style.opacity = visible ? '1' : '0';
      }
    };

    const loop = () => {
      rafId = 0;
      const s = stateRef.current;
      if (!s.hasMoved || !s.dirty) return;

      const dx = s.targetX - s.currentX;
      const dy = s.targetY - s.currentY;

      if (Math.abs(dx) < CONVERGE_EPSILON && Math.abs(dy) < CONVERGE_EPSILON) {
        s.currentX = s.targetX;
        s.currentY = s.targetY;
        applySpotlight(s.currentX, s.currentY);
        s.dirty = false;
        return;
      }

      s.currentX += dx * LERP_FACTOR;
      s.currentY += dy * LERP_FACTOR;
      applySpotlight(s.currentX, s.currentY);
      rafId = window.requestAnimationFrame(loop);
    };

    const scheduleLoop = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') {
        applyVisibility(false);
        return;
      }

      const target = e.target as Element | null;
      const overIframe = target?.tagName === 'IFRAME';

      const s = stateRef.current;
      s.targetX = e.clientX;
      s.targetY = e.clientY;

      if (!s.hasMoved) {
        s.currentX = e.clientX;
        s.currentY = e.clientY;
        s.hasMoved = true;
        s.dirty = false;
        applySpotlight(s.currentX, s.currentY);
      } else if (!overIframe) {
        s.dirty = true;
        scheduleLoop();
      }

      applyVisibility(!overIframe);
    };

    const handlePointerOver = (e: PointerEvent) => {
      const target = e.target as Element | null;
      if (target?.tagName === 'IFRAME') {
        applyVisibility(false);
      }
    };

    const handlePointerOut = (e: PointerEvent) => {
      // relatedTarget is null when leaving viewport or entering a cross-origin iframe
      if (!e.relatedTarget) {
        applyVisibility(false);
      }
    };

    const handleLeave = () => {
      applyVisibility(false);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerover', handlePointerOver, { passive: true });
    document.addEventListener('pointerout', handlePointerOut, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    window.addEventListener('blur', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerover', handlePointerOver);
      document.removeEventListener('pointerout', handlePointerOut);
      document.removeEventListener('mouseleave', handleLeave);
      window.removeEventListener('blur', handleLeave);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={spotlightRef}
      data-testid="cursor-glow"
      data-cursor-x="-100.0"
      data-cursor-y="-100.0"
      aria-hidden="true"
      style={{ opacity: 0 }}
      className="pointer-events-none fixed inset-0 z-[35] transition-opacity duration-150"
    />
  );
};
