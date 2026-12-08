import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, X } from 'lucide-react';
import {
  getYoutubeEmbedUrl,
  getYoutubePlaylistEmbedUrl,
  getYoutubeWatchUrl,
} from '../config/siteConfig';
import type { TheaterMedia } from '../types/content';

interface VideoPlayerModalProps {
  media: TheaterMedia | null;
  onClose: () => void;
}

export const VideoPlayerModal: React.FC<VideoPlayerModalProps> = ({
  media,
  onClose,
}) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!media) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [media, onClose]);

  const embedSrc = media?.playlistId
    ? getYoutubePlaylistEmbedUrl(media.playlistId, true)
    : media?.videoId
    ? getYoutubeEmbedUrl(media.videoId, true)
    : '';

  const externalUrl = media?.playlistId
    ? `https://www.youtube.com/playlist?list=${media.playlistId}`
    : media?.videoId
    ? getYoutubeWatchUrl(media.videoId)
    : '';

  return (
    <AnimatePresence>
      {media && embedSrc && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl overflow-hidden rounded-2xl border border-purple-500/35 bg-[#0a0b14] shadow-[0_0_80px_rgba(168,85,247,0.3)]"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4">
              <div className="min-w-0">
                <span className="font-mono-hud text-[10px] tracking-[0.22em] text-cyan-400 uppercase">
                  HARI HQ // {media.playlistId ? 'PLAYLIST PLAYER' : 'THEATER PLAYER'}
                </span>
                <h3
                  id="video-modal-title"
                  className="font-heading truncate text-base font-bold text-white sm:text-lg"
                >
                  {media.title}
                </h3>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {externalUrl && (
                  <a
                    href={externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-heading hidden items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 uppercase hover:border-blue-400/50 hover:text-white sm:inline-flex"
                  >
                    Open YouTube
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close video player"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-300 hover:border-purple-400 hover:text-white cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="relative aspect-video w-full bg-black">
              <iframe
                src={embedSrc}
                title={media.title}
                referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; compute-pressure"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
