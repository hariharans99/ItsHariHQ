import React, { useMemo, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { VideoCard } from '../components/VideoCard';
import { siteConfig } from '../config/siteConfig';
import type { VideoCategory, VideoItem } from '../types/content';

interface LatestVideosSectionProps {
  videos: VideoItem[];
  isLiveSynced: boolean;
  onPlayVideo: (videoId: string, title: string) => void;
}

export const LatestVideosSection: React.FC<LatestVideosSectionProps> = ({
  videos,
  isLiveSynced,
  onPlayVideo,
}) => {
  const [selectedCategory, setSelectedCategory] =
    useState<VideoCategory>('All Videos');
  const [showAll, setShowAll] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const categoryCounts = useMemo(() => {
    const counts: Record<VideoCategory, number> = {
      'All Videos': videos.length,
      'Action & Battlegrounds': 0,
      'Co-op & Horror': 0,
      'Stream Tech & AI': 0,
    };
    for (const video of videos) {
      counts[video.category] += 1;
    }
    return counts;
  }, [videos]);

  const filteredVideos = useMemo(() => {
    if (selectedCategory === 'All Videos') return videos;
    return videos.filter((v) => v.category === selectedCategory);
  }, [videos, selectedCategory]);

  const selectCategory = (category: VideoCategory) => {
    setSelectedCategory(category);
    setShowAll(false);
  };

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const categories = siteConfig.videoCategories;
    let nextIndex: number | null = null;

    if (e.key === 'ArrowRight') {
      nextIndex = (index + 1) % categories.length;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (index - 1 + categories.length) % categories.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = categories.length - 1;
    }

    if (nextIndex === null) return;
    e.preventDefault();
    selectCategory(categories[nextIndex]);
    tabRefs.current[nextIndex]?.focus();
  };

  const visibleVideos = showAll ? filteredVideos : filteredVideos.slice(0, 6);

  return (
    <section
      id="videos"
      className="relative scroll-mt-20 border-t border-white/[0.06] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow={isLiveSynced ? 'Latest from YouTube' : 'Recent broadcasts'}
            title="Latest videos & streams"
            description="Recent @ItsHariHQ broadcasts, co-op campaign episodes, and local AI stream builds."
          />

          <a
            href={`${siteConfig.brand.youtubeUrl}/streams`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 self-start rounded-lg border border-white/12 bg-white/[0.03] px-4 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:border-[#D4AF37]/50 hover:text-[#F7E29C] lg:self-auto"
          >
            <span>All channel streams</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter YouTube videos"
          className="mt-8 flex flex-wrap gap-2"
        >
          {siteConfig.videoCategories.map((cat, index) => {
            const active = selectedCategory === cat;
            const count = categoryCounts[cat];
            return (
              <button
                key={cat}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                role="tab"
                type="button"
                aria-selected={active}
                tabIndex={active ? 0 : -1}
                onClick={() => selectCategory(cat)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F7E29C] cursor-pointer ${
                  active
                    ? 'bg-[#F7E29C] text-[#070708]'
                    : 'border border-white/10 bg-white/[0.03] text-zinc-300 hover:border-[#D4AF37]/45 hover:text-white'
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`tabular-nums rounded px-1.5 py-0.5 text-[11px] font-medium ${
                    active
                      ? 'bg-[#070708]/12 text-[#070708]'
                      : 'bg-white/[0.06] text-zinc-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Video Grid */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleVideos.map((video) => (
            <VideoCard
              key={video.id}
              video={video}
              onPlay={onPlayVideo}
            />
          ))}
        </div>

        {filteredVideos.length === 0 && (
          <div className="surface-card mt-8 rounded-xl p-10 text-center">
            <p className="font-display text-lg font-semibold text-white">
              No videos in this category yet
            </p>
            <p className="mt-1.5 text-sm text-zinc-400">
              Switch tabs or browse all uploads on {siteConfig.brand.handle}.
            </p>
          </div>
        )}

        {filteredVideos.length > 6 && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="rounded-lg border border-white/15 bg-white/[0.04] px-5 py-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-[#D4AF37]/55 hover:text-[#F7E29C] cursor-pointer"
            >
              {showAll
                ? 'Show fewer videos'
                : `Show all ${filteredVideos.length} videos`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
