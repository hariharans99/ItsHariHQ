import { useEffect, useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import { fetchChannelFeed } from '../services/youtubeService';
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
  isLiveSynced: boolean;
}

export function useYouTubeData(): UseYouTubeDataResult {
  const [stats, setStats] = useState<ChannelStats>({
    subscribers: siteConfig.statsBaseline.subscribers,
    totalViews: siteConfig.statsBaseline.totalViews,
    videosUploaded: siteConfig.statsBaseline.videosUploaded,
    gamesFeatured: siteConfig.featuredGames.length,
    source: 'snapshot',
    lastUpdated: siteConfig.statsBaseline.snapshotDate,
  });

  const [liveStatus, setLiveStatus] = useState<LiveStatusData>({
    isLive: false,
    liveVideoId: null,
    liveTitle: null,
    source: 'standby',
  });

  const [videos, setVideos] = useState<VideoItem[]>([...siteConfig.videos]);
  const [playlists] = useState<PlaylistItem[]>([...siteConfig.playlists]);
  const [isLiveSynced, setIsLiveSynced] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    fetchChannelFeed(controller.signal).then((payload) => {
      if (!active || !payload) return;
      setStats(payload.stats);
      setLiveStatus(payload.liveStatus);
      setVideos(payload.videos);
      setIsLiveSynced(payload.isLiveSynced);
    });

    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  return {
    stats,
    liveStatus,
    videos,
    playlists,
    isLiveSynced,
  };
}
