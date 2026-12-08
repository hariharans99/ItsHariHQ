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
    <footer className="relative border-t border-[#D4AF37]/20 bg-[#040405] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a href="#home" aria-label="Back to top">
              <BrandLogo size="lg" showTagline animated />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">
              {siteConfig.brand.heroSupport} Official home for live gameplay, co-op story playlists, and community gaming adventures.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="font-mono-hud text-xs font-semibold tracking-[0.2em] text-[#D4AF37] uppercase">
              Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-zinc-400 transition-colors hover:text-[#F7E29C]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#live"
                  className="text-zinc-400 transition-colors hover:text-[#F7E29C]"
                >
                  Live Stream
                </a>
              </li>
            </ul>
          </div>

          {/* Socials Column */}
          <div className="md:col-span-4">
            <h3 className="font-mono-hud text-xs font-semibold tracking-[0.2em] text-[#F7E29C] uppercase">
              Connect Across Platforms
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
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF37]/25 bg-white/[0.03] text-zinc-300 transition-all hover:border-[#F7E29C]/70 hover:bg-[#D4AF37]/15 hover:text-[#F7E29C]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
            <p className="font-mono-hud mt-4 text-xs text-zinc-500">
              {siteConfig.brand.tagline}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#D4AF37]/15 pt-8 text-xs text-zinc-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {siteConfig.brand.name}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a
              href={siteConfig.brand.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F7E29C] transition-colors"
            >
              YouTube ({siteConfig.brand.handle})
            </a>
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="hover:text-[#F7E29C] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
