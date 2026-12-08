import React, { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '../animations/gsapSetup';
import { AmbientGlow } from '../components/AmbientGlow';
import { CinematicIntro } from '../components/CinematicIntro';
import { CustomCursor } from '../components/CustomCursor';
import { Navbar } from '../components/Navbar';
import { PrivacyModal } from '../components/PrivacyModal';
import { ScrollProgress } from '../components/ScrollProgress';
import { VideoPlayerModal } from '../components/VideoPlayerModal';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useYouTubeData } from '../hooks/useYouTubeData';
import { AboutSection } from '../sections/AboutSection';
import { ChannelStatsSection } from '../sections/ChannelStatsSection';
import { CommunitySection } from '../sections/CommunitySection';
import { FeaturedGamesSection } from '../sections/FeaturedGamesSection';
import { FooterSection } from '../sections/FooterSection';
import { HeroSection } from '../sections/HeroSection';
import { LatestVideosSection } from '../sections/LatestVideosSection';
import { LiveStreamSection } from '../sections/LiveStreamSection';
import { PlaylistsSection } from '../sections/PlaylistsSection';
import type { TheaterMedia } from '../types/content';

export const HomePage: React.FC = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { stats, liveStatus, videos, playlists, isApiConfigured } = useYouTubeData();

  const [introFinished, setIntroFinished] = useState(false);
  const [activeMedia, setActiveMedia] = useState<TheaterMedia | null>(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroFinished(true);
  }, []);

  const handlePlayVideo = useCallback((videoId: string, title: string) => {
    setActiveMedia({ videoId, title });
  }, []);

  const handlePlayMedia = useCallback((media: TheaterMedia) => {
    setActiveMedia(media);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const rafCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(rafCallback);
    gsap.ticker.lagSmoothing(0);

    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      const el = document.querySelector(hash);
      if (el) {
        e.preventDefault();
        lenis.scrollTo(el as HTMLElement, { offset: -72 });
      }
    };
    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      gsap.ticker.remove(rafCallback);
      lenis.destroy();
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.gsap-reveal').forEach((el) => {
        gsap.from(el, {
          y: 22,
          opacity: 0,
          duration: 0.55,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('.gsap-stagger-group').forEach((group) => {
        const items = group.querySelectorAll('.gsap-stagger-item');
        if (items.length === 0) return;
        gsap.from(items, {
          y: 20,
          opacity: 0,
          duration: 0.45,
          stagger: 0.05,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 92%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div ref={rootRef} className="relative min-h-screen bg-[#050505] text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[90] focus:rounded-lg focus:bg-[#D4AF37] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#050505]"
      >
        Skip to main content
      </a>

      <CinematicIntro onComplete={handleIntroComplete} />
      <ScrollProgress />
      <AmbientGlow />
      <CustomCursor />
      <Navbar liveStatus={liveStatus} />

      <main id="main-content" className="relative z-10">
        <HeroSection liveStatus={liveStatus} introFinished={introFinished} />
        <AboutSection stats={stats} />
        <FeaturedGamesSection onPlayVideo={handlePlayVideo} />
        <LatestVideosSection
          videos={videos}
          isApiConfigured={isApiConfigured}
          onPlayVideo={handlePlayVideo}
        />
        <PlaylistsSection
          playlists={playlists}
          onPlayMedia={handlePlayMedia}
        />
        <LiveStreamSection
          liveStatus={liveStatus}
          isApiConfigured={isApiConfigured}
        />
        <ChannelStatsSection stats={stats} />
        <CommunitySection />
      </main>

      <FooterSection onOpenPrivacy={() => setPrivacyOpen(true)} />

      <VideoPlayerModal
        media={activeMedia}
        onClose={() => setActiveMedia(null)}
      />

      <PrivacyModal
        open={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
      />
    </div>
  );
};
