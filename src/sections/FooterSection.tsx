import React from 'react';
import { BrandLogo } from '../components/BrandLogo';
import {
  DiscordIcon,
  KickIcon,
  XIcon,
  YouTubeIcon,
} from '../components/SocialIcons';
import { siteConfig } from '../config/siteConfig';
import type { SocialLinkItem } from '../types/content';

interface FooterSectionProps {
  onOpenPrivacy: () => void;
}

const iconMap: Record<
  SocialLinkItem['id'],
  React.ComponentType<{ className?: string }>
> = {
  youtube: YouTubeIcon,
  discord: DiscordIcon,
  x: XIcon,
  kick: KickIcon,
};

export const FooterSection: React.FC<FooterSectionProps> = ({ onOpenPrivacy }) => {
  return (
    <footer className="relative border-t border-white/[0.08] bg-[#050506] pt-14 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <a href="#home" aria-label="Back to top">
              <BrandLogo size="lg" showTagline />
            </a>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-zinc-400">
              Official home for @ItsHariHQ live streams, co-op story campaigns, competitive squads, and stream tech builds.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold tracking-wide text-[#F7E29C]">
              Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-[15px]">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-zinc-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#live"
                  className="text-zinc-400 transition-colors hover:text-white"
                >
                  Live Broadcast
                </a>
              </li>
            </ul>
          </div>

          {/* Platforms */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold tracking-wide text-[#F7E29C]">
              Platforms
            </h3>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {siteConfig.socials.map((social) => {
                const Icon = iconMap[social.id];
                return (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} (${social.handle})`}
                    title={social.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/12 bg-white/[0.03] text-zinc-300 transition-colors hover:border-[#D4AF37]/60 hover:text-[#F7E29C]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
            <p className="mt-4 text-sm text-zinc-400">
              {siteConfig.brand.location} · {siteConfig.brand.languages.join(' & ')}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-8 text-sm text-zinc-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.brand.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href={siteConfig.brand.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#F7E29C]"
            >
              YouTube ({siteConfig.brand.handle})
            </a>
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="transition-colors hover:text-[#F7E29C] cursor-pointer"
            >
              Privacy Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
