import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { siteConfig } from '../config/siteConfig';
import type { ChannelStats } from '../types/content';

interface AboutSectionProps {
  stats: ChannelStats;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ stats }) => {
  const metrics = [
    { label: 'Subscribers', value: stats.subscribers },
    { label: 'Channel views', value: stats.totalViews },
    { label: 'Videos & streams', value: stats.videosUploaded },
    { label: 'Featured games', value: stats.gamesFeatured },
  ];

  return (
    <section
      id="about"
      className="relative scroll-mt-20 border-t border-white/[0.06] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow={siteConfig.about.eyebrow}
              title={siteConfig.about.heading}
              description={siteConfig.about.description}
            />
            <a
              href={siteConfig.brand.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#F7E29C] transition-colors hover:text-white"
            >
              <span>Visit {siteConfig.brand.handle}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* Hairline Typographic Metric Ledger */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 border-t border-l border-white/[0.08]">
              {metrics.map((item) => (
                <div
                  key={item.label}
                  className="border-r border-b border-white/[0.08] px-5 py-4"
                >
                  <p className="font-display tabular-nums text-2xl font-semibold text-white sm:text-3xl">
                    {item.value.toLocaleString('en-US')}
                  </p>
                  <p className="mt-1 text-sm font-medium text-zinc-400">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-sm text-zinc-400">
              {stats.source === 'youtube-api'
                ? `Live channel totals · ${stats.lastUpdated}`
                : `Verified channel totals · ${stats.lastUpdated}`}
            </p>
          </div>
        </div>

        {/* Open Editorial Pillars — Hairline Rule Hierarchy */}
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {siteConfig.about.pillars.map((pillar) => (
            <div
              key={pillar.code}
              className="border-t border-[#D4AF37]/30 pt-5"
            >
              <span className="tabular-nums text-sm font-semibold text-[#D4AF37]">
                {pillar.code}
              </span>
              <h3 className="font-display mt-2.5 text-xl font-semibold text-white">
                {pillar.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-zinc-300">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
