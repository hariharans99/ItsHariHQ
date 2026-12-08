import React, { useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { TiltGameCard } from '../components/TiltGameCard';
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
    <section id="games" className="relative scroll-mt-20 py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="02 // FEATURED GAMES"
            title="WORLDS WE CONQUER."
            description="Explore the core lineup of multiplayer shooters, co-op story campaigns, survival horror challenges, and high-score streams featured on HARI HQ."
          />

          <p className="font-mono-hud text-xs tracking-wider text-zinc-400 uppercase">
            Showing {filteredGames.length} / {siteConfig.featuredGames.length} Titles
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter games by genre"
          className="mt-10 flex flex-wrap gap-2"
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
                className={`font-heading relative inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F7E29C] ${
                  active
                    ? 'text-[#050505]'
                    : 'border border-[#D4AF37]/20 bg-white/[0.03] text-zinc-300 hover:border-[#F7E29C]/55 hover:text-[#F7E29C]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeGameFilter"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-r from-[#F7E29C] via-[#D4AF37] to-[#A67C1E] shadow-[0_0_24px_rgba(212,175,55,0.4)]"
                  />
                )}
                <span className="pointer-events-none relative z-10">{category}</span>
                <span
                  className={`font-mono-hud pointer-events-none relative z-10 rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${
                    active
                      ? 'bg-[#050505]/15 text-[#050505]'
                      : 'bg-[#D4AF37]/10 text-[#F7E29C]/85'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Games Grid */}
        <motion.div
          layout
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredGames.map((game) => (
            <TiltGameCard
              key={game.id}
              game={game}
              onPlayVideo={onPlayVideo}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};
