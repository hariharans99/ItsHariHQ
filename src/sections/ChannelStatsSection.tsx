import React, { useEffect, useRef, useState } from 'react';
import { Eye, Gamepad2, Users, Video } from 'lucide-react';
import { gsap } from '../animations/gsapSetup';
import { SectionHeader } from '../components/SectionHeader';
import { useReducedMotion } from '../hooks/useReducedMotion';
import type { ChannelStats } from '../types/content';

interface ChannelStatsSectionProps {
  stats: ChannelStats;
}

interface StatCardConfig {
  id: string;
  label: string;
  value: number;
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
}

export const ChannelStatsSection: React.FC<ChannelStatsSectionProps> = ({
  stats,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const [displayValues, setDisplayValues] = useState({
    subscribers: stats.subscribers,
    totalViews: stats.totalViews,
    videosUploaded: stats.videosUploaded,
    gamesFeatured: stats.gamesFeatured,
  });

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) {
      setDisplayValues({
        subscribers: stats.subscribers,
        totalViews: stats.totalViews,
        videosUploaded: stats.videosUploaded,
        gamesFeatured: stats.gamesFeatured,
      });
      return;
    }

    const counters = {
      subscribers: 0,
      totalViews: 0,
      videosUploaded: 0,
      gamesFeatured: 0,
    };

    const ctx = gsap.context(() => {
      gsap.to(counters, {
        subscribers: stats.subscribers,
        totalViews: stats.totalViews,
        videosUploaded: stats.videosUploaded,
        gamesFeatured: stats.gamesFeatured,
        duration: 1.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
        onUpdate: () => {
          setDisplayValues({
            subscribers: Math.round(counters.subscribers),
            totalViews: Math.round(counters.totalViews),
            videosUploaded: Math.round(counters.videosUploaded),
            gamesFeatured: Math.round(counters.gamesFeatured),
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [stats, reducedMotion]);

  const cards: StatCardConfig[] = [
    {
      id: 'subscribers',
      label: 'Subscribers',
      value: displayValues.subscribers,
      icon: Users,
      accent: 'from-[#F7E29C]/20 to-[#D4AF37]/10 text-[#F7E29C] border-[#D4AF37]/35',
    },
    {
      id: 'views',
      label: 'Total Views',
      value: displayValues.totalViews,
      icon: Eye,
      accent: 'from-[#D4AF37]/20 to-[#9A6E14]/10 text-[#F7E29C] border-[#D4AF37]/35',
    },
    {
      id: 'videos',
      label: 'Videos Uploaded',
      value: displayValues.videosUploaded,
      icon: Video,
      accent: 'from-[#F7E29C]/15 to-[#9A6E14]/15 text-[#D4AF37] border-[#D4AF37]/35',
    },
    {
      id: 'games',
      label: 'Games Featured',
      value: displayValues.gamesFeatured,
      icon: Gamepad2,
      accent: 'from-[#D4AF37]/20 to-[#F7E29C]/10 text-[#F7E29C] border-[#D4AF37]/35',
    },
  ];

  return (
    <section id="stats" ref={sectionRef} className="relative scroll-mt-20 py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="06 // CHANNEL TELEMETRY"
            title="GROWING EVERY STREAM."
            description="Authentic HARI HQ channel metrics synced directly from YouTube Data API v3 when configured, or from our editable channel baseline."
          />

          <span className="font-mono-hud inline-flex items-center gap-2 self-start rounded-full border border-[#D4AF37]/25 bg-white/[0.03] px-3.5 py-1.5 text-[11px] text-zinc-300 lg:self-auto">
            <span className="h-2 w-2 rounded-full bg-[#D4AF37]" />
            {stats.source === 'youtube-api'
              ? stats.lastUpdated
              : `Channel Snapshot (${stats.lastUpdated}) • Editable in siteConfig.ts`}
          </span>
        </div>

        <div className="gsap-stagger-group mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                className="gsap-stagger-item glass-panel glass-panel-hover relative overflow-hidden rounded-2xl p-6"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-[#D4AF37]/12 blur-2xl"
                />
                <div
                  className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl border bg-gradient-to-br ${card.accent}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <p className="font-display text-3xl font-black tracking-tight text-gold-gradient sm:text-4xl">
                  {card.value.toLocaleString()}
                </p>
                <p className="font-heading mt-2 text-sm font-semibold tracking-wider text-zinc-300 uppercase">
                  {card.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
