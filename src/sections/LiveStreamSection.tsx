import React, { useEffect, useState } from 'react';
import { Bell, ExternalLink, Play, Radio } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { DiscordIcon, KickIcon, YouTubeIcon } from '../components/SocialIcons';
import {
  getYoutubeEmbedUrl,
  getYoutubeThumbnail,
  getYoutubeWatchUrl,
  siteConfig,
} from '../config/siteConfig';
import type { LiveStatusData, VideoItem } from '../types/content';

interface LiveStreamSectionProps {
  liveStatus: LiveStatusData;
  latestVideo?: VideoItem;
}

export const LiveStreamSection: React.FC<LiveStreamSectionProps> = ({
  liveStatus,
  latestVideo,
}) => {
  const [playerActive, setPlayerActive] = useState(false);

  const isLive = liveStatus.isLive && Boolean(liveStatus.liveVideoId);
  const replayVideoId = latestVideo?.videoId || siteConfig.liveStream.featuredVodId;
  const replayTitle = latestVideo?.title || siteConfig.liveStream.featuredVodTitle;

  const activeVideoId =
    isLive && liveStatus.liveVideoId ? liveStatus.liveVideoId : replayVideoId;
  const activeTitle =
    isLive && liveStatus.liveTitle ? liveStatus.liveTitle : replayTitle;

  const [thumbSrc, setThumbSrc] = useState(
    getYoutubeThumbnail(activeVideoId, 'maxresdefault'),
  );

  useEffect(() => {
    setThumbSrc(getYoutubeThumbnail(activeVideoId, 'maxresdefault'));
  }, [activeVideoId]);

  const discordSocial = siteConfig.socials.find((s) => s.id === 'discord');
  const kickSocial = siteConfig.socials.find((s) => s.id === 'kick');

  const fallbackThumb = () => {
    const hq = getYoutubeThumbnail(activeVideoId, 'hqdefault');
    if (thumbSrc !== hq) setThumbSrc(hq);
  };

  return (
    <section
      id="live"
      className="relative scroll-mt-20 border-t border-white/[0.06] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow={siteConfig.liveStream.eyebrow}
            title={siteConfig.liveStream.heading}
            description="Check whether @ItsHariHQ is live right now, or launch the latest recorded stream replay on demand."
          />

          <div
            className={`inline-flex items-center gap-2 self-start rounded-full border px-4 py-1.5 text-sm font-medium lg:self-auto ${
              isLive
                ? 'border-red-500/60 bg-red-500/12 text-red-200'
                : 'border-white/12 bg-white/[0.03] text-zinc-300'
            }`}
          >
            <span className="relative flex h-2 w-2">
              {isLive && (
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-red-500" />
              )}
              <span
                className={`relative inline-flex h-2 w-2 rounded-full ${
                  isLive ? 'bg-red-500' : 'bg-[#D4AF37]'
                }`}
              />
            </span>
            <span>{isLive ? 'Live on YouTube now' : 'Channel currently offline'}</span>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Click-to-Mount Theater Stage (zero eager offline YouTube errors) */}
          <div className="lg:col-span-8">
            <div className="surface-card flex h-full flex-col overflow-hidden rounded-xl">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <Radio
                    className={`h-4 w-4 ${
                      isLive ? 'text-red-500 animate-pulse' : 'text-[#D4AF37]'
                    }`}
                  />
                  <span className="text-[15px] font-semibold text-white">
                    {isLive ? 'Live YouTube Broadcast' : 'Latest Broadcast Replay'}
                  </span>
                </div>

                <span className="tabular-nums text-sm text-zinc-400">
                  {isLive
                    ? 'Streaming live'
                    : latestVideo?.displayDate
                    ? `Recorded ${latestVideo.displayDate}`
                    : 'On-demand replay'}
                </span>
              </div>

              <div className="relative aspect-video w-full bg-[#09090b]">
                {playerActive ? (
                  <iframe
                    src={getYoutubeEmbedUrl(activeVideoId, true)}
                    title={activeTitle}
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                ) : (
                  <div className="relative h-full w-full overflow-hidden">
                    <img
                      src={thumbSrc}
                      alt={activeTitle}
                      loading="lazy"
                      onError={fallbackThumb}
                      onLoad={(e) => {
                        if (e.currentTarget.naturalWidth <= 120) {
                          fallbackThumb();
                        }
                      }}
                      className="h-full w-full object-cover opacity-22 blur-[1px]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070708] via-[#070708]/85 to-[#070708]/72" />

                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                      <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#070708]/85 px-3.5 py-1 text-xs sm:text-sm font-medium text-zinc-200">
                        <span
                          className={`h-2 w-2 rounded-full ${
                            isLive ? 'bg-red-500 animate-pulse' : 'bg-zinc-400'
                          }`}
                        />
                        {isLive
                          ? 'Live broadcast ready'
                          : `${siteConfig.brand.handle} is offline right now`}
                      </span>

                      <h3 className="font-display max-w-xl text-lg font-semibold text-white sm:text-2xl">
                        {activeTitle}
                      </h3>

                      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                        <button
                          type="button"
                          onClick={() => setPlayerActive(true)}
                          className="inline-flex items-center gap-2 rounded-xl border border-[#F7E29C]/55 bg-[#D4AF37]/15 px-5 py-2.5 text-sm font-semibold text-[#F7E29C] transition-colors hover:bg-[#D4AF37]/25 hover:text-white cursor-pointer"
                        >
                          <Play className="h-4 w-4 fill-current" />
                          <span>
                            {isLive ? 'Load live stream' : 'Watch latest replay'}
                          </span>
                        </button>

                        <a
                          href={
                            isLive && liveStatus.liveVideoId
                              ? getYoutubeWatchUrl(liveStatus.liveVideoId)
                              : siteConfig.brand.livePageUrl
                          }
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-white/30 hover:text-white"
                        >
                          <span>YouTube Live</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] px-5 py-3.5">
                <span className="text-[13px] text-zinc-400">
                  {playerActive
                    ? activeTitle
                    : 'On-demand playback — zero background tracking until you press play'}
                </span>

                <div className="flex items-center gap-2.5">
                  <a
                    href={getYoutubeWatchUrl(activeVideoId)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F7E29C] transition-colors hover:text-white"
                  >
                    <YouTubeIcon className="h-4 w-4" />
                    <span>Open on YouTube</span>
                  </a>
                  {kickSocial && (
                    <>
                      <span aria-hidden="true" className="text-zinc-600">·</span>
                      <a
                        href={kickSocial.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-300 transition-colors hover:text-white"
                      >
                        <KickIcon className="h-3.5 w-3.5" />
                        <span>Kick</span>
                      </a>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Authentic Broadcast Cadence & Alerts (matched height) */}
          <div className="lg:col-span-4">
            <div className="surface-card flex h-full flex-col justify-between gap-6 rounded-xl p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#F7E29C]">
                    <Bell className="h-4 w-4 text-[#D4AF37]" />
                    <span>Stream cadence &amp; alerts</span>
                  </span>
                  <span className="text-xs sm:text-sm text-zinc-400">
                    {siteConfig.brand.handle}
                  </span>
                </div>

                <h3 className="font-display mt-4 text-xl font-semibold text-white">
                  {siteConfig.liveStream.cadence.headline}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-zinc-300">
                  {siteConfig.liveStream.cadence.summary}
                </p>

                <div className="mt-6">
                  <span className="block text-sm font-medium text-zinc-400">
                    Regular stream rotation
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {siteConfig.liveStream.cadence.rotation.map((game) => (
                      <span
                        key={game}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-3 py-1 text-[13px] font-medium text-zinc-200"
                      >
                        {game}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-3 border-t border-white/[0.08] pt-5">
                <p className="text-[13px] leading-relaxed text-zinc-400">
                  {siteConfig.liveStream.cadence.note}
                </p>

                <div className="flex flex-col gap-2.5">
                  {discordSocial && (
                    <a
                      href={discordSocial.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-4 py-2.5 text-sm font-semibold text-[#F7E29C] transition-colors hover:border-[#F7E29C]/65 hover:bg-[#D4AF37]/18"
                    >
                      <DiscordIcon className="h-4 w-4" />
                      <span>Get live pings on Discord</span>
                    </a>
                  )}
                  <a
                    href={siteConfig.brand.subscribeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.03] px-4 py-2.5 text-sm font-semibold text-zinc-200 transition-colors hover:border-white/30 hover:text-white"
                  >
                    <YouTubeIcon className="h-4 w-4" />
                    <span>Turn on YouTube alerts</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
