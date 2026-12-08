import React, { useState } from 'react';
import { CalendarClock, ExternalLink, Play, Radio, Tv } from 'lucide-react';
import { MagneticButton } from '../components/MagneticButton';
import { SectionHeader } from '../components/SectionHeader';
import {
  getYoutubeChannelLiveEmbedUrl,
  getYoutubeEmbedUrl,
  getYoutubeWatchUrl,
  siteConfig,
} from '../config/siteConfig';
import type { LiveStatusData } from '../types/content';

interface LiveStreamSectionProps {
  liveStatus: LiveStatusData;
  isApiConfigured: boolean;
}

export const LiveStreamSection: React.FC<LiveStreamSectionProps> = ({
  liveStatus,
}) => {
  const [playerMode, setPlayerMode] = useState<'channel-live' | 'vod'>(
    'channel-live',
  );

  const isApiLive = liveStatus.isLive && Boolean(liveStatus.liveVideoId);

  const embedUrl =
    playerMode === 'vod'
      ? getYoutubeEmbedUrl(siteConfig.liveStream.featuredVodId, false)
      : isApiLive && liveStatus.liveVideoId
      ? getYoutubeEmbedUrl(liveStatus.liveVideoId, false)
      : getYoutubeChannelLiveEmbedUrl(siteConfig.brand.channelId, false);

  const playerTitle =
    playerMode === 'vod'
      ? siteConfig.liveStream.featuredVodTitle
      : isApiLive && liveStatus.liveTitle
      ? liveStatus.liveTitle
      : `${siteConfig.brand.name} — Live Broadcast Feed (${siteConfig.brand.channelId})`;

  const kickSocial = siteConfig.socials.find((s) => s.id === 'kick');

  return (
    <section id="live" className="relative scroll-mt-20 py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow={siteConfig.liveStream.eyebrow}
            title={siteConfig.liveStream.heading}
            description="Watch the active @ItsHariHQ live broadcast directly below powered by YouTube Channel Live Stream, or switch to a recent stream replay anytime."
          />

          <div
            className={`font-mono-hud inline-flex items-center gap-2.5 self-start rounded-full border px-4 py-2 text-xs font-semibold tracking-[0.18em] uppercase lg:self-auto ${
              isApiLive
                ? 'border-red-500/70 bg-red-500/15 text-red-200 shadow-[0_0_28px_rgba(239,68,68,0.4)]'
                : 'border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#F7E29C]'
            }`}
          >
            <span className="relative flex h-2.5 w-2.5">
              {isApiLive && (
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-red-500" />
              )}
              <span
                className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                  isApiLive ? 'bg-red-500' : 'bg-[#D4AF37]'
                }`}
              />
            </span>
            {isApiLive
              ? 'LIVE NOW — VERIFIED BROADCAST'
              : 'CHANNEL LIVE PLAYER // @ItsHariHQ'}
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Embedded Live Stream Player */}
          <div className="lg:col-span-8">
            <div className="glass-panel overflow-hidden rounded-3xl border border-[#D4AF37]/30 shadow-[0_0_60px_rgba(212,175,55,0.12)]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D4AF37]/20 px-5 py-4">
                <div className="flex items-center gap-2.5">
                  <Radio
                    className={`h-4 w-4 ${
                      isApiLive ? 'text-red-500 animate-pulse' : 'text-[#D4AF37]'
                    }`}
                  />
                  <span className="font-heading text-sm font-bold text-white">
                    {playerMode === 'channel-live'
                      ? 'Current Live Stream Feed'
                      : 'Recent Stream Replay (VOD)'}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 rounded-xl border border-[#D4AF37]/25 bg-black/60 p-1">
                  <button
                    type="button"
                    onClick={() => setPlayerMode('channel-live')}
                    className={`font-mono-hud rounded-lg px-3 py-1 text-[11px] font-semibold uppercase transition-colors cursor-pointer ${
                      playerMode === 'channel-live'
                        ? 'bg-gradient-to-r from-[#F7E29C] via-[#D4AF37] to-[#A67C1E] text-[#050505]'
                        : 'text-zinc-400 hover:text-[#F7E29C]'
                    }`}
                  >
                    Live Feed
                  </button>
                  <button
                    type="button"
                    onClick={() => setPlayerMode('vod')}
                    className={`font-mono-hud rounded-lg px-3 py-1 text-[11px] font-semibold uppercase transition-colors cursor-pointer ${
                      playerMode === 'vod'
                        ? 'bg-gradient-to-r from-[#F7E29C] via-[#D4AF37] to-[#A67C1E] text-[#050505]'
                        : 'text-zinc-400 hover:text-[#F7E29C]'
                    }`}
                  >
                    VOD Replay
                  </button>
                </div>
              </div>

              <div className="relative aspect-video w-full bg-black">
                <iframe
                  key={embedUrl}
                  src={embedUrl}
                  title={playerTitle}
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; compute-pressure"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
                <p className="font-heading text-sm font-semibold text-zinc-200 line-clamp-1">
                  {playerTitle}
                </p>

                <div className="flex flex-wrap items-center gap-2.5">
                  <MagneticButton
                    href={
                      isApiLive && liveStatus.liveVideoId
                        ? getYoutubeWatchUrl(liveStatus.liveVideoId)
                        : siteConfig.brand.livePageUrl
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold-foil font-heading gap-2 rounded-xl px-5 py-2.5 text-xs font-bold tracking-wider uppercase"
                  >
                    <Play className="h-3.5 w-3.5 fill-[#050505]" />
                    Watch Live on YouTube
                  </MagneticButton>

                  {kickSocial && (
                    <a
                      href={kickSocial.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-heading inline-flex items-center gap-1.5 rounded-xl border border-[#D4AF37]/30 bg-white/[0.04] px-3.5 py-2.5 text-xs font-semibold text-zinc-200 uppercase hover:border-[#F7E29C] hover:text-[#F7E29C]"
                    >
                      Kick
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Upcoming Stream + Streaming Schedule */}
          <div className="flex flex-col gap-5 lg:col-span-4">
            <div className="glass-panel rounded-2xl border border-[#D4AF37]/25 p-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono-hud inline-flex items-center gap-2 text-[11px] font-semibold tracking-wider text-[#F7E29C] uppercase">
                  <CalendarClock className="h-4 w-4 text-[#D4AF37]" />
                  Upcoming Stream
                </span>
                <span className="font-mono-hud rounded-md border border-[#D4AF37]/20 bg-white/[0.03] px-2 py-0.5 text-[10px] text-zinc-400">
                  {siteConfig.brand.handle}
                </span>
              </div>
              <h3 className="font-heading text-lg font-bold text-white">
                {siteConfig.liveStream.upcomingStream.title}
              </h3>
              <p className="mt-1 text-xs font-semibold text-[#D4AF37]">
                Featured: {siteConfig.liveStream.upcomingStream.game}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
                {siteConfig.liveStream.upcomingStream.timingNote}
              </p>
            </div>

            <div className="glass-panel flex-1 rounded-2xl p-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono-hud inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#F7E29C] uppercase">
                  <Tv className="h-4 w-4 text-[#D4AF37]" />
                  Streaming Schedule
                </span>
              </div>

              <div className="space-y-3">
                {siteConfig.liveStream.schedule.map((slot) => (
                  <div
                    key={slot.id}
                    className="rounded-xl border border-[#D4AF37]/15 bg-white/[0.02] p-3.5 transition-colors hover:border-[#F7E29C]/45"
                  >
                    <div className="font-mono-hud flex items-center justify-between text-[11px]">
                      <span className="font-semibold text-[#F7E29C]">{slot.day}</span>
                      <span className="text-zinc-400">{slot.time}</span>
                    </div>
                    <p className="font-heading mt-1 text-sm font-bold text-white">
                      {slot.title}
                    </p>
                    <p className="mt-0.5 text-xs text-zinc-400">
                      {slot.game} — {slot.mode}
                    </p>
                  </div>
                ))}
              </div>

              <p className="font-mono-hud mt-4 text-[10px] leading-relaxed text-zinc-500">
                {siteConfig.liveStream.scheduleDisclaimer}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
