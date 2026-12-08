import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { getYoutubeThumbnail, getYoutubeWatchUrl } from '../config/siteConfig';
import type { VideoItem } from '../types/content';

interface VideoCardProps {
  video: VideoItem;
  onPlay: (videoId: string, title: string) => void;
}

export const VideoCard: React.FC<VideoCardProps> = ({ video, onPlay }) => {
  const preferredThumb =
    video.thumbnailUrl || getYoutubeThumbnail(video.videoId, 'maxresdefault');
  const [imgSrc, setImgSrc] = useState(preferredThumb);

  useEffect(() => {
    setImgSrc(
      video.thumbnailUrl || getYoutubeThumbnail(video.videoId, 'maxresdefault'),
    );
  }, [video.videoId, video.thumbnailUrl]);

  const fallbackToHq = () => {
    const fallback = getYoutubeThumbnail(video.videoId, 'hqdefault');
    if (imgSrc !== fallback) {
      setImgSrc(fallback);
    }
  };

  const hasValidDuration =
    Boolean(video.duration) &&
    video.duration !== 'Stream / Video' &&
    video.duration !== 'Stream Replay';

  return (
    <article className="surface-card surface-card-hover group flex flex-col overflow-hidden rounded-xl">
      <div className="relative aspect-video w-full overflow-hidden bg-[#0a0a0c]">
        <img
          src={imgSrc}
          alt={video.title}
          loading="lazy"
          onError={fallbackToHq}
          onLoad={(e) => {
            if (e.currentTarget.naturalWidth <= 120) {
              fallbackToHq();
            }
          }}
          className="h-full w-full object-cover brightness-[0.88] saturate-[0.84] transition-all duration-500 ease-out group-hover:scale-[1.04] group-hover:brightness-100 group-hover:saturate-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e11] via-black/15 to-black/25" />

        {hasValidDuration && (
          <span className="tabular-nums absolute right-3 bottom-3 rounded-md border border-white/12 bg-[#070708]/92 px-2 py-0.5 text-xs font-medium text-[#F7E29C]">
            {video.duration}
          </span>
        )}

        <button
          type="button"
          onClick={() => onPlay(video.videoId, video.title)}
          aria-label={`Play ${video.title} in video player`}
          className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity duration-200 group-hover:opacity-100 focus-visible:opacity-100 cursor-pointer"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F7E29C]/70 bg-[#070708]/90 text-[#F7E29C] shadow-lg transition-transform duration-200 group-hover:scale-105">
            <Play className="ml-0.5 h-4 w-4 fill-current" />
          </span>
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div>
          <div className="tabular-nums flex items-center justify-between gap-2 text-[13px] text-zinc-400">
            <span className="truncate font-medium text-[#D4AF37]">
              {video.category}
            </span>
            <span className="shrink-0">
              {video.displayDate}
              {video.viewCount ? ` · ${video.viewCount}` : ''}
            </span>
          </div>

          <h3 className="font-display mt-2 line-clamp-2 text-[17px] font-semibold leading-snug text-white transition-colors group-hover:text-[#F7E29C]">
            <button
              type="button"
              onClick={() => onPlay(video.videoId, video.title)}
              className="text-left focus:outline-none focus-visible:underline cursor-pointer"
            >
              {video.title}
            </button>
          </h3>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-white/[0.07] pt-3.5 text-sm">
          <button
            type="button"
            onClick={() => onPlay(video.videoId, video.title)}
            className="inline-flex items-center gap-1.5 font-semibold text-[#F7E29C] transition-colors hover:text-white cursor-pointer"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span>Watch video</span>
          </button>

          <a
            href={getYoutubeWatchUrl(video.videoId)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${video.title} on YouTube`}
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
