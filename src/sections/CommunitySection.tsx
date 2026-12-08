import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { MagneticButton } from '../components/MagneticButton';
import { SectionHeader } from '../components/SectionHeader';
import {
  DiscordIcon,
  InstagramIcon,
  KickIcon,
  TwitchIcon,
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
  instagram: InstagramIcon,
  x: XIcon,
  kick: KickIcon,
  twitch: TwitchIcon,
};

const accentByPlatform: Record<SocialLinkItem['id'], string> = {
  youtube: 'hover:border-red-500/50 hover:shadow-[0_0_30px_rgba(239,68,68,0.18)]',
  discord: 'hover:border-indigo-400/50 hover:shadow-[0_0_30px_rgba(129,140,248,0.22)]',
  instagram: 'hover:border-pink-400/50 hover:shadow-[0_0_30px_rgba(244,114,182,0.2)]',
  x: 'hover:border-blue-400/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]',
  kick: 'hover:border-emerald-400/50 hover:shadow-[0_0_30px_rgba(52,211,153,0.18)]',
  twitch: 'hover:border-purple-400/50 hover:shadow-[0_0_30px_rgba(168,85,247,0.24)]',
};

export const CommunitySection: React.FC = () => {
  const discordLink = siteConfig.socials.find((s) => s.id === 'discord');

  return (
    <section id="community" className="relative py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-500/40 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={siteConfig.community.eyebrow}
          title={siteConfig.community.heading}
          description={siteConfig.community.description}
          align="center"
        />

        {/* Featured Discord & YouTube Banner */}
        <div className="gsap-reveal relative mt-12 overflow-hidden rounded-3xl border border-purple-500/30 bg-gradient-to-r from-[#0e1226] via-[#13112b] to-[#0d1020] p-6 sm:p-10 shadow-[0_0_60px_rgba(168,85,247,0.16)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-purple-600/25 blur-3xl"
          />
          <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <span className="font-mono-hud inline-flex items-center gap-2 rounded-full border border-indigo-400/35 bg-indigo-500/15 px-3 py-1 text-[11px] tracking-wider text-indigo-200 uppercase">
                <DiscordIcon className="h-3.5 w-3.5" />
                Official Discord &amp; YouTube Squad
              </span>
              <h3 className="font-display mt-3 text-2xl font-bold text-white sm:text-3xl">
                SQUAD UP WITH TN29LIVE
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                Join live voice lobbies for BGMI &amp; co-op challenges, get instant notifications before streams go live, and connect directly with the community.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-3">
              {discordLink && (
                <MagneticButton
                  href={discordLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-heading gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-xs font-bold tracking-[0.16em] text-white uppercase shadow-[0_0_28px_rgba(99,102,241,0.45)] hover:bg-indigo-500"
                >
                  <DiscordIcon className="h-4 w-4" />
                  Join Discord Server
                </MagneticButton>
              )}
              <MagneticButton
                href={siteConfig.brand.subscribeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-heading gap-2 rounded-xl border border-purple-400/45 bg-purple-600/20 px-6 py-3.5 text-xs font-bold tracking-[0.16em] text-white uppercase hover:bg-purple-600/35"
              >
                <YouTubeIcon className="h-4 w-4" />
                Subscribe on YouTube
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* All Social Hubs */}
        <div className="gsap-stagger-group mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.socials.map((social) => {
            const Icon = iconByPlatform[social.id];
            return (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`gsap-stagger-item glass-panel group flex flex-col justify-between rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 ${accentByPlatform[social.id]}`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition-colors group-hover:border-purple-400/40 group-hover:text-cyan-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    {social.isPlaceholder ? (
                      <span className="font-mono-hud rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 text-[10px] text-amber-200">
                        Editable URL
                      </span>
                    ) : (
                      <ArrowUpRight className="h-5 w-5 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                    )}
                  </div>

                  <h3 className="font-display mt-5 text-lg font-bold text-white">
                    {social.label}
                  </h3>
                  <p className="font-mono-hud mt-0.5 text-xs text-purple-300">
                    {social.handle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {social.description}
                  </p>
                </div>

                <span className="font-heading mt-5 inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-cyan-300 uppercase group-hover:text-white">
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
