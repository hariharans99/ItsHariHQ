import { siteConfig } from '../config/siteConfig';
import type {
  ChannelStats,
  LiveStatusData,
  PlaylistItem,
  VideoCategory,
  VideoItem,
} from '../types/content';

const YT_API_BASE = 'https://www.googleapis.com/youtube/v3';

export function isYouTubeApiConfigured(): boolean {
  const key = import.meta.env.VITE_YOUTUBE_API_KEY;
  return typeof key === 'string' && key.trim().length > 10;
}

function getApiKey(): string {
  return (import.meta.env.VITE_YOUTUBE_API_KEY ?? '').trim();
}

function inferVideoCategory(title: string): Exclude<VideoCategory, 'All Videos'> {
  const lower = title.toLowerCase();
  if (lower.includes('ollama') || lower.includes('gemma') || lower.includes('ai')) {
    return 'Stream Tech & AI';
  }
  if (lower.includes('gta')) return 'GTA V';
  if (lower.includes('pubg pc')) return 'PUBG PC';
  if (lower.includes('it takes two') || lower.includes('a way out')) {
    return 'Co-op & Story';
  }
  if (lower.includes('anomaly') || lower.includes('green hell') || lower.includes('horror')) {
    return 'Horror & Survival';
  }
  return 'BGMI';
}

function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export async function fetchYouTubeChannelStats(
  signal?: AbortSignal,
): Promise<ChannelStats> {
  if (!isYouTubeApiConfigured()) {
    return {
      subscribers: siteConfig.statsBaseline.subscribers,
      totalViews: siteConfig.statsBaseline.totalViews,
      videosUploaded: siteConfig.statsBaseline.videosUploaded,
      gamesFeatured: siteConfig.featuredGames.length,
      source: 'config-snapshot',
      lastUpdated: siteConfig.statsBaseline.snapshotDate,
    };
  }

  const key = getApiKey();
  const url = `${YT_API_BASE}/channels?part=statistics&id=${siteConfig.brand.channelId}&key=${encodeURIComponent(key)}`;
  const res = await fetch(url, { signal });
  if (!res.ok) {
    throw new Error(`YouTube channel API returned ${res.status}`);
  }
  const data = await res.json();
  const stats = data?.items?.[0]?.statistics;
  if (!stats) {
    throw new Error('No channel statistics returned from YouTube API');
  }

  return {
    subscribers: Number(stats.subscriberCount) || siteConfig.statsBaseline.subscribers,
    totalViews: Number(stats.viewCount) || siteConfig.statsBaseline.totalViews,
    videosUploaded: Number(stats.videoCount) || siteConfig.statsBaseline.videosUploaded,
    gamesFeatured: siteConfig.featuredGames.length,
    source: 'youtube-api',
    lastUpdated: 'Live via YouTube Data API v3',
  };
}

export async function fetchGenuineLiveStatus(
  signal?: AbortSignal,
): Promise<LiveStatusData> {
  if (!isYouTubeApiConfigured()) {
    return {
      isLive: false,
      liveVideoId: null,
      liveTitle: null,
      source: 'standby',
    };
  }

  const key = getApiKey();
  const url = `${YT_API_BASE}/search?part=snippet&channelId=${siteConfig.brand.channelId}&eventType=live&type=video&maxResults=1&key=${encodeURIComponent(key)}`;
  const res = await fetch(url, { signal });
  if (!res.ok) {
    return {
      isLive: false,
      liveVideoId: null,
      liveTitle: null,
      source: 'standby',
    };
  }

  const data = await res.json();
  const liveItem = data?.items?.[0];
  const liveVideoId = liveItem?.id?.videoId;

  if (!liveVideoId) {
    return {
      isLive: false,
      liveVideoId: null,
      liveTitle: null,
      source: 'youtube-api',
    };
  }

  return {
    isLive: true,
    liveVideoId,
    liveTitle: liveItem?.snippet?.title ?? 'HARI HQ Live Stream',
    source: 'youtube-api',
  };
}

export async function fetchLatestYouTubeVideos(
  signal?: AbortSignal,
): Promise<VideoItem[]> {
  if (!isYouTubeApiConfigured()) {
    return [...siteConfig.videos];
  }

  const key = getApiKey();
  const uploadsPlaylistId = siteConfig.brand.channelId.replace(/^UC/, 'UU');
  const url = `${YT_API_BASE}/playlistItems?part=snippet&playlistId=${uploadsPlaylistId}&maxResults=12&key=${encodeURIComponent(key)}`;
  const res = await fetch(url, { signal });
  if (!res.ok) {
    return [...siteConfig.videos];
  }

  const data = await res.json();
  const items = Array.isArray(data?.items) ? data.items : [];
  if (items.length === 0) {
    return [...siteConfig.videos];
  }

  return items.map((item: {
    id: string;
    snippet?: {
      title?: string;
      publishedAt?: string;
      description?: string;
      resourceId?: { videoId?: string };
      thumbnails?: { maxres?: { url?: string }; high?: { url?: string } };
    };
  }) => {
    const snippet = item.snippet ?? {};
    const videoId = snippet.resourceId?.videoId ?? '';
    const title = snippet.title ?? 'HARI HQ Upload';
    const publishedAt = snippet.publishedAt ?? '';

    return {
      id: item.id || videoId,
      videoId,
      title,
      publishedAt,
      displayDate: formatDate(publishedAt),
      duration: 'HD',
      category: inferVideoCategory(title),
      thumbnailUrl: snippet.thumbnails?.maxres?.url || snippet.thumbnails?.high?.url,
      description: snippet.description?.slice(0, 140),
    };
  });
}

export async function fetchYouTubePlaylists(
  signal?: AbortSignal,
): Promise<PlaylistItem[]> {
  if (!isYouTubeApiConfigured()) {
    return [...siteConfig.playlists];
  }

  const key = getApiKey();
  const url = `${YT_API_BASE}/playlists?part=snippet,contentDetails&channelId=${siteConfig.brand.channelId}&maxResults=12&key=${encodeURIComponent(key)}`;
  const res = await fetch(url, { signal });
  if (!res.ok) {
    return [...siteConfig.playlists];
  }

  const data = await res.json();
  const items = Array.isArray(data?.items) ? data.items : [];
  if (items.length === 0) {
    return [...siteConfig.playlists];
  }

  return items.map((item: {
    id: string;
    snippet?: {
      title?: string;
      description?: string;
      thumbnails?: { maxres?: { url?: string }; high?: { url?: string } };
    };
    contentDetails?: { itemCount?: number };
  }) => {
    const existing = siteConfig.playlists.find((p) => p.playlistId === item.id);
    const count = item.contentDetails?.itemCount ?? existing?.episodes.length ?? 0;

    return {
      id: item.id,
      playlistId: item.id,
      title: item.snippet?.title ?? existing?.title ?? 'Playlist',
      subtitle: existing?.subtitle ?? 'YouTube Series',
      description:
        item.snippet?.description?.trim() ||
        existing?.description ||
        'Watch the complete series on HARI HQ.',
      artwork:
        existing?.artwork ||
        item.snippet?.thumbnails?.maxres?.url ||
        item.snippet?.thumbnails?.high?.url ||
        '',
      episodeCountLabel: `${count} Episode${count === 1 ? '' : 's'}`,
      leadVideoId: existing?.leadVideoId ?? '',
      playlistUrl: `https://www.youtube.com/playlist?list=${item.id}`,
      episodes: existing?.episodes ?? [],
    };
  });
}
