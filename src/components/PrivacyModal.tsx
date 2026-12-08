import React, { useRef } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useModalFocusTrap } from '../hooks/useModalFocusTrap';

interface PrivacyModalProps {
  open: boolean;
  onClose: () => void;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({ open, onClose }) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const backdropMouseDownRef = useRef(false);

  useModalFocusTrap(open, dialogRef, onClose, closeBtnRef);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      onMouseDown={(e) => {
        backdropMouseDownRef.current = e.target === e.currentTarget;
      }}
      onClick={(e) => {
        if (backdropMouseDownRef.current && e.target === e.currentTarget) {
          onClose();
        }
        backdropMouseDownRef.current = false;
      }}
      className="modal-backdrop-enter fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="modal-panel-enter max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#D4AF37]/30 bg-[#0e0e11] p-6 shadow-2xl outline-none sm:p-8"
      >
        <div className="mb-5 flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/12 text-[#F7E29C]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h3
                id="privacy-modal-title"
                className="font-display text-xl font-bold text-white"
              >
                Privacy Policy
              </h3>
              <p className="text-sm text-zinc-400">
                {siteConfig.brand.name} ({siteConfig.brand.handle}) · Updated Dec 2026
              </p>
            </div>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close privacy policy"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-zinc-300 transition-colors hover:border-[#F7E29C]/60 hover:text-[#F7E29C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F7E29C] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4 text-[15px] leading-relaxed text-zinc-300">
          <p>
            This official {siteConfig.brand.name} ({siteConfig.brand.handle}) website does not run third-party advertising trackers, analytics cookies, or sell visitor data.
          </p>
          <div>
            <h4 className="font-display text-base font-bold text-[#F7E29C]">
              1. Embedded YouTube Media
            </h4>
            <p className="mt-1">
              YouTube embeds (<code className="text-[#F7E29C]">youtube-nocookie.com</code>) load only after you press Play on a video, playlist, or broadcast replay. Playing an embedded video interacts with YouTube under Google&apos;s Privacy Policy.
            </p>
          </div>
          <div>
            <h4 className="font-display text-base font-bold text-[#F7E29C]">
              2. External Community Platforms
            </h4>
            <p className="mt-1">
              Links to YouTube, Discord, X, and Kick open external websites governed by their own respective terms and privacy policies.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
