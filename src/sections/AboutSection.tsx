import React from 'react';
import { Cpu, Globe, Languages, Shield, Sparkles, Zap } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { siteConfig } from '../config/siteConfig';
import type { ChannelStats } from '../types/content';

interface AboutSectionProps {
  stats: ChannelStats;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ stats }) => {
  const pillarIcons = [Zap, Shield, Cpu];

  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Creator Visual Portrait Frame */}
          <div className="gsap-reveal lg:col-span-5">
            <div className="relative mx-auto max-w-md">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-blue-600/35 via-purple-600/35 to-fuchsia-500/30 blur-2xl"
              />
              <div className="glass-panel relative overflow-hidden rounded-3xl p-3">
                <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#070811]">
                  <img
                    src={siteConfig.brand.avatarImage}
                    alt="HARI HQ Gaming Creator Portrait"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06060b] via-transparent to-transparent" />

                  <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between rounded-xl border border-white/15 bg-[#06060b]/85 px-4 py-3 backdrop-blur-md">
                    <div>
                      <span className="font-mono-hud text-[10px] tracking-[0.2em] text-cyan-400 uppercase">
                        VERIFIED CREATOR
                      </span>
                      <p className="font-display text-base font-bold text-white">
                        {siteConfig.brand.name}
                      </p>
                    </div>
                    <span className="font-mono-hud rounded-lg border border-purple-500/40 bg-purple-500/15 px-2.5 py-1 text-xs text-purple-200">
                      {siteConfig.brand.handle}
                    </span>
                  </div>
                </div>

                {/* Authentic Channel Identity Pills */}
                <div className="mt-3 grid grid-cols-3 gap-2">
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-center">
                    <Globe className="mx-auto mb-1 h-4 w-4 text-blue-400" />
                    <span className="font-mono-hud block text-[11px] font-semibold text-white">
                      {siteConfig.brand.location}
                    </span>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-center">
                    <Languages className="mx-auto mb-1 h-4 w-4 text-purple-400" />
                    <span className="font-mono-hud block text-[11px] font-semibold text-white">
                      Tamil / EN
                    </span>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-center">
                    <Sparkles className="mx-auto mb-1 h-4 w-4 text-cyan-400" />
                    <span className="font-mono-hud block text-[11px] font-semibold text-white">
                      {stats.videosUploaded} Videos
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Narrative */}
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow={siteConfig.about.eyebrow}
              title={siteConfig.about.heading}
              description={siteConfig.about.description}
            />

            <p className="gsap-reveal mt-5 text-base leading-relaxed text-slate-400">
              {siteConfig.about.creatorIntroduction}
            </p>

            {/* 3 Gaming Identity Pillars */}
            <div className="gsap-stagger-group mt-8 grid gap-4 sm:grid-cols-3">
              {siteConfig.about.pillars.map((pillar, idx) => {
                const Icon = pillarIcons[idx] || Zap;
                return (
                  <div
                    key={pillar.code}
                    className="gsap-stagger-item glass-panel glass-panel-hover rounded-2xl p-5"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-tr from-blue-600/30 to-purple-600/30 text-cyan-300 border border-purple-500/30">
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="font-mono-hud text-xs text-slate-500">
                        {pillar.code}
                      </span>
                    </div>
                    <h3 className="font-heading text-base font-bold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {pillar.detail}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Verified Channel Snapshot Bar */}
            <div className="gsap-reveal mt-7 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0b0d17]/90 px-5 py-4">
              <div className="flex flex-wrap items-center gap-6">
                <div>
                  <span className="font-mono-hud block text-[10px] tracking-wider text-slate-400 uppercase">
                    Subscribers
                  </span>
                  <span className="font-display text-xl font-bold text-white">
                    {stats.subscribers.toLocaleString()}
                  </span>
                </div>
                <div className="h-8 w-px bg-white/10" />
                <div>
                  <span className="font-mono-hud block text-[10px] tracking-wider text-slate-400 uppercase">
                    Channel Views
                  </span>
                  <span className="font-display text-xl font-bold text-purple-300">
                    {stats.totalViews.toLocaleString()}
                  </span>
                </div>
                <div className="h-8 w-px bg-white/10" />
                <div>
                  <span className="font-mono-hud block text-[10px] tracking-wider text-slate-400 uppercase">
                    Started
                  </span>
                  <span className="font-display text-xl font-bold text-cyan-300">
                    {siteConfig.brand.joinedDate}
                  </span>
                </div>
              </div>
              <a
                href={siteConfig.brand.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-heading text-xs font-bold tracking-wider text-blue-400 uppercase hover:text-white"
              >
                Visit @ItsHariHQ →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
