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
    <section id="about" className="relative scroll-mt-20 py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/35 to-transparent"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Creator Visual Portrait Frame */}
          <div className="gsap-reveal lg:col-span-5">
            <div className="relative mx-auto max-w-md">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#D4AF37]/28 via-[#F7E29C]/16 to-[#9A6E14]/25 blur-2xl"
              />
              <div className="glass-panel relative overflow-hidden rounded-3xl p-3">
                <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#050505]">
                  <img
                    src={siteConfig.brand.avatarImage}
                    alt="HARI HQ Gaming Creator Portrait"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />

                  <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between rounded-xl border border-[#D4AF37]/30 bg-[#050505]/88 px-4 py-3 backdrop-blur-md">
                    <div>
                      <span className="font-mono-hud text-[10px] tracking-[0.2em] text-[#D4AF37] uppercase">
                        VERIFIED CREATOR
                      </span>
                      <p className="font-display text-base font-bold text-white">
                        {siteConfig.brand.name}
                      </p>
                    </div>
                    <span className="font-mono-hud rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-2.5 py-1 text-xs text-[#F7E29C]">
                      {siteConfig.brand.handle}
                    </span>
                  </div>
                </div>

                {/* Authentic Channel Identity Pills */}
                <div className="mt-3 grid grid-cols-3 gap-2">
                  <div className="rounded-xl border border-[#D4AF37]/18 bg-white/[0.02] px-3 py-2.5 text-center">
                    <Globe className="mx-auto mb-1 h-4 w-4 text-[#D4AF37]" />
                    <span className="font-mono-hud block text-[11px] font-semibold text-white">
                      {siteConfig.brand.location}
                    </span>
                  </div>
                  <div className="rounded-xl border border-[#D4AF37]/18 bg-white/[0.02] px-3 py-2.5 text-center">
                    <Languages className="mx-auto mb-1 h-4 w-4 text-[#F7E29C]" />
                    <span className="font-mono-hud block text-[11px] font-semibold text-white">
                      Tamil / EN
                    </span>
                  </div>
                  <div className="rounded-xl border border-[#D4AF37]/18 bg-white/[0.02] px-3 py-2.5 text-center">
                    <Sparkles className="mx-auto mb-1 h-4 w-4 text-[#D4AF37]" />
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

            <p className="gsap-reveal mt-5 text-base leading-relaxed text-zinc-400">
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
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#D4AF37]/35 bg-gradient-to-tr from-[#9A6E14]/30 to-[#F7E29C]/20 text-[#F7E29C]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="font-mono-hud text-xs text-[#D4AF37]/70">
                        {pillar.code}
                      </span>
                    </div>
                    <h3 className="font-heading text-base font-bold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                      {pillar.detail}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Verified Channel Snapshot Bar */}
            <div className="gsap-reveal mt-7 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#D4AF37]/20 bg-[#0b0b0d]/90 px-5 py-4">
              <div className="flex flex-wrap items-center gap-6">
                <div>
                  <span className="font-mono-hud block text-[10px] tracking-wider text-zinc-400 uppercase">
                    Subscribers
                  </span>
                  <span className="font-display text-xl font-bold text-white">
                    {stats.subscribers.toLocaleString()}
                  </span>
                </div>
                <div className="h-8 w-px bg-[#D4AF37]/20" />
                <div>
                  <span className="font-mono-hud block text-[10px] tracking-wider text-zinc-400 uppercase">
                    Channel Views
                  </span>
                  <span className="font-display text-xl font-bold text-[#F7E29C]">
                    {stats.totalViews.toLocaleString()}
                  </span>
                </div>
                <div className="h-8 w-px bg-[#D4AF37]/20" />
                <div>
                  <span className="font-mono-hud block text-[10px] tracking-wider text-zinc-400 uppercase">
                    Started
                  </span>
                  <span className="font-display text-xl font-bold text-[#D4AF37]">
                    {siteConfig.brand.joinedDate}
                  </span>
                </div>
              </div>
              <a
                href={siteConfig.brand.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-heading text-xs font-bold tracking-wider text-[#F7E29C] uppercase hover:text-white"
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
