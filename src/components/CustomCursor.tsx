import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

const INTERACTIVE_SELECTOR =
  'a, button, [role="tab"], input, textarea, select, [data-cursor="interactive"]';

export const CustomCursor: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  const stateRef = useRef({
    targetX: -100,
    targetY: -100,
    ringX: -100,
    ringY: -100,
    scale: 1,
    targetScale: 1,
    hasMoved: false,
    visible: false,
    interactive: false,
  });

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') {
      setEnabled(false);
      return;
    }
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) {
      setEnabled(false);
      return;
    }
    setEnabled(true);

    let rafId = 0;

    const applyVisibility = (visible: boolean) => {
      stateRef.current.visible = visible;
      if (wrapperRef.current) {
        wrapperRef.current.style.opacity = visible ? '1' : '0';
      }
    };

    const applyInteractiveStyle = (interactive: boolean) => {
      if (stateRef.current.interactive === interactive) return;
      stateRef.current.interactive = interactive;
      stateRef.current.targetScale = interactive ? 1.45 : 1;
      const ring = ringRef.current;
      if (!ring) return;
      ring.dataset.interactive = interactive ? 'true' : 'false';
      if (interactive) {
        ring.classList.remove('border-[#D4AF37]/45', 'bg-transparent');
        ring.classList.add(
          'border-[#F7E29C]/90',
          'bg-[#D4AF37]/15',
          'shadow-[0_0_24px_rgba(212,175,55,0.45)]',
        );
      } else {
        ring.classList.remove(
          'border-[#F7E29C]/90',
          'bg-[#D4AF37]/15',
          'shadow-[0_0_24px_rgba(212,175,55,0.45)]',
        );
        ring.classList.add('border-[#D4AF37]/45', 'bg-transparent');
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') {
        applyVisibility(false);
        return;
      }

      const s = stateRef.current;
      s.targetX = e.clientX;
      s.targetY = e.clientY;

      if (!s.hasMoved) {
        s.ringX = e.clientX;
        s.ringY = e.clientY;
        s.hasMoved = true;
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }

      const target = e.target as Element | null;
      const overIframe = target?.tagName === 'IFRAME';
      applyVisibility(!overIframe);
      applyInteractiveStyle(
        Boolean(!overIframe && target?.closest(INTERACTIVE_SELECTOR)),
      );
    };

    const handlePointerOver = (e: PointerEvent) => {
      const target = e.target as Element | null;
      if (target?.tagName === 'IFRAME') {
        applyVisibility(false);
        applyInteractiveStyle(false);
      }
    };

    const handlePointerOut = (e: PointerEvent) => {
      // relatedTarget is null when leaving viewport or entering a cross-origin iframe
      if (!e.relatedTarget) {
        applyVisibility(false);
        applyInteractiveStyle(false);
      }
    };

    const handleLeave = () => {
      applyVisibility(false);
      applyInteractiveStyle(false);
    };

    const loop = () => {
      const s = stateRef.current;
      if (s.hasMoved) {
        s.ringX += (s.targetX - s.ringX) * 0.32;
        s.ringY += (s.targetY - s.ringY) * 0.32;
        s.scale += (s.targetScale - s.scale) * 0.25;

        if (ringRef.current) {
          ringRef.current.style.transform = `translate3d(${s.ringX}px, ${s.ringY}px, 0) translate(-50%, -50%) scale(${s.scale.toFixed(3)})`;
        }
      }
      rafId = window.requestAnimationFrame(loop);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerover', handlePointerOver, { passive: true });
    document.addEventListener('pointerout', handlePointerOut, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    window.addEventListener('blur', handleLeave);
    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerover', handlePointerOver);
      document.removeEventListener('pointerout', handlePointerOut);
      document.removeEventListener('mouseleave', handleLeave);
      window.removeEventListener('blur', handleLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  if (!enabled) return null;

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      style={{ opacity: 0 }}
      className="pointer-events-none fixed inset-0 z-[70] hidden transition-opacity duration-150 lg:block"
    >
      <div
        ref={ringRef}
        data-testid="custom-cursor-ring"
        data-interactive="false"
        className="fixed top-0 left-0 h-8 w-8 rounded-full border border-[#D4AF37]/45 bg-transparent transition-[border-color,background-color,box-shadow] duration-200 will-change-transform"
      />
      <div
        ref={dotRef}
        data-testid="custom-cursor-dot"
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-[#F7E29C] shadow-[0_0_12px_rgba(247,226,156,0.95)] will-change-transform"
      />
    </div>
  );
};
