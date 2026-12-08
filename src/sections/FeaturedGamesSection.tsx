import React, { useMemo, useState } from 'react';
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

  const filteredGames = useMemo(() => {
    if (selectedCategory === 'All Games') return siteConfig.featuredGames;
    return siteConfig.featuredGames.filter((game) =>
      game.categories.includes(selectedCategory),
    );
  }, [selectedCategory]);

  return (
    <section id="games" className="relative py-24 sm:py-32">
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
          {siteConfig.gameCategories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`font-heading relative rounded-xl px-4 py-2.5 text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer ${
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
