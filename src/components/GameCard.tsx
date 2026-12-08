import React from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { getYoutubeWatchUrl } from '../config/siteConfig';
import type { FeaturedGame } from '../types/content';

interface GameCardProps {
  game: FeaturedGame;
  onPlayVideo: (videoId: string, title: string) => void;
}

export const GameCard: React.FC<GameCardProps> = ({ game, onPlayVideo }) => {
  const modalTitle = `${game.title} — ${game.subtitle}`;

  return (
    <article className="surface-card surface-card-hover group flex flex-col overflow-hidden rounded-xl">
      {/* Clean Artwork without sticker clutter */}
      <div className="relative aspect-video w-full overflow-hidden bg-[#0a0a0c]">
        <img
          src={game.artwork}
          alt={`${game.title} — featured gameplay on HARI HQ`}
          width={960}
          height={540}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e11] via-transparent to-black/20" />

        <button
          type="button"
          onClick={() => onPlayVideo(game.youtubeVideoId, modalTitle)}
          aria-label={`Play ${game.title} gameplay video`}
          className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity duration-200 group-hover:opacity-100 focus-visible:opacity-100 cursor-pointer"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F7E29C]/70 bg-[#070708]/90 text-[#F7E29C] shadow-lg transition-transform duration-200 group-hover:scale-105">
            <Play className="ml-0.5 h-4 w-4 fill-current" />
          </span>
        </button>
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div>
          <p className="text-[13px] font-medium text-zinc-400">
            {game.platform} · {game.categories[0]}
          </p>

          <h3 className="font-display mt-1.5 text-[19px] font-semibold leading-snug tracking-tight text-white transition-colors group-hover:text-[#F7E29C]">
            <button
              type="button"
              onClick={() => onPlayVideo(game.youtubeVideoId, modalTitle)}
              className="text-left focus:outline-none focus-visible:underline cursor-pointer"
            >
              {game.title}
            </button>
          </h3>

          <p className="mt-0.5 text-sm font-medium text-[#D4AF37]">
            {game.subtitle}
          </p>

          <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
            {game.description}
          </p>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-white/[0.07] pt-3.5 text-sm">
          <button
            type="button"
            onClick={() => onPlayVideo(game.youtubeVideoId, modalTitle)}
            className="inline-flex items-center gap-1.5 font-semibold text-[#F7E29C] transition-colors hover:text-white cursor-pointer"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span>{game.gameplayLabel}</span>
          </button>

          <a
            href={getYoutubeWatchUrl(game.youtubeVideoId)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Watch ${game.title} on YouTube`}
            className="inline-flex items-center gap-1 font-medium text-zinc-400 transition-colors hover:text-white"
          >
            <span>YouTube</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
};
