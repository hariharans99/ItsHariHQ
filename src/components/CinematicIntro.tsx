import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrandLogo } from './BrandLogo';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface CinematicIntroProps {
  onComplete: () => void;
}

export const CinematicIntro: React.FC<CinematicIntroProps> = ({ onComplete }) => {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(!reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      onComplete();
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1150);

    return () => window.clearTimeout(timer);
  }, [reducedMotion, onComplete]);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#06060b] px-6"
          aria-hidden="true"
        >
          <div className="absolute inset-0 cyber-grid-bg opacity-40" />
          <div className="relative flex flex-col items-center gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.86 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <BrandLogo size="lg" showTagline animated />
            </motion.div>

            <div className="h-1 w-56 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="h-full origin-left bg-gradient-to-r from-blue-500 via-purple-500 to-fuchsia-500"
              />
            </div>

            <button
              type="button"
              onClick={() => setVisible(false)}
              className="font-mono-hud text-[11px] tracking-[0.25em] text-slate-400 uppercase hover:text-white transition-colors"
            >
              INITIALIZING ARENA // SKIP
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
