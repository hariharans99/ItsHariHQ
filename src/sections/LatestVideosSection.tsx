import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Film } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { VideoCard } from '../components/VideoCard';
import { siteConfig } from '../config/siteConfig';
import type { VideoCategory, VideoItem } from '../types/content';

interface LatestVideosSectionProps {
  videos: VideoItem[];
  isApiConfigured: boolean;
  onPlayVideo: (videoId: string, title: string) => void;
}

export const LatestVideosSection: React.FC<LatestVideosSectionProps> = ({
  videos,
  isApiConfigured,
  onPlayVideo,
}) => {
  const [selectedCategory, setSelectedCategory] =
    useState<VideoCategory>('All Videos');
  const [showAll, setShowAll] = useState(false);

  const filteredVideos = useMemo(() => {
    if (selectedCategory === 'All Videos') return videos;
    return videos.filter((v) => v.category === selectedCategory);
  }, [videos, selectedCategory]);

  const visibleVideos = showAll ? filteredVideos : filteredVideos.slice(0, 6);

  return (
    <section id="videos" className="relative py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="03 // VIDEO ARCHIVE"
            title="LATEST YOUTUBE DROPS."
            description="Watch recent @ItsHariHQ streams, co-op episodes, battlegrounds highlights, and local AI stream engineering directly in theater mode or on YouTube."
          />

          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono-hud inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/20 bg-white/[0.04] px-3 py-1.5 text-[11px] text-zinc-300">
              <Film className="h-3.5 w-3.5 text-[#D4AF37]" />
              {isApiConfigured ? 'Live API Sync Active' : 'Config IDs: siteConfig.ts'}
            </span>
            <a
              href={`${siteConfig.brand.youtubeUrl}/streams`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-heading inline-flex items-center gap-1.5 rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-2 text-xs font-bold tracking-wider text-[#F7E29C] uppercase hover:bg-[#D4AF37]/20 hover:text-white"
            >
              All Channel Uploads
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter YouTube videos"
          className="mt-10 flex flex-wrap gap-2"
        >
          {siteConfig.videoCategories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(cat);
                  setShowAll(false);
                }}
                className={`font-heading relative rounded-xl px-4 py-2 text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer ${
                  active
                    ? 'text-[#050505]'
                    : 'border border-[#D4AF37]/20 bg-white/[0.03] text-zinc-300 hover:border-[#F7E29C]/55 hover:text-[#F7E29C]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeVideoFilter"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-r from-[#F7E29C] via-[#D4AF37] to-[#A67C1E] shadow-[0_0_22px_rgba(212,175,55,0.4)]"
                  />
                )}
                <span className="pointer-events-none relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Responsive Video Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleVideos.map((video) => (
            <VideoCard
              key={video.id}
              video={video}
              onPlay={onPlayVideo}
            />
          ))}
        </div>

        {filteredVideos.length === 0 && (
          <div className="glass-panel mt-10 rounded-2xl p-10 text-center">
            <p className="font-heading text-lg font-semibold text-white">
              No videos matched this category yet.
            </p>
            <p className="mt-2 text-sm text-zinc-400">
              Add YouTube video IDs under <code className="text-[#F7E29C]">siteConfig.videos</code> to populate this slot.
            </p>
          </div>
        )}

        {filteredVideos.length > 6 && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="font-heading rounded-xl border border-[#D4AF37]/40 bg-white/[0.04] px-6 py-3 text-xs font-bold tracking-[0.18em] text-[#F7E29C] uppercase transition-all hover:border-[#F7E29C] hover:bg-[#D4AF37]/15 hover:text-white cursor-pointer"
            >
              {showAll
                ? 'Show Fewer Videos'
                : `Load All ${filteredVideos.length} Videos`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
