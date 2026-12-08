import React from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { YouTubeIcon } from '../components/SocialIcons';
import { siteConfig } from '../config/siteConfig';
import type { LiveStatusData } from '../types/content';

interface HeroSectionProps {
  liveStatus: LiveStatusData;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ liveStatus }) => {
  return (
    <section
      id="home"
      className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Intro */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <a
                href="#live"
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                  liveStatus.isLive
                    ? 'border-red-500/55 bg-red-500/12 text-red-200 hover:bg-red-500/20'
                    : 'border-[#D4AF37]/30 bg-[#D4AF37]/8 text-[#F7E29C] hover:border-[#F7E29C]/60'
                }`}
              >
                <span className="relative flex h-2 w-2">
                  {liveStatus.isLive && (
                    <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-red-500" />
                  )}
                  <span
                    className={`relative inline-flex h-2 w-2 rounded-full ${
                      liveStatus.isLive ? 'bg-red-500' : 'bg-[#D4AF37]'
                    }`}
                  />
                </span>
                <span>
                  {liveStatus.isLive
                    ? 'Live on YouTube now'
                    : 'Offline · Watch latest replay'}
                </span>
              </a>

              <span className="text-sm font-medium text-zinc-400">
                {siteConfig.brand.handle} · {siteConfig.brand.location}
              </span>
            </div>

            <h1 className="font-display text-[2.625rem] leading-[1.06] font-bold tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
              {siteConfig.brand.name}
            </h1>

            <p className="font-display mt-3 text-xl font-semibold tracking-tight text-gold-gradient sm:text-2xl">
              {siteConfig.brand.tagline}
            </p>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              {siteConfig.brand.heroSupport}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={siteConfig.brand.subscribeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold-foil inline-flex items-center gap-2.5 rounded-xl px-6 py-3.5 text-[15px] font-semibold"
              >
                <YouTubeIcon className="h-4 w-4" />
                <span>Subscribe on YouTube</span>
              </a>

              <a
                href="#videos"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-6 py-3.5 text-[15px] font-semibold text-zinc-100 transition-colors hover:border-[#D4AF37]/50 hover:text-[#F7E29C]"
              >
                <Play className="h-4 w-4 text-[#D4AF37]" />
                <span>Watch latest drops</span>
              </a>
            </div>
          </div>

          {/* Creator Studio Portrait — Integrated Obsidian Frame */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#070708] shadow-[0_28px_70px_-28px_rgba(0,0,0,0.95)]">
              <div className="relative aspect-[10/11] w-full overflow-hidden">
                <img
                  src={siteConfig.brand.avatarImage}
                  alt="Hari — Creator of HARI HQ (@ItsHariHQ)"
                  width={720}
                  height={720}
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#070708] via-[#070708]/15 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 shadow-[inset_0_0_60px_rgba(7,7,8,0.65)]"
                />
              </div>

              <div className="flex items-end justify-between gap-3 border-t border-white/[0.07] bg-[#0a0a0c] px-5 py-4">
                <div className="min-w-0">
                  <p className="font-display text-xl font-semibold text-white">
                    Hari
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-400 sm:text-sm lg:text-xs xl:text-[13px]">
                    {siteConfig.brand.languages.join(' & ')} · Since {siteConfig.brand.joinedDate}
                  </p>
                </div>
                <a
                  href={siteConfig.brand.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/12 bg-white/[0.03] px-3 py-1.5 text-[13px] font-medium text-[#F7E29C] transition-colors hover:border-[#F7E29C]/55"
                >
                  <span>{siteConfig.brand.handle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
