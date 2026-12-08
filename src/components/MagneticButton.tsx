import React, { useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
  strength?: number;
}

const MAX_PULL_PX = 10;

const clampPull = (value: number): number =>
  Math.max(-MAX_PULL_PX, Math.min(MAX_PULL_PX, value));

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = '',
  href,
  target,
  rel,
  onClick,
  type = 'button',
  ariaLabel,
  strength = 0.2,
}) => {
  const reducedMotion = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = clampPull((e.clientX - (rect.left + rect.width / 2)) * strength);
    const relY = clampPull((e.clientY - (rect.top + rect.height / 2)) * strength);
    ref.current.style.transition = 'transform 0.1s ease-out';
    ref.current.style.transform = `translate3d(${relX.toFixed(2)}px, ${relY.toFixed(2)}px, 0)`;
  };

  const handleReset = () => {
    if (!ref.current) return;
    ref.current.style.transition = 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)';
    ref.current.style.transform = 'translate3d(0px, 0px, 0)';
  };

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        aria-label={ariaLabel}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleReset}
        onBlur={handleReset}
        className={`inline-flex items-center justify-center cursor-pointer ${className}`}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleReset}
      onBlur={handleReset}
      className={`inline-flex items-center justify-center cursor-pointer ${className}`}
    >
      {children}
    </button>
  );
};
