import React from 'react';
import { ArrowUpRight } from 'lucide-react';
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
  return (
    <section
      id="community"
      className="relative scroll-mt-20 border-t border-white/[0.06] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={siteConfig.community.eyebrow}
          title={siteConfig.community.heading}
          description={siteConfig.community.description}
          align="center"
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.socials.map((social) => {
            const Icon = iconByPlatform[social.id];
            const isPrimaryHub =
              social.id === 'youtube' || social.id === 'discord';
            return (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`surface-card surface-card-hover group flex flex-col justify-between rounded-xl p-6 ${
                  isPrimaryHub ? 'border-t-2 border-t-[#D4AF37]/65' : ''
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#D4AF37]/28 bg-[#D4AF37]/10 text-[#F7E29C] transition-colors group-hover:border-[#F7E29C]/60">
                      <Icon className="h-5 w-5" />
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F7E29C]" />
                  </div>

                  <h3 className="font-display mt-5 text-lg font-semibold text-white transition-colors group-hover:text-[#F7E29C]">
                    {social.label}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-[#D4AF37]">
                    {social.handle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                    {social.description}
                  </p>
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F7E29C] transition-colors group-hover:text-white">
                  <span>{social.cta}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
