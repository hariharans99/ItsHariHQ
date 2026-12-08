import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { MagneticButton } from '../components/MagneticButton';
import { SectionHeader } from '../components/SectionHeader';
import {
  DiscordIcon,
  KickIcon,
  XIcon,
  YouTubeIcon,
} from '../components/SocialIcons';
import { siteConfig } from '../config/siteConfig';
import type { SocialLinkItem } from '../types/content';

const iconByPlatform: Record<
  SocialLinkItem['id'],
  React.ComponentType<{ className?: string }>
> = {
  youtube: YouTubeIcon,
  discord: DiscordIcon,
  x: XIcon,
  kick: KickIcon,
};

export const CommunitySection: React.FC = () => {
  const discordLink = siteConfig.socials.find((s) => s.id === 'discord');

  return (
    <section id="community" className="relative scroll-mt-20 py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={siteConfig.community.eyebrow}
          title={siteConfig.community.heading}
          description={siteConfig.community.description}
          align="center"
        />

        {/* Featured Discord & YouTube Gold Banner */}
        <div className="gsap-reveal relative mt-12 overflow-hidden rounded-3xl border border-[#D4AF37]/35 bg-gradient-to-r from-[#11100c] via-[#15130d] to-[#0a0a0c] p-6 sm:p-10 shadow-[0_0_60px_rgba(212,175,55,0.14)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-[#D4AF37]/18 blur-3xl"
          />
          <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <span className="font-mono-hud inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/12 px-3 py-1 text-[11px] tracking-wider text-[#F7E29C] uppercase">
                <DiscordIcon className="h-3.5 w-3.5" />
                Official Discord &amp; YouTube Squad
              </span>
              <h3 className="font-display mt-3 text-2xl font-bold text-white sm:text-3xl">
                SQUAD UP WITH HARI HQ
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300 sm:text-base">
                Join live voice lobbies for BGMI &amp; co-op challenges, get instant notifications before streams go live, and connect directly with the community.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-3">
              {discordLink && (
                <MagneticButton
                  href={discordLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold-foil font-heading gap-2 rounded-xl px-6 py-3.5 text-xs font-bold tracking-[0.16em] uppercase"
                >
                  <DiscordIcon className="h-4 w-4" />
                  Join Discord Server
                </MagneticButton>
              )}
              <MagneticButton
                href={siteConfig.brand.subscribeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-heading gap-2 rounded-xl border border-[#D4AF37]/45 bg-[#D4AF37]/10 px-6 py-3.5 text-xs font-bold tracking-[0.16em] text-[#F7E29C] uppercase hover:border-[#F7E29C] hover:bg-[#D4AF37]/20 hover:text-white"
              >
                <YouTubeIcon className="h-4 w-4" />
                Subscribe on YouTube
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Monochrome Black & Gold Social Hub Cards */}
        <div className="gsap-stagger-group mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.socials.map((social) => {
            const Icon = iconByPlatform[social.id];
            return (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="gsap-stagger-item glass-panel glass-panel-hover group flex flex-col justify-between rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#F7E29C] transition-colors group-hover:border-[#F7E29C]/70 group-hover:bg-[#D4AF37]/20">
                      <Icon className="h-5 w-5" />
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F7E29C]" />
                  </div>

                  <h3 className="font-display mt-5 text-lg font-bold text-white group-hover:text-[#F7E29C] transition-colors">
                    {social.label}
                  </h3>
                  <p className="font-mono-hud mt-0.5 text-xs text-[#D4AF37]">
                    {social.handle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {social.description}
                  </p>
                </div>

                <span className="font-heading mt-5 inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#F7E29C] uppercase group-hover:text-white">
                  {social.cta} →
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
