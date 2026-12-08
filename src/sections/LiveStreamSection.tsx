import React from 'react';
import { CalendarClock, ExternalLink, Play, Radio, Tv } from 'lucide-react';
import { MagneticButton } from '../components/MagneticButton';
import { SectionHeader } from '../components/SectionHeader';
import { getYoutubeEmbedUrl, getYoutubeWatchUrl, siteConfig } from '../config/siteConfig';
import type { LiveStatusData } from '../types/content';

interface LiveStreamSectionProps {
  liveStatus: LiveStatusData;
  isApiConfigured: boolean;
}

export const LiveStreamSection: React.FC<LiveStreamSectionProps> = ({
  liveStatus,
  isApiConfigured,
}) => {
  const isLive = liveStatus.isLive && Boolean(liveStatus.liveVideoId);
  const activeVideoId = isLive
    ? (liveStatus.liveVideoId as string)
    : siteConfig.liveStream.featuredVodId;
  const activeTitle = isLive
    ? liveStatus.liveTitle || 'TN29LIVE Stream'
    : siteConfig.liveStream.featuredVodTitle;

  const kickSocial = siteConfig.socials.find((s) => s.id === 'kick');
  const twitchSocial = siteConfig.socials.find((s) => s.id === 'twitch');

  return (
    <section id="live" className="relative py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-500/40 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow={siteConfig.liveStream.eyebrow}
            title={siteConfig.liveStream.heading}
            description={
              isLive
                ? 'TN29LIVE is currently broadcasting live. Jump into the arena, drop a message in chat, and squad up.'
                : 'Catch the latest full-stream replay below or review the upcoming weekly broadcast schedule. Live indicator activates automatically only when an active broadcast is verified.'
            }
          />

          {/* Truthful Status Badge — NEVER fakes LIVE */}
          <div
            className={`font-mono-hud inline-flex items-center gap-2.5 self-start rounded-full border px-4 py-2 text-xs font-semibold tracking-[0.18em] uppercase lg:self-auto ${
              isLive
                ? 'border-red-500/70 bg-red-500/15 text-red-200 shadow-[0_0_28px_rgba(239,68,68,0.4)]'
                : 'border-white/15 bg-white/5 text-slate-300'
            }`}
          >
            <span className="relative flex h-2.5 w-2.5">
              {isLive && (
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-red-500" />
              )}
              <span
                className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                  isLive ? 'bg-red-500' : 'bg-slate-400'
                }`}
              />
            </span>
            {isLive
              ? 'LIVE NOW — VERIFIED BROADCAST'
              : isApiConfigured
              ? 'OFFLINE // NO ACTIVE STREAM'
              : 'STREAM STANDBY // VOD REPLAY'}
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Embedded YouTube Player */}
          <div className="lg:col-span-8">
            <div className="glass-panel overflow-hidden rounded-3xl border border-purple-500/25 shadow-[0_0_60px_rgba(59,130,246,0.14)]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
                <div className="flex items-center gap-2.5">
                  <Radio
                    className={`h-4 w-4 ${
                      isLive ? 'text-red-500 animate-pulse' : 'text-cyan-400'
                    }`}
                  />
                  <span className="font-heading text-sm font-bold text-white">
                    {isLive ? 'Active YouTube Live Feed' : 'Featured Stream Replay (VOD)'}
                  </span>
                </div>
                <span className="font-mono-hud text-[11px] text-slate-400">
                  {siteConfig.brand.handle}
                </span>
              </div>

              <div className="relative aspect-video w-full bg-black">
                <iframe
                  src={getYoutubeEmbedUrl(activeVideoId, false)}
                  title={activeTitle}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; compute-pressure"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
                <p className="font-heading text-sm font-semibold text-slate-200 line-clamp-1">
                  {activeTitle}
                </p>

                <div className="flex flex-wrap items-center gap-2.5">
                  <MagneticButton
                    href={
                      isLive
                        ? getYoutubeWatchUrl(activeVideoId)
                        : `${siteConfig.brand.youtubeUrl}/streams`
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`font-heading gap-2 rounded-xl px-5 py-2.5 text-xs font-bold tracking-wider text-white uppercase transition-all ${
                      isLive
                        ? 'bg-gradient-to-r from-red-600 to-rose-600 shadow-[0_0_24px_rgba(239,68,68,0.5)]'
                        : 'bg-gradient-to-r from-blue-600 to-purple-600 shadow-[0_0_24px_rgba(168,85,247,0.35)]'
                    }`}
                  >
                    <Play className="h-3.5 w-3.5 fill-white" />
                    {isLive ? 'Watch Live Now' : 'Check Live on YouTube'}
                  </MagneticButton>

                  {kickSocial && (
                    <a
                      href={kickSocial.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-heading inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs font-semibold text-slate-200 uppercase hover:border-purple-400/50 hover:text-white"
                    >
                      Kick
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {twitchSocial && (
                    <a
                      href={twitchSocial.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-heading inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs font-semibold text-slate-200 uppercase hover:border-purple-400/50 hover:text-white"
                    >
                      Twitch
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Upcoming Stream Placeholder + Streaming Schedule */}
          <div className="flex flex-col gap-5 lg:col-span-4">
            {/* Upcoming Stream Placeholder */}
            <div className="glass-panel rounded-2xl border border-blue-500/25 p-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono-hud inline-flex items-center gap-2 text-[11px] font-semibold tracking-wider text-cyan-400 uppercase">
                  <CalendarClock className="h-4 w-4" />
                  Upcoming Stream
                </span>
                <span className="font-mono-hud rounded-md bg-white/5 px-2 py-0.5 text-[10px] text-slate-400">
                  STANDBY
                </span>
              </div>
              <h3 className="font-heading text-lg font-bold text-white">
                {siteConfig.liveStream.upcomingStream.title}
              </h3>
              <p className="mt-1 text-xs font-semibold text-purple-300">
                Featured: {siteConfig.liveStream.upcomingStream.game}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
                {siteConfig.liveStream.upcomingStream.timingNote}
              </p>
            </div>

            {/* Weekly Broadcast Schedule */}
            <div className="glass-panel flex-1 rounded-2xl p-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono-hud inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-purple-300 uppercase">
                  <Tv className="h-4 w-4" />
                  Streaming Schedule
                </span>
              </div>

              <div className="space-y-3">
                {siteConfig.liveStream.schedule.map((slot) => (
                  <div
                    key={slot.id}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5 transition-colors hover:border-purple-400/35"
                  >
                    <div className="font-mono-hud flex items-center justify-between text-[11px]">
                      <span className="font-semibold text-cyan-300">{slot.day}</span>
                      <span className="text-slate-400">{slot.time}</span>
                    </div>
                    <p className="font-heading mt-1 text-sm font-bold text-white">
                      {slot.title}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {slot.game} — {slot.mode}
                    </p>
                  </div>
                ))}
              </div>

              <p className="font-mono-hud mt-4 text-[10px] leading-relaxed text-slate-500">
                {siteConfig.liveStream.scheduleDisclaimer}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
