import React, { useRef, useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { getYoutubeWatchUrl } from '../config/siteConfig';
import { useReducedMotion } from '../hooks/useReducedMotion';
import type { FeaturedGame } from '../types/content';

interface TiltGameCardProps {
  game: FeaturedGame;
  onPlayVideo: (videoId: string, title: string) => void;
}

export const TiltGameCard: React.FC<TiltGameCardProps> = ({ game, onPlayVideo }) => {
  const reducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - y) * 10;
    const ry = (x - 0.5) * 12;
    setTilt({ rx, ry, gx: x * 100, gy: y * 100 });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  return (
    <article
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: reducedMotion
          ? undefined
          : `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${
              hovered ? '-4px' : '0px'
            })`,
        transition: hovered
          ? 'transform 0.12s ease-out, border-color 0.3s ease'
          : 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease',
      }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#D4AF37]/20 bg-[#0b0b0d]/95 shadow-2xl hover:border-[#F7E29C]/55 hover:shadow-[0_20px_50px_-15px_rgba(212,175,55,0.22)]"
    >
      {/* Warm Champagne-Gold Mouse Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(380px circle at ${tilt.gx}% ${tilt.gy}%, rgba(212, 175, 55, 0.24), transparent 70%)`,
        }}
      />

      {/* Cinematic Artwork */}
      <div className="relative aspect-video w-full overflow-hidden bg-[#050505]">
        <img
          src={game.artwork}
          alt={`${game.title} gameplay featured on HARI HQ`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0d] via-[#0b0b0d]/25 to-black/45" />

        {/* Platform pill */}
        <div className="absolute top-3 right-3 z-20">
          <span className="font-mono-hud rounded-md border border-[#D4AF37]/35 bg-[#050505]/90 px-2.5 py-1 text-[10px] font-medium tracking-wider text-[#F7E29C] uppercase backdrop-blur-md">
            {game.platform}
          </span>
        </div>

        {/* Center Play Trigger */}
        <button
          type="button"
          onClick={() => onPlayVideo(game.youtubeVideoId, `${game.title} — ${game.subtitle}`)}
          aria-label={`Watch ${game.title} gameplay video`}
          className="absolute inset-0 z-20 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100 focus:opacity-100 cursor-pointer"
        >
          <span className="btn-gold-foil flex h-14 w-14 items-center justify-center rounded-full border border-[#F7E29C]/60 shadow-[0_0_32px_rgba(212,175,55,0.65)] transition-transform duration-300 group-hover:scale-105">
            <Play className="ml-0.5 h-6 w-6 fill-[#050505]" />
          </span>
        </button>
      </div>

      {/* Content */}
      <div className="relative z-20 flex flex-1 flex-col justify-between gap-4 p-5 sm:p-6">
        <div>
          <div className="mb-2.5 flex flex-wrap gap-1.5">
            {game.categories.map((cat) => (
              <span
                key={cat}
                className="font-mono-hud rounded-full border border-[#D4AF37]/25 bg-[#D4AF37]/10 px-2.5 py-0.5 text-[10px] tracking-wider text-[#F7E29C] uppercase"
              >
                {cat.replace(' Games', '')}
              </span>
            ))}
          </div>

          <h3 className="font-display text-xl font-bold tracking-wide text-white group-hover:text-[#F7E29C] transition-colors">
            {game.title}
          </h3>
          <p className="font-heading mt-0.5 text-xs font-semibold tracking-wider text-[#D4AF37] uppercase">
            {game.subtitle}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-zinc-300">
            {game.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 border-t border-[#D4AF37]/15 pt-4">
          <button
            type="button"
            onClick={() => onPlayVideo(game.youtubeVideoId, `${game.title} — ${game.subtitle}`)}
            className="btn-gold-foil font-heading inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-bold tracking-wider uppercase cursor-pointer"
          >
            <Play className="h-3.5 w-3.5 fill-[#050505]" />
            Watch Gameplay
          </button>
          <a
            href={getYoutubeWatchUrl(game.youtubeVideoId)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${game.title} video on YouTube`}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#D4AF37]/30 bg-white/[0.03] px-3.5 py-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-[#F7E29C]/65 hover:bg-[#D4AF37]/10 hover:text-[#F7E29C]"
          >
            YouTube
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
};
