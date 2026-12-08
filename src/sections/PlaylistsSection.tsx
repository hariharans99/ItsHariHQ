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
    <section id="playlists" className="relative py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-500/40 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="04 // CURATED PLAYLISTS"
            title="FULL GAME SERIES."
            description="Binge complete co-op story campaigns and multi-part series from @ItsHariHQ — launch an entire playlist right here or open it on YouTube."
          />

          <a
            href={`${siteConfig.brand.youtubeUrl}/playlists`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-heading inline-flex items-center gap-1.5 self-start rounded-xl border border-purple-400/40 bg-purple-500/10 px-4 py-2 text-xs font-bold tracking-wider text-purple-200 uppercase hover:bg-purple-500/20 hover:text-white lg:self-auto"
          >
            All Playlists on YouTube
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="gsap-stagger-group mt-10 grid gap-8 lg:grid-cols-2">
          {playlists.map((playlist) => (
            <article
              key={playlist.id}
              className="gsap-stagger-item glass-panel glass-panel-hover group flex flex-col overflow-hidden rounded-3xl"
            >
              {/* Cover Artwork */}
              <div className="relative aspect-video w-full overflow-hidden bg-[#06060b]">
                <img
                  src={playlist.artwork}
                  alt={`${playlist.title} YouTube Playlist`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090a14] via-[#090a14]/30 to-black/35" />

                <div className="absolute top-4 left-4">
                  <span className="font-mono-hud inline-flex items-center gap-1.5 rounded-full border border-purple-400/40 bg-[#06060b]/85 px-3 py-1 text-[11px] font-semibold tracking-wider text-purple-200 uppercase backdrop-blur-md">
                    <ListVideo className="h-3.5 w-3.5 text-cyan-400" />
                    {playlist.episodeCountLabel}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onPlayMedia({
                      title: `${playlist.title} — Full Playlist`,
                      playlistId: playlist.playlistId,
                    })
                  }
                  aria-label={`Play ${playlist.title} playlist`}
                  className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100 focus:opacity-100 cursor-pointer"
                >
                  <span className="flex h-15 w-15 items-center justify-center rounded-full border border-white/30 bg-gradient-to-tr from-blue-600 to-purple-600 text-white shadow-[0_0_32px_rgba(168,85,247,0.75)] transition-transform duration-300 group-hover:scale-108">
                    <Play className="ml-0.5 h-6 w-6 fill-white" />
                  </span>
                </button>
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                <div>
                  <h3 className="font-display text-2xl font-extrabold tracking-wide text-white group-hover:text-cyan-300 transition-colors">
                    {playlist.title}
                  </h3>
                  <p className="font-heading mt-0.5 text-xs font-bold tracking-wider text-purple-300 uppercase">
                    {playlist.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {playlist.description}
                  </p>

                  {/* Episode List */}
                  {playlist.episodes.length > 0 && (
                    <div className="mt-5 space-y-2">
                      <span className="font-mono-hud block text-[10px] tracking-[0.2em] text-slate-400 uppercase">
                        Episodes in Series
                      </span>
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
                          className="flex w-full items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-left transition-colors hover:border-purple-400/50 hover:bg-purple-500/10 cursor-pointer"
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <span className="font-mono-hud text-xs font-bold text-cyan-400">
                              {String(index + 1).padStart(2, '0')}
                            </span>
                            <span className="font-heading truncate text-xs font-semibold text-white">
                              {ep.title}
                            </span>
                          </div>
                          <span className="font-mono-hud shrink-0 text-[11px] text-slate-400">
                            {ep.duration}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={() =>
                      onPlayMedia({
                        title: `${playlist.title} — Full Playlist`,
                        playlistId: playlist.playlistId,
                      })
                    }
                    className="font-heading inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-3 text-xs font-bold tracking-wider text-white uppercase shadow-[0_0_24px_rgba(168,85,247,0.35)] hover:brightness-110 cursor-pointer"
                  >
                    <Play className="h-4 w-4 fill-white" />
                    Play Full Playlist
                  </button>
                  <a
                    href={playlist.playlistUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-heading inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-xs font-semibold tracking-wider text-slate-200 uppercase hover:border-cyan-400/50 hover:text-white"
                  >
                    YouTube
                    <ArrowUpRight className="h-4 w-4" />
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
