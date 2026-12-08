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
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0b0d17] p-6 shadow-2xl sm:p-8"
          >
            <div className="mb-5 flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/15 text-purple-400">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h3 id="privacy-modal-title" className="font-display text-xl font-bold text-white">
                    Privacy Policy
                  </h3>
                  <p className="font-mono-hud text-xs text-slate-400">
                    {siteConfig.brand.name} • Updated Dec 2026
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close privacy policy"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-slate-300">
              <p>
                This official {siteConfig.brand.name} showcase website respects visitor privacy. We do not run invasive ad trackers or sell personal browsing data.
              </p>
              <div>
                <h4 className="font-heading text-base font-bold text-white">
                  1. Embedded YouTube Media
                </h4>
                <p className="mt-1">
                  Video previews and live players use YouTube privacy-enhanced embeds (<code className="text-purple-300">youtube-nocookie.com</code>). Playing an embedded video connects to Google/YouTube servers according to YouTube&apos;s Privacy Policy.
                </p>
              </div>
              <div>
                <h4 className="font-heading text-base font-bold text-white">
                  2. Business &amp; Collaboration Inquiries
                </h4>
                <p className="mt-1">
                  Details submitted through the contact section are used solely to respond to sponsorship, creator collaboration, or gaming partnership inquiries.
                </p>
              </div>
              <div>
                <h4 className="font-heading text-base font-bold text-white">
                  3. External Community Platforms
                </h4>
                <p className="mt-1">
                  Links to YouTube, Discord, X, Kick, Twitch, and Instagram open external platforms governed by their respective terms and privacy notices.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
