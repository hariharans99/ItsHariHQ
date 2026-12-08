import { useEffect, useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import {
  fetchGenuineLiveStatus,
  fetchLatestYouTubeVideos,
  fetchYouTubeChannelStats,
  isYouTubeApiConfigured,
} from '../services/youtubeService';
import type { ChannelStats, LiveStatusData, VideoItem } from '../types/content';

interface UseYouTubeDataResult {
  stats: ChannelStats;
  liveStatus: LiveStatusData;
  videos: VideoItem[];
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
  const [isLoading, setIsLoading] = useState(apiConfigured);

  useEffect(() => {
    if (!apiConfigured) {
      return;
    }

    const controller = new AbortController();
    let mounted = true;

    async function load() {
      try {
        const [fetchedStats, fetchedLive, fetchedVideos] = await Promise.allSettled([
          fetchYouTubeChannelStats(controller.signal),
          fetchGenuineLiveStatus(controller.signal),
          fetchLatestYouTubeVideos(controller.signal),
        ]);

        if (!mounted) return;
        if (fetchedStats.status === 'fulfilled') setStats(fetchedStats.value);
        if (fetchedLive.status === 'fulfilled') setLiveStatus(fetchedLive.value);
        if (fetchedVideos.status === 'fulfilled' && fetchedVideos.value.length > 0) {
          setVideos(fetchedVideos.value);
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
    isApiConfigured: apiConfigured,
    isLoading,
  };
}
