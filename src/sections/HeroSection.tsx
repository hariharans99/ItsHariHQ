import React, { Suspense, lazy, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Gamepad2, Radio, Sparkles } from 'lucide-react';
import { gsap } from '../animations/gsapSetup';
import { MagneticButton } from '../components/MagneticButton';
import { YouTubeIcon } from '../components/SocialIcons';
import { siteConfig } from '../config/siteConfig';
import { useReducedMotion } from '../hooks/useReducedMotion';
import type { LiveStatusData } from '../types/content';

const HeroCanvas3D = lazy(() =>
  import('../components/HeroCanvas3D').then((m) => ({ default: m.HeroCanvas3D })),
);

interface HeroSectionProps {
  liveStatus: LiveStatusData;
  introFinished: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  liveStatus,
  introFinished,
}) => {
  const heroRef = useRef<HTMLElement>(null);
  const bgParallaxRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !introFinished || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      if (bgParallaxRef.current) {
        gsap.to(bgParallaxRef.current, {
          yPercent: 18,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, [introFinished, reducedMotion]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16"
    >
      {/* Parallax subtle atmospheric backdrop using HARI HQ silk banner */}
      <div
        ref={bgParallaxRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-28"
      >
        <img
          src={siteConfig.brand.bannerImage}
          alt=""
          className="h-full w-full object-cover object-center scale-110 blur-[1px] sepia-[0.25] contrast-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/80 via-[#050505]/70 to-[#050505]" />
      </div>

      {/* Interactive 3D Molten Gold Horizon & Gold-Dust Embers */}
      <Suspense fallback={null}>
        <HeroCanvas3D />
      </Suspense>

      {/* Subtle scanlines & vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 hud-scanlines bg-[radial-gradient(ellipse_at_center,transparent_30%,#050505_95%)]"
      />

      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Hero Copy */}
          <div className="lg:col-span-8">
            <div className="hero-stagger mb-6 flex flex-wrap items-center gap-3">
              {/* Live Streaming Status Indicator */}
              <a
                href="#live"
                className={`font-mono-hud inline-flex items-center gap-2.5 rounded-full border px-4 py-1.5 text-xs font-medium tracking-[0.18em] uppercase backdrop-blur-md transition-all ${
                  liveStatus.isLive
                    ? 'border-red-500/60 bg-red-500/15 text-red-200 shadow-[0_0_25px_rgba(239,68,68,0.35)]'
                    : 'border-[#D4AF37]/35 bg-[#D4AF37]/10 text-[#F7E29C] hover:border-[#F7E29C]/70'
                }`}
              >
                <span className="relative flex h-2.5 w-2.5">
                  {liveStatus.isLive && (
                    <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-red-500" />
                  )}
                  <span
                    className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                      liveStatus.isLive ? 'bg-red-500' : 'bg-[#D4AF37]'
                    }`}
                  />
                </span>
                {liveStatus.isLive
                  ? 'LIVE ON YOUTUBE NOW'
                  : 'LIVE STREAM // @ItsHariHQ'}
              </a>

              <span className="font-mono-hud inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/20 bg-white/[0.04] px-3.5 py-1.5 text-xs tracking-wider text-zinc-200">
                <Radio className="h-3.5 w-3.5 text-[#D4AF37]" />
                {siteConfig.brand.handle}
              </span>
            </div>

            <div className="hero-stagger mb-3 inline-flex items-center gap-3">
              <span className="font-mono-hud inline-flex items-center gap-2 text-[11px] tracking-[0.26em] text-[#D4AF37] uppercase">
                <span className="h-2 w-2 rotate-45 bg-gradient-to-tr from-[#9A6E14] to-[#F7E29C]" />
                OFFICIAL GAMING CREATOR &amp; STREAM ARENA
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="hero-stagger font-display hero-title-glow text-5xl font-black tracking-[0.06em] text-white sm:text-7xl lg:text-8xl">
              {siteConfig.brand.name}
            </h1>

            {/* Tagline */}
            <p className="hero-stagger font-heading mt-4 text-xl font-bold tracking-[0.28em] text-gold-gradient uppercase sm:text-3xl">
              {siteConfig.brand.tagline}
            </p>

            {/* Supporting Text */}
            <p className="hero-stagger mt-5 max-w-2xl text-base leading-relaxed text-zinc-200 sm:text-xl">
              {siteConfig.brand.heroSupport}{' '}
              <span className="text-zinc-400">
                Competitive battlegrounds, co-op adventures, multiplayer horror, and interactive Tamil &amp; English live streams.
              </span>
            </p>

            {/* Hero Action Buttons */}
            <div className="hero-stagger mt-9 flex flex-wrap items-center gap-4">
              <MagneticButton
                href={siteConfig.brand.subscribeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold-foil font-heading rounded-xl px-7 py-4 text-sm font-bold tracking-[0.16em] uppercase"
              >
                <span className="relative z-10 flex items-center gap-2.5">
                  <YouTubeIcon className="h-5 w-5" />
                  Subscribe on YouTube
                </span>
              </MagneticButton>

              <MagneticButton
                href="#games"
                className="font-heading gap-2.5 rounded-xl border border-[#D4AF37]/45 bg-[#0b0b0d]/85 px-7 py-4 text-sm font-bold tracking-[0.16em] text-[#F7E29C] uppercase backdrop-blur-md transition-all hover:border-[#F7E29C] hover:bg-[#D4AF37]/12 hover:text-white"
              >
                <Gamepad2 className="h-5 w-5 text-[#D4AF37]" />
                Explore Games
              </MagneticButton>
            </div>

            {/* Channel Focus Chips */}
            <div className="hero-stagger mt-10 flex flex-wrap items-center gap-2.5">
              {siteConfig.brand.keywords.map((tag) => (
                <span
                  key={tag}
                  className="font-mono-hud rounded-lg border border-[#D4AF37]/20 bg-white/[0.03] px-3 py-1.5 text-xs text-zinc-300 backdrop-blur-sm"
                >
                  # {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right HUD Feature Card */}
          <div className="hero-stagger relative z-30 lg:col-span-4">
            <div className="relative overflow-hidden rounded-2xl border border-[#D4AF37]/30 bg-[#0a0a0c]/92 p-6 backdrop-blur-xl shadow-[0_20px_70px_rgba(0,0,0,0.9),0_0_45px_rgba(212,175,55,0.14)]">
              <div
                aria-hidden="true"
                className="absolute -top-20 -right-20 h-44 w-44 rounded-full bg-[#D4AF37]/15 blur-3xl"
              />
              <div className="relative flex items-center gap-4 border-b border-[#D4AF37]/20 pb-5">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 border-[#D4AF37]/70 shadow-[0_0_24px_rgba(212,175,55,0.35)]">
                  <img
                    src={siteConfig.brand.avatarImage}
                    alt="HARI HQ Creator Portrait"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <span className="font-mono-hud inline-flex items-center gap-1 text-[10px] tracking-[0.2em] text-[#D4AF37] uppercase">
                    <Sparkles className="h-3 w-3" />
                    CREATOR HUD
                  </span>
                  <h2 className="font-display text-lg font-bold text-white">
                    {siteConfig.brand.displayName}
                  </h2>
                  <p className="font-mono-hud text-xs text-zinc-400">
                    {siteConfig.brand.location} • {siteConfig.brand.languages.join(' / ')}
                  </p>
                </div>
              </div>

              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="font-mono-hud text-xs text-zinc-400 uppercase">Primary Arena</dt>
                  <dd className="font-heading font-semibold text-white">BGMI • GTA V • PUBG PC</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="font-mono-hud text-xs text-zinc-400 uppercase">Co-op &amp; Horror</dt>
                  <dd className="font-heading font-semibold text-[#F7E29C]">It Takes Two • A Way Out</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="font-mono-hud text-xs text-zinc-400 uppercase">Broadcast Tech</dt>
                  <dd className="font-heading font-semibold text-[#D4AF37]">Ollama + Gemma AI</dd>
                </div>
              </dl>

              <div className="mt-6 flex items-center justify-between rounded-xl border border-[#D4AF37]/20 bg-black/50 px-4 py-3">
                <span className="font-mono-hud text-[11px] tracking-wider text-zinc-300 uppercase">
                  Active Since {siteConfig.brand.joinedDate}
                </span>
                <a
                  href="#videos"
                  className="font-heading text-xs font-bold tracking-wider text-[#F7E29C] uppercase hover:text-white"
                >
                  Latest Drops →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Animated Scroll-Down Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll down to About HARI HQ"
        animate={reducedMotion ? undefined : { y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 text-zinc-400 hover:text-[#F7E29C] transition-colors"
      >
        <span className="font-mono-hud text-[10px] tracking-[0.28em] uppercase">Scroll</span>
        <span className="flex h-9 w-6 items-start justify-center rounded-full border border-[#D4AF37]/50 p-1">
          <ChevronDown className="h-3.5 w-3.5 text-[#F7E29C]" />
        </span>
      </motion.a>
    </section>
  );
};
