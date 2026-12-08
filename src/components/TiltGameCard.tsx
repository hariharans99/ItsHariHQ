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

  const accentGlow =
    game.accentColor === 'crimson'
      ? 'rgba(239, 68, 68, 0.24)'
      : game.accentColor === 'blue'
      ? 'rgba(59, 130, 246, 0.25)'
      : 'rgba(168, 85, 247, 0.28)';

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
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0c0e1a]/90 shadow-2xl hover:border-purple-400/45"
    >
      {/* Mouse-follow spotlight aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(380px circle at ${tilt.gx}% ${tilt.gy}%, ${accentGlow}, transparent 70%)`,
        }}
      />

      {/* Cinematic Artwork */}
      <div className="relative aspect-video w-full overflow-hidden bg-[#06060b]">
        <img
          src={game.artwork}
          alt={`${game.title} gameplay featured on TN29LIVE`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c0e1a] via-[#0c0e1a]/25 to-black/40" />

        {/* Platform pill covers top-right cleanly */}
        <div className="absolute top-3 right-3 z-20">
          <span className="font-mono-hud rounded-md border border-white/15 bg-[#06060b]/85 px-2.5 py-1 text-[10px] font-medium tracking-wider text-cyan-300 uppercase backdrop-blur-md">
            {game.platform}
          </span>
        </div>

        {/* Center Play Trigger on Hover / Focus */}
        <button
          type="button"
          onClick={() => onPlayVideo(game.youtubeVideoId, `${game.title} — ${game.subtitle}`)}
          aria-label={`Watch ${game.title} gameplay video`}
          className="absolute inset-0 z-20 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100 focus:opacity-100"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-purple-600/85 text-white shadow-[0_0_30px_rgba(168,85,247,0.75)] backdrop-blur-md transition-transform duration-300 group-hover:scale-105">
            <Play className="ml-0.5 h-6 w-6 fill-white" />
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
                className="font-mono-hud rounded-full border border-purple-500/25 bg-purple-500/10 px-2.5 py-0.5 text-[10px] tracking-wider text-purple-200 uppercase"
              >
                {cat.replace(' Games', '')}
              </span>
            ))}
          </div>

          <h3 className="font-display text-xl font-bold tracking-wide text-white group-hover:text-cyan-300 transition-colors">
            {game.title}
          </h3>
          <p className="font-heading mt-0.5 text-xs font-semibold tracking-wider text-blue-400 uppercase">
            {game.subtitle}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            {game.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-4">
          <button
            type="button"
            onClick={() => onPlayVideo(game.youtubeVideoId, `${game.title} — ${game.subtitle}`)}
            className="font-heading inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600/90 to-purple-600/90 px-4 py-2.5 text-xs font-bold tracking-wider text-white uppercase shadow-[0_0_20px_rgba(59,130,246,0.28)] transition-all hover:brightness-115 cursor-pointer"
          >
            <Play className="h-3.5 w-3.5 fill-white" />
            Watch Gameplay
          </button>
          <a
            href={getYoutubeWatchUrl(game.youtubeVideoId)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${game.title} video on YouTube`}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-purple-400/50 hover:bg-white/10 hover:text-white"
          >
            YouTube
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
};
