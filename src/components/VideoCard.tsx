import React, { useState } from 'react';
import { Calendar, ExternalLink, Play } from 'lucide-react';
import { getYoutubeThumbnail, getYoutubeWatchUrl } from '../config/siteConfig';
import type { VideoItem } from '../types/content';

interface VideoCardProps {
  video: VideoItem;
  onPlay: (videoId: string, title: string) => void;
}

export const VideoCard: React.FC<VideoCardProps> = ({ video, onPlay }) => {
  const [imgSrc, setImgSrc] = useState(
    video.thumbnailUrl || getYoutubeThumbnail(video.videoId, 'maxresdefault'),
  );

  const handleImageError = () => {
    const fallback = getYoutubeThumbnail(video.videoId, 'hqdefault');
    if (imgSrc !== fallback) {
      setImgSrc(fallback);
    }
  };

  return (
    <article className="glass-panel glass-panel-hover group flex flex-col overflow-hidden rounded-2xl">
      <div className="relative aspect-video w-full overflow-hidden bg-[#06060b]">
        <img
          src={imgSrc}
          alt={video.title}
          loading="lazy"
          onError={handleImageError}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090a14] via-transparent to-black/30 opacity-85" />

        {/* Duration / Format Badge */}
        <span className="font-mono-hud absolute right-3 bottom-3 rounded-md bg-black/80 px-2 py-0.5 text-[11px] font-semibold text-white backdrop-blur-sm">
          {video.duration}
        </span>

        {/* Category Badge */}
        <span className="font-mono-hud absolute top-3 left-3 rounded-full border border-blue-400/35 bg-[#06060b]/80 px-2.5 py-0.5 text-[10px] font-medium tracking-wider text-blue-300 uppercase backdrop-blur-md">
          {video.category}
        </span>

        {/* Hover Play Action */}
        <button
          type="button"
          onClick={() => onPlay(video.videoId, video.title)}
          aria-label={`Play ${video.title} in theater player`}
          className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100 focus:opacity-100 cursor-pointer"
        >
          <span className="flex h-13 w-13 items-center justify-center rounded-full border border-white/30 bg-gradient-to-tr from-blue-600 to-purple-600 text-white shadow-[0_0_28px_rgba(168,85,247,0.75)] transition-transform duration-300 group-hover:scale-110">
            <Play className="ml-0.5 h-5 w-5 fill-white" />
          </span>
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-3 p-5">
        <div>
          <div className="font-mono-hud mb-2 flex items-center justify-between gap-2 text-[11px] text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-purple-400" />
              {video.displayDate}
            </span>
            {video.viewCount && <span>{video.viewCount}</span>}
          </div>

          <h3 className="font-heading line-clamp-2 text-base font-bold leading-snug text-white transition-colors group-hover:text-purple-300">
            {video.title}
          </h3>
        </div>

        <div className="flex items-center gap-2 pt-2 border-t border-white/10">
          <button
            type="button"
            onClick={() => onPlay(video.videoId, video.title)}
            className="font-heading inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-white/8 px-3 py-2 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-purple-600/80 cursor-pointer"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            Play Video
          </button>
          <a
            href={getYoutubeWatchUrl(video.videoId)}
            target="_blank"
            rel="noopener noreferrer"
            className="font-heading inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-xs font-semibold tracking-wider text-slate-300 uppercase transition-colors hover:border-blue-400/50 hover:text-white"
          >
            Watch on YouTube
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
};
