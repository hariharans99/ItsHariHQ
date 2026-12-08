import React, { useRef } from 'react';
import { ExternalLink, X } from 'lucide-react';
import {
  getYoutubeEmbedUrl,
  getYoutubePlaylistEmbedUrl,
  getYoutubeWatchUrl,
} from '../config/siteConfig';
import { getModalFocusables, useModalFocusTrap } from '../hooks/useModalFocusTrap';
import type { TheaterMedia } from '../types/content';

interface VideoPlayerModalProps {
  media: TheaterMedia | null;
  onClose: () => void;
}

export const VideoPlayerModal: React.FC<VideoPlayerModalProps> = ({
  media,
  onClose,
}) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const backdropMouseDownRef = useRef(false);

  const embedSrc = media?.playlistId
    ? getYoutubePlaylistEmbedUrl(media.playlistId, true)
    : media?.videoId
    ? getYoutubeEmbedUrl(media.videoId, true)
    : '';

  const isOpen = Boolean(media && embedSrc);

  useModalFocusTrap(isOpen, dialogRef, onClose, closeBtnRef);

  if (!isOpen || !media) return null;

  const externalUrl = media.playlistId
    ? `https://www.youtube.com/playlist?list=${media.playlistId}`
    : media.videoId
    ? getYoutubeWatchUrl(media.videoId)
    : '';

  const focusBoundary = (which: 'first' | 'last') => {
    const container = dialogRef.current;
    if (!container) return;
    const focusables = getModalFocusables(container);
    if (focusables.length === 0) return;
    const target = which === 'first' ? focusables[0] : focusables[focusables.length - 1];
    target.focus();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      onMouseDown={(e) => {
        backdropMouseDownRef.current = e.target === e.currentTarget;
      }}
      onClick={(e) => {
        if (backdropMouseDownRef.current && e.target === e.currentTarget) {
          onClose();
        }
        backdropMouseDownRef.current = false;
      }}
      className="modal-backdrop-enter fixed inset-0 z-[80] flex items-center justify-center bg-black/88 p-4 backdrop-blur-md sm:p-6"
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="modal-panel-enter w-full max-w-5xl overflow-hidden rounded-2xl border border-[#D4AF37]/35 bg-[#0c0c0f] shadow-[0_24px_80px_rgba(0,0,0,0.9)] outline-none"
      >
        <span
          tabIndex={0}
          data-focus-sentinel="true"
          aria-hidden="true"
          onFocus={() => focusBoundary('last')}
          className="sr-only"
        />

        <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-5 py-4">
          <div className="min-w-0">
            <span className="text-xs font-medium text-[#D4AF37]">
              HARI HQ · {media.playlistId ? 'Series Playlist' : 'Video Player'}
            </span>
            <h3
              id="video-modal-title"
              className="font-display truncate text-base font-semibold text-white sm:text-lg"
            >
              {media.title}
            </h3>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close video player"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-zinc-300 transition-colors hover:border-[#F7E29C]/60 hover:text-[#F7E29C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F7E29C] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative aspect-video w-full bg-black">
          <iframe
            src={embedSrc}
            title={media.title}
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] px-5 py-3">
          <span className="text-xs text-zinc-400">
            Press Esc or click outside to close
          </span>
          <div className="flex items-center gap-3">
            {externalUrl && (
              <a
                href={externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-[#D4AF37]/50 hover:text-[#F7E29C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F7E29C]"
              >
                <span>Open on YouTube</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-white/12 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-white/30 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F7E29C] cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>

        <span
          tabIndex={0}
          data-focus-sentinel="true"
          aria-hidden="true"
          onFocus={() => focusBoundary('first')}
          className="sr-only"
        />
      </div>
    </div>
  );
};
