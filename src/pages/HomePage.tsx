import React, { useCallback, useState } from 'react';
import { AmbientGlow } from '../components/AmbientGlow';
import { CustomCursor } from '../components/CustomCursor';
import { Navbar } from '../components/Navbar';
import { PrivacyModal } from '../components/PrivacyModal';
import { ScrollProgress } from '../components/ScrollProgress';
import { VideoPlayerModal } from '../components/VideoPlayerModal';
import { useYouTubeData } from '../hooks/useYouTubeData';
import { AboutSection } from '../sections/AboutSection';
import { CommunitySection } from '../sections/CommunitySection';
import { FeaturedGamesSection } from '../sections/FeaturedGamesSection';
import { FooterSection } from '../sections/FooterSection';
import { HeroSection } from '../sections/HeroSection';
import { LatestVideosSection } from '../sections/LatestVideosSection';
import { LiveStreamSection } from '../sections/LiveStreamSection';
import { PlaylistsSection } from '../sections/PlaylistsSection';
import type { TheaterMedia } from '../types/content';

export const HomePage: React.FC = () => {
  const { stats, liveStatus, videos, playlists, isLiveSynced } = useYouTubeData();

  const [activeMedia, setActiveMedia] = useState<TheaterMedia | null>(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const handlePlayVideo = useCallback((videoId: string, title: string) => {
    setActiveMedia({ videoId, title });
  }, []);

  const handlePlayMedia = useCallback((media: TheaterMedia) => {
    setActiveMedia(media);
  }, []);

  const handleCloseVideo = useCallback(() => {
    setActiveMedia(null);
  }, []);

  const handleClosePrivacy = useCallback(() => {
    setPrivacyOpen(false);
  }, []);

  const anyModalOpen = Boolean(activeMedia) || privacyOpen;

  return (
    <div className="relative min-h-screen bg-[#070708] text-zinc-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[90] focus:rounded-lg focus:bg-[#F7E29C] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#070708]"
      >
        Skip to main content
      </a>

      <div inert={anyModalOpen || undefined}>
        <ScrollProgress />
        <AmbientGlow />
        <CustomCursor />
        <Navbar liveStatus={liveStatus} />

        <main id="main-content" className="relative z-10">
          <HeroSection liveStatus={liveStatus} />
          <AboutSection stats={stats} />
          <FeaturedGamesSection onPlayVideo={handlePlayVideo} />
          <LatestVideosSection
            videos={videos}
            isLiveSynced={isLiveSynced}
            onPlayVideo={handlePlayVideo}
          />
          <PlaylistsSection
            playlists={playlists}
            onPlayMedia={handlePlayMedia}
          />
          <LiveStreamSection
            liveStatus={liveStatus}
            latestVideo={videos[0]}
          />
          <CommunitySection />
        </main>

        <FooterSection onOpenPrivacy={() => setPrivacyOpen(true)} />
      </div>

      <VideoPlayerModal
        media={activeMedia}
        onClose={handleCloseVideo}
      />

      <PrivacyModal
        open={privacyOpen}
        onClose={handleClosePrivacy}
      />
    </div>
  );
};
