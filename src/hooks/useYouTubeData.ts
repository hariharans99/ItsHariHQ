import { useEffect, useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import {
  fetchGenuineLiveStatus,
  fetchLatestYouTubeVideos,
  fetchYouTubeChannelStats,
  fetchYouTubePlaylists,
  isYouTubeApiConfigured,
} from '../services/youtubeService';
import type {
  ChannelStats,
  LiveStatusData,
  PlaylistItem,
  VideoItem,
} from '../types/content';

interface UseYouTubeDataResult {
  stats: ChannelStats;
  liveStatus: LiveStatusData;
  videos: VideoItem[];
  playlists: PlaylistItem[];
  isApiConfigured: boolean;
  isLoading: boolean;
}

export function useYouTubeData(): UseYouTubeDataResult {
  const apiConfigured = isYouTubeApiConfigured();

  const [stats, setStats] = useState<ChannelStats>({
    subscribers: siteConfig.statsBaseline.subscribers,
    totalViews: siteConfig.statsBaseline.totalViews,
    videosUploaded: siteConfig.statsBaseline.videosUploaded,
    gamesFeatured: siteConfig.featuredGames.length,
    source: 'config-snapshot',
    lastUpdated: siteConfig.statsBaseline.snapshotDate,
  });

  const [liveStatus, setLiveStatus] = useState<LiveStatusData>({
    isLive: siteConfig.liveStream.defaultIsLive,
    liveVideoId: null,
    liveTitle: null,
    source: 'standby',
  });

  const [videos, setVideos] = useState<VideoItem[]>([...siteConfig.videos]);
  const [playlists, setPlaylists] = useState<PlaylistItem[]>([...siteConfig.playlists]);
  const [isLoading, setIsLoading] = useState(apiConfigured);

  useEffect(() => {
    if (!apiConfigured) {
      return;
    }

    const controller = new AbortController();
    let mounted = true;

    async function load() {
      try {
        const [fetchedStats, fetchedLive, fetchedVideos, fetchedPlaylists] =
          await Promise.allSettled([
            fetchYouTubeChannelStats(controller.signal),
            fetchGenuineLiveStatus(controller.signal),
            fetchLatestYouTubeVideos(controller.signal),
            fetchYouTubePlaylists(controller.signal),
          ]);

        if (!mounted) return;
        if (fetchedStats.status === 'fulfilled') setStats(fetchedStats.value);
        if (fetchedLive.status === 'fulfilled') setLiveStatus(fetchedLive.value);
        if (fetchedVideos.status === 'fulfilled' && fetchedVideos.value.length > 0) {
          setVideos(fetchedVideos.value);
        }
        if (fetchedPlaylists.status === 'fulfilled' && fetchedPlaylists.value.length > 0) {
          setPlaylists(fetchedPlaylists.value);
        }
      } finally {
        if (mounted) setIsLoading(false);
      }
    }

    void load();

    return () => {
      mounted = false;
      controller.abort();
    };
  }, [apiConfigured]);

  return {
    stats,
    liveStatus,
    videos,
    playlists,
    isApiConfigured: apiConfigured,
    isLoading,
  };
}
