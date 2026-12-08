import React from 'react';
import { ArrowUpRight, ListVideo, Play } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { siteConfig } from '../config/siteConfig';
import type { PlaylistItem, TheaterMedia } from '../types/content';

interface PlaylistsSectionProps {
  playlists: PlaylistItem[];
  onPlayMedia: (media: TheaterMedia) => void;
}

export const PlaylistsSection: React.FC<PlaylistsSectionProps> = ({
  playlists,
  onPlayMedia,
}) => {
  return (
    <section
      id="playlists"
      className="relative scroll-mt-20 border-t border-white/[0.06] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Curated series"
            title="Co-op story playlists"
            description="Complete multi-part co-op playthroughs from @ItsHariHQ — play an episode here or open the full playlist on YouTube."
          />

          <a
            href={`${siteConfig.brand.youtubeUrl}/playlists`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 self-start rounded-lg border border-white/12 bg-white/[0.03] px-4 py-2 text-sm font-semibold text-zinc-200 transition-colors hover:border-[#D4AF37]/50 hover:text-[#F7E29C] lg:self-auto"
          >
            <span>All playlists on YouTube</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Horizontal Editorial Series Panels */}
        <div className="mt-8 space-y-6">
          {playlists.map((playlist) => (
            <article
              key={playlist.id}
              className="surface-card surface-card-hover group grid overflow-hidden rounded-xl lg:grid-cols-12"
            >
              {/* Left Cover */}
              <div className="relative aspect-video w-full overflow-hidden bg-[#0a0a0c] lg:col-span-5 lg:aspect-auto lg:min-h-[280px]">
                <img
                  src={playlist.artwork}
                  alt={`${playlist.title} playlist series`}
                  width={960}
                  height={540}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e11]/80 via-transparent to-black/25 lg:bg-gradient-to-r lg:from-transparent lg:to-[#0e0e11]/40" />

                <button
                  type="button"
                  onClick={() =>
                    onPlayMedia({
                      title: `${playlist.title} — Full Playlist`,
                      playlistId: playlist.playlistId,
                    })
                  }
                  aria-label={`Play ${playlist.title} playlist`}
                  className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity duration-200 group-hover:opacity-100 focus-visible:opacity-100 cursor-pointer"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#F7E29C]/70 bg-[#070708]/90 text-[#F7E29C] shadow-lg transition-transform duration-200 group-hover:scale-105">
                    <Play className="ml-0.5 h-5 w-5 fill-current" />
                  </span>
                </button>
              </div>

              {/* Right Details & Episodes */}
              <div className="flex flex-col justify-between gap-5 p-6 sm:p-7 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-medium text-[#D4AF37]">
                      {playlist.subtitle}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-400">
                      <ListVideo className="h-4 w-4 text-[#D4AF37]" />
                      <span>{playlist.episodeCountLabel}</span>
                    </span>
                  </div>

                  <h3 className="font-display mt-2 text-2xl font-semibold tracking-tight text-white transition-colors group-hover:text-[#F7E29C]">
                    {playlist.title}
                  </h3>

                  <p className="mt-2 text-[15px] leading-relaxed text-zinc-300">
                    {playlist.description}
                  </p>

                  {playlist.episodes.length > 0 && (
                    <div className="mt-5 divide-y divide-white/[0.07] border-t border-b border-white/[0.07]">
                      {playlist.episodes.map((ep, index) => (
                        <button
                          key={ep.videoId}
                          type="button"
                          onClick={() =>
                            onPlayMedia({
                              title: ep.title,
                              videoId: ep.videoId,
                            })
                          }
                          className="flex w-full items-center justify-between gap-4 py-2.5 text-left transition-colors hover:bg-white/[0.03] px-2 -mx-2 rounded-lg cursor-pointer"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <span className="tabular-nums text-sm font-semibold text-[#D4AF37]">
                              {String(index + 1).padStart(2, '0')}
                            </span>
                            <span className="truncate text-sm font-medium text-zinc-100">
                              {ep.title}
                            </span>
                          </div>
                          <span className="tabular-nums shrink-0 text-sm text-zinc-400">
                            {ep.duration}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
                  <button
                    type="button"
                    onClick={() =>
                      onPlayMedia({
                        title: `${playlist.title} — Full Playlist`,
                        playlistId: playlist.playlistId,
                      })
                    }
                    className="inline-flex items-center gap-1.5 font-semibold text-[#F7E29C] transition-colors hover:text-white cursor-pointer"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>Play full series</span>
                  </button>

                  <a
                    href={playlist.playlistUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-zinc-400 transition-colors hover:text-white"
                  >
                    <span>Open playlist on YouTube</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
