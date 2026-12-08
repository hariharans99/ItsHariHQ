import React, { Suspense, lazy, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Gamepad2, Radio, Sparkles } from 'lucide-react';
import { gsap } from '../animations/gsapSetup';
import { MagneticButton } from '../components/MagneticButton';
import { YouTubeIcon } from '../components/SocialIcons';

const HeroCanvas3D = lazy(() =>
  import('../components/HeroCanvas3D').then((m) => ({ default: m.HeroCanvas3D })),
);
import { siteConfig } from '../config/siteConfig';
import { useReducedMotion } from '../hooks/useReducedMotion';
import type { LiveStatusData } from '../types/content';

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
      {/* Parallax subtle atmospheric backdrop using TN29Live banner energy */}
      <div
        ref={bgParallaxRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-20"
      >
        <img
          src={siteConfig.brand.bannerImage}
          alt=""
          className="h-full w-full object-cover object-center scale-110 blur-[2px]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#06060b]/80 via-[#06060b]/70 to-[#06060b]" />
      </div>

      {/* Interactive 3D Three.js Horizon & Nebula */}
      <Suspense fallback={null}>
        <HeroCanvas3D />
      </Suspense>

      {/* Subtle scanlines & vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 hud-scanlines bg-[radial-gradient(ellipse_at_center,transparent_30%,#06060b_95%)]"
      />

      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Hero Copy */}
          <div className="lg:col-span-8">
            <div className="hero-stagger mb-6 flex flex-wrap items-center gap-3">
              {/* Live Streaming Status Indicator (Strictly honest!) */}
              <a
                href="#live"
                className={`font-mono-hud inline-flex items-center gap-2.5 rounded-full border px-4 py-1.5 text-xs font-medium tracking-[0.18em] uppercase backdrop-blur-md transition-all ${
                  liveStatus.isLive
                    ? 'border-red-500/60 bg-red-500/15 text-red-200 shadow-[0_0_25px_rgba(239,68,68,0.35)]'
                    : 'border-blue-500/35 bg-blue-500/10 text-blue-200 hover:border-purple-400/50'
                }`}
              >
                <span className="relative flex h-2.5 w-2.5">
                  {liveStatus.isLive && (
                    <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-red-500" />
                  )}
                  <span
                    className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                      liveStatus.isLive ? 'bg-red-500' : 'bg-cyan-400'
                    }`}
                  />
                </span>
                {liveStatus.isLive
                  ? 'LIVE ON YOUTUBE NOW'
                  : 'STREAM ARENA // CHECK LIVE SCHEDULE'}
              </a>

              <span className="font-mono-hud inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs tracking-wider text-slate-300">
                <Radio className="h-3.5 w-3.5 text-purple-400" />
                {siteConfig.brand.handle}
              </span>
            </div>

            {/* Animated Crest Accent */}
            <div className="hero-stagger mb-3 inline-flex items-center gap-3">
              <span className="font-mono-hud inline-flex items-center gap-2 text-[11px] tracking-[0.26em] text-purple-300 uppercase">
                <span className="h-2 w-2 rotate-45 bg-gradient-to-tr from-blue-400 to-purple-400" />
                OFFICIAL GAMING CREATOR &amp; STREAM ARENA
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="hero-stagger font-display hero-title-glow text-5xl font-black tracking-[0.06em] text-white sm:text-7xl lg:text-8xl">
              {siteConfig.brand.name}
            </h1>

            {/* Tagline */}
            <p className="hero-stagger font-heading mt-4 text-xl font-bold tracking-[0.28em] text-neon-gradient uppercase sm:text-3xl">
              {siteConfig.brand.tagline}
            </p>

            {/* Supporting Text */}
            <p className="hero-stagger mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-xl">
              {siteConfig.brand.heroSupport}{' '}
              <span className="text-slate-400">
                Competitive battlegrounds, co-op adventures, multiplayer horror, and interactive Tamil &amp; English live streams.
              </span>
            </p>

            {/* Hero Action Buttons */}
            <div className="hero-stagger mt-9 flex flex-wrap items-center gap-4">
              <MagneticButton
                href={siteConfig.brand.subscribeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-heading group relative overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 via-purple-600 to-fuchsia-600 px-7 py-4 text-sm font-bold tracking-[0.16em] text-white uppercase shadow-[0_0_36px_rgba(168,85,247,0.45)] transition-all hover:shadow-[0_0_50px_rgba(59,130,246,0.65)]"
              >
                <span className="relative z-10 flex items-center gap-2.5">
                  <YouTubeIcon className="h-5 w-5" />
                  Subscribe on YouTube
                </span>
              </MagneticButton>

              <MagneticButton
                href="#games"
                className="font-heading gap-2.5 rounded-xl border border-purple-400/40 bg-[#0d0f1d]/80 px-7 py-4 text-sm font-bold tracking-[0.16em] text-white uppercase backdrop-blur-md transition-all hover:border-cyan-400/70 hover:bg-white/10"
              >
                <Gamepad2 className="h-5 w-5 text-cyan-400" />
                Explore Games
              </MagneticButton>
            </div>

            {/* Channel Focus Chips */}
            <div className="hero-stagger mt-10 flex flex-wrap items-center gap-2.5">
              {siteConfig.brand.keywords.map((tag) => (
                <span
                  key={tag}
                  className="font-mono-hud rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-slate-300 backdrop-blur-sm"
                >
                  # {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right HUD Feature Card */}
          <div className="hero-stagger relative z-30 lg:col-span-4">
            <div className="rounded-2xl border border-purple-500/30 bg-[#080a14]/92 p-6 backdrop-blur-xl shadow-[0_20px_70px_rgba(6,6,11,0.9),0_0_50px_rgba(59,130,246,0.2)] relative overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute -top-20 -right-20 h-44 w-44 rounded-full bg-purple-600/25 blur-3xl"
              />
              <div className="relative flex items-center gap-4 border-b border-white/10 pb-5">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 border-purple-400/60 shadow-[0_0_24px_rgba(168,85,247,0.45)]">
                  <img
                    src={siteConfig.brand.avatarImage}
                    alt="TN29LIVE Creator Portrait"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <span className="font-mono-hud inline-flex items-center gap-1 text-[10px] tracking-[0.2em] text-cyan-400 uppercase">
                    <Sparkles className="h-3 w-3" />
                    CREATOR HUD
                  </span>
                  <h2 className="font-display text-lg font-bold text-white">
                    {siteConfig.brand.displayName}
                  </h2>
                  <p className="font-mono-hud text-xs text-slate-400">
                    {siteConfig.brand.location} • {siteConfig.brand.languages.join(' / ')}
                  </p>
                </div>
              </div>

              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="font-mono-hud text-xs text-slate-400 uppercase">Primary Arena</dt>
                  <dd className="font-heading font-semibold text-white">BGMI • GTA V • PUBG PC</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="font-mono-hud text-xs text-slate-400 uppercase">Co-op &amp; Horror</dt>
                  <dd className="font-heading font-semibold text-purple-300">It Takes Two • A Way Out</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="font-mono-hud text-xs text-slate-400 uppercase">Broadcast Tech</dt>
                  <dd className="font-heading font-semibold text-cyan-300">Ollama + Gemma AI</dd>
                </div>
              </dl>

              <div className="mt-6 flex items-center justify-between rounded-xl border border-white/10 bg-black/35 px-4 py-3">
                <span className="font-mono-hud text-[11px] tracking-wider text-slate-300 uppercase">
                  Active Since {siteConfig.brand.joinedDate}
                </span>
                <a
                  href="#videos"
                  className="font-heading text-xs font-bold tracking-wider text-purple-300 uppercase hover:text-white"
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
        aria-label="Scroll down to About TN29LIVE"
        animate={reducedMotion ? undefined : { y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 text-slate-400 hover:text-white transition-colors"
      >
        <span className="font-mono-hud text-[10px] tracking-[0.28em] uppercase">Scroll</span>
        <span className="flex h-9 w-6 items-start justify-center rounded-full border border-purple-400/45 p-1">
          <ChevronDown className="h-3.5 w-3.5 text-cyan-400" />
        </span>
      </motion.a>
    </section>
  );
};
