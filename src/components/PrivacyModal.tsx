import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ShieldCheck, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface PrivacyModalProps {
  open: boolean;
  onClose: () => void;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#D4AF37]/30 bg-[#0b0b0d] p-6 shadow-2xl sm:p-8"
          >
            <div className="mb-5 flex items-start justify-between gap-4 border-b border-[#D4AF37]/20 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#D4AF37]/15 text-[#F7E29C]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h3 id="privacy-modal-title" className="font-display text-xl font-bold text-white">
                    Privacy Policy
                  </h3>
                  <p className="font-mono-hud text-xs text-zinc-400">
                    {siteConfig.brand.name} ({siteConfig.brand.handle}) • Updated Dec 2026
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close privacy policy"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D4AF37]/30 bg-white/5 text-zinc-300 hover:border-[#F7E29C] hover:text-[#F7E29C] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
              <p>
                This official {siteConfig.brand.name} ({siteConfig.brand.handle}) website respects visitor privacy and does not run third-party advertising trackers or sell personal browsing data.
              </p>
              <div>
                <h4 className="font-heading text-base font-bold text-[#F7E29C]">
                  1. Embedded YouTube Media &amp; Live Feeds
                </h4>
                <p className="mt-1">
                  Video previews, playlists, and the live broadcast player connect to YouTube embeds (<code className="text-[#F7E29C]">youtube-nocookie.com</code> and <code className="text-[#F7E29C]">youtube.com</code>). Playing an embedded video or live feed interacts with Google/YouTube servers under YouTube&apos;s Privacy Policy.
                </p>
              </div>
              <div>
                <h4 className="font-heading text-base font-bold text-[#F7E29C]">
                  2. External Community Platforms
                </h4>
                <p className="mt-1">
                  Links to YouTube, Discord, X, and Kick open external platforms governed by their respective terms and privacy policies.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
