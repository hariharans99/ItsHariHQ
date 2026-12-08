import React, { useMemo, useRef, useState } from 'react';
import { GameCard } from '../components/GameCard';
import { SectionHeader } from '../components/SectionHeader';
import { siteConfig } from '../config/siteConfig';
import type { GameCategory } from '../types/content';

interface FeaturedGamesSectionProps {
  onPlayVideo: (videoId: string, title: string) => void;
}

export const FeaturedGamesSection: React.FC<FeaturedGamesSectionProps> = ({
  onPlayVideo,
}) => {
  const [selectedCategory, setSelectedCategory] =
    useState<GameCategory>('All Games');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const categoryCounts = useMemo(() => {
    const counts: Record<GameCategory, number> = {
      'All Games': siteConfig.featuredGames.length,
      Trending: 0,
      'Multiplayer & Co-op': 0,
      'Story & Survival': 0,
    };
    for (const game of siteConfig.featuredGames) {
      for (const cat of game.categories) {
        counts[cat] += 1;
      }
    }
    return counts;
  }, []);

  const filteredGames = useMemo(() => {
    if (selectedCategory === 'All Games') return siteConfig.featuredGames;
    return siteConfig.featuredGames.filter((game) =>
      game.categories.includes(selectedCategory),
    );
  }, [selectedCategory]);

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const categories = siteConfig.gameCategories;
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
    setSelectedCategory(categories[nextIndex]);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      id="games"
      className="relative scroll-mt-20 border-t border-white/[0.06] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Game roster"
            title="Featured games"
            description="Competitive shooters, co-op story campaigns, survival horror runs, and endurance streams on HARI HQ."
          />

          <p className="tabular-nums text-xs font-medium text-zinc-400">
            Showing {filteredGames.length} of {siteConfig.featuredGames.length} titles
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter games by genre"
          className="mt-8 flex flex-wrap gap-2"
        >
          {siteConfig.gameCategories.map((category, index) => {
            const active = selectedCategory === category;
            const count = categoryCounts[category];
            return (
              <button
                key={category}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                role="tab"
                type="button"
                aria-selected={active}
                tabIndex={active ? 0 : -1}
                onClick={() => setSelectedCategory(category)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F7E29C] cursor-pointer ${
                  active
                    ? 'bg-[#F7E29C] text-[#070708]'
                    : 'border border-white/10 bg-white/[0.03] text-zinc-300 hover:border-[#D4AF37]/45 hover:text-white'
                }`}
              >
                <span>{category}</span>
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

        {/* Symmetrical 4-column desktop roster (4 x 2 = 8) */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredGames.map((game) => (
            <GameCard
              key={game.id}
              game={game}
              onPlayVideo={onPlayVideo}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
