import { siteConfig } from '../config/siteConfig';
import type {
  ChannelStats,
  LiveStatusData,
  VideoItem,
} from '../types/content';

export interface YouTubeFeedPayload {
  stats: ChannelStats;
  liveStatus: LiveStatusData;
  videos: VideoItem[];
  isLiveSynced: boolean;
}

interface ApiYouTubeResponse {
  stats?: {
    subscribers: number;
    totalViews: number;
    videosUploaded: number;
    lastUpdated: string;
  } | null;
  liveStatus?: LiveStatusData;
  videos?: VideoItem[];
  feedAvailable?: boolean;
}

function normalizedWords(title: string): string[] {
  return title
    .toLowerCase()
    .replace(/\bpart[-\s]+(\d+)\b/g, 'part$1')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

function mirrorKey(title: string): string {
  const words = normalizedWords(title);
  // Keep episode/part token distinct so Part 1 & Part 2 never collapse into one
  const partToken = words.find((w) => /^part\d+$/.test(w)) ?? '';
  const head = words.slice(0, 2).join(' ');
  return partToken ? `${head}::${partToken}` : head;
}

function exactStemKey(title: string): string {
  return normalizedWords(title).slice(0, 5).join(' ');
}

function mergeWithCuratedArchive(feedVideos: VideoItem[]): VideoItem[] {
  const curatedById = new Map(siteConfig.videos.map((v) => [v.videoId, v]));

  // Upgrade matched RSS items with curated titles/durations while keeping fresh RSS views
  const combined: Array<VideoItem & { isCurated: boolean }> = [];
  const seenIds = new Set<string>();

  for (const item of feedVideos) {
    if (seenIds.has(item.videoId)) continue;
    seenIds.add(item.videoId);
    const curated = curatedById.get(item.videoId);
    if (curated) {
      combined.push({
        ...item,
        title: curated.title,
        duration: curated.duration || item.duration,
        viewCount: item.viewCount || curated.viewCount,
        description: curated.description,
        category: curated.category,
        isCurated: true,
      });
    } else {
      combined.push({ ...item, isCurated: false });
    }
  }

  for (const curated of siteConfig.videos) {
    if (seenIds.has(curated.videoId)) continue;
    seenIds.add(curated.videoId);
    combined.push({ ...curated, isCurated: true });
  }

  const byNewest = (a: VideoItem, b: VideoItem) => {
    const tA = Date.parse(a.publishedAt);
    const tB = Date.parse(b.publishedAt);
    return (Number.isFinite(tB) ? tB : 0) - (Number.isFinite(tA) ? tA : 0);
  };

  const curatedItems = combined.filter((v) => v.isCurated).sort(byNewest);
  const feedOnlyItems = combined.filter((v) => !v.isCurated).sort(byNewest);

  const merged: VideoItem[] = [];
  const keptByTopic: Array<{ key: string; time: number }> = [];
  const seenExactOrGeneric = new Set<string>();

  const registerIfDistinct = (
    item: VideoItem & { isCurated: boolean },
  ) => {
    const { isCurated, ...video } = item;
    const key = mirrorKey(video.title);
    const stem = exactStemKey(video.title);
    const shortGeneric = normalizedWords(video.title).length <= 3;
    const time = Date.parse(video.publishedAt);

    // Collapse same-topic dual-stream mirrors within 3 days (keeping distinct Part 1 vs Part 2)
    const hasRecentTwin =
      key &&
      Number.isFinite(time) &&
      keptByTopic.some(
        (entry) =>
          entry.key === key && Math.abs(entry.time - time) <= 3 * 86_400_000,
      );
    if (hasRecentTwin) return;

    // Collapse repeated non-curated identical stems or ultra-short generic titles ("BGMI Live")
    if (!isCurated && ((stem && seenExactOrGeneric.has(stem)) || (shortGeneric && key && seenExactOrGeneric.has(key)))) {
      return;
    }

    if (key && Number.isFinite(time)) keptByTopic.push({ key, time });
    if (stem) seenExactOrGeneric.add(stem);
    if (shortGeneric && key) seenExactOrGeneric.add(key);
    merged.push(video);
  };

  for (const item of curatedItems) registerIfDistinct(item);
  for (const item of feedOnlyItems) registerIfDistinct(item);

  return merged.sort(byNewest);
}

export async function fetchChannelFeed(
  signal?: AbortSignal,
): Promise<YouTubeFeedPayload | null> {
  try {
    const res = await fetch('/api/youtube', {
      signal,
      headers: { Accept: 'application/json' },
    });

    const contentType = res.headers.get('content-type') ?? '';
    if (!res.ok || !contentType.includes('application/json')) {
      return null;
    }

    const data = (await res.json()) as ApiYouTubeResponse;

    const stats: ChannelStats = data.stats
      ? {
          subscribers:
            data.stats.subscribers || siteConfig.statsBaseline.subscribers,
          totalViews:
            data.stats.totalViews || siteConfig.statsBaseline.totalViews,
          videosUploaded:
            data.stats.videosUploaded || siteConfig.statsBaseline.videosUploaded,
          gamesFeatured: siteConfig.featuredGames.length,
          source: 'youtube-api',
          lastUpdated: data.stats.lastUpdated || 'Live YouTube totals',
        }
      : {
          subscribers: siteConfig.statsBaseline.subscribers,
          totalViews: siteConfig.statsBaseline.totalViews,
          videosUploaded: siteConfig.statsBaseline.videosUploaded,
          gamesFeatured: siteConfig.featuredGames.length,
          source: 'snapshot',
          lastUpdated: siteConfig.statsBaseline.snapshotDate,
        };

    const liveStatus: LiveStatusData = data.liveStatus ?? {
      isLive: false,
      liveVideoId: null,
      liveTitle: null,
      source: 'standby',
    };

    const videos =
      Array.isArray(data.videos) && data.videos.length > 0
        ? mergeWithCuratedArchive(data.videos)
        : [...siteConfig.videos];

    return {
      stats,
      liveStatus,
      videos,
      isLiveSynced: Boolean(data.feedAvailable),
    };
  } catch {
    return null;
  }
}
