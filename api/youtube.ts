interface ApiRequest {
  method?: string;
}

interface ApiResponse {
  statusCode: number;
  setHeader(name: string, value: string): void;
  end(body?: string): void;
}

declare const process: {
  env: Record<string, string | undefined>;
};

const CHANNEL_ID = 'UCeepKuvzaMMNQkAJratiIvA';
const YT_RSS_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;
const YT_LIVE_URL = `https://www.youtube.com/channel/${CHANNEL_ID}/live`;
const YT_API_BASE = 'https://www.googleapis.com/youtube/v3';

type VideoCategory =
  | 'Action & Battlegrounds'
  | 'Co-op & Horror'
  | 'Stream Tech & AI';

interface ParsedFeedVideo {
  id: string;
  videoId: string;
  title: string;
  publishedAt: string;
  displayDate: string;
  duration: string;
  category: VideoCategory;
  viewCount?: string;
  rawViews?: number;
}

function decodeXmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'");
}

const PRESERVED_TOKENS: Record<string, string> = {
  bgmi: 'BGMI',
  pubg: 'PUBG',
  pc: 'PC',
  gta: 'GTA',
  ai: 'AI',
  m416: 'M416',
  gemma: 'Gemma',
  ollama: 'Ollama',
  '12b': '12B',
  '4.7': '4.7',
  v: 'V',
  vi: 'VI',
  ii: 'II',
  iii: 'III',
  iv: 'IV',
  live: 'Live',
  tamil: 'Tamil',
  arctic: 'Arctic',
  chronicles: 'Chronicles',
  glacier: 'Glacier',
  los: 'Los',
  santos: 'Santos',
  subway: 'Subway',
  surfers: 'Surfers',
};

const LOWERCASE_WORDS = new Set([
  'a',
  'an',
  'and',
  'as',
  'at',
  'by',
  'for',
  'from',
  'in',
  'is',
  'of',
  'on',
  'or',
  'the',
  'to',
  'with',
  'x',
]);

function normalizeCapsWords(text: string): string {
  const normalizeSegment = (segment: string): string => {
    const lettersOnly = segment.replace(/[^A-Za-z]/g, '');
    if (!lettersOnly) return segment;
    const upperCount = (lettersOnly.match(/[A-Z]/g) ?? []).length;
    if (upperCount / lettersOnly.length < 0.6) {
      return segment;
    }

    return segment
      .split(/\s+/)
      .map((word, index) => {
        const clean = word.toLowerCase();
        if (PRESERVED_TOKENS[clean]) return PRESERVED_TOKENS[clean];
        if (/^part-?\d+$/i.test(word)) {
          return word.replace(/^part-?/i, 'Part ');
        }
        if (index > 0 && LOWERCASE_WORDS.has(clean)) {
          return clean;
        }
        return word.replace(/[A-Za-z]+/g, (part) => {
          const partLower = part.toLowerCase();
          if (PRESERVED_TOKENS[partLower]) return PRESERVED_TOKENS[partLower];
          if (index > 0 && LOWERCASE_WORDS.has(partLower)) return partLower;
          return partLower.charAt(0).toUpperCase() + partLower.slice(1);
        });
      })
      .join(' ');
  };

  return text
    .split(/(\s+[—|·]\s+)/)
    .map((chunk) => (/^\s+[—|·]\s+$/.test(chunk) ? chunk : normalizeSegment(chunk)))
    .join('');
}

function cleanVideoTitle(rawTitle: string): string {
  const decoded = decodeXmlEntities(rawTitle).trim();
  const hashtags = Array.from(decoded.matchAll(/#([A-Za-z0-9_]+)/g)).map(
    (m) => m[1],
  );

  let title = decoded
    // Strip all Unicode emojis, variation selectors, and ZWJ sequences
    .replace(/[\p{Extended_Pictographic}\uFE0F\u200D]+/gu, ' ')
    .replace(/\|\s*TN29LIVE\b/gi, '')
    .replace(/\bTN29LIVE\b/gi, '')
    .replace(/\bLIVE NOW\b/gi, '')
    .replace(/\bHARI HQ\b/gi, '')
    .replace(/#\w+/g, '')
    .replace(/\.{2,}/g, ' — ')
    .replace(/\|\s*\|\s*/g, ' — ')
    .replace(/\s*\|\s*/g, ' · ')
    .replace(/\s*!\s+/g, ' · ')
    .replace(/(?:\s*[—·\-:]\s*){2,}/g, ' · ')
    .replace(/^\s*[\|\-—·:]+\s*/g, '')
    .replace(/\s*[\|\-—·:]+\s*$/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();

  if (!title && hashtags.length > 0) {
    const tag = hashtags[0].toLowerCase();
    if (tag.includes('subway')) title = 'Subway Surfers — Endurance Stream';
    else if (tag.includes('bgmi')) title = 'BGMI Live Stream';
    else if (tag.includes('pubg')) title = 'PUBG PC Live Stream';
    else if (tag.includes('gta')) title = 'GTA V Stream';
    else title = `${hashtags[0].charAt(0).toUpperCase()}${hashtags[0].slice(1)} Stream`;
  }

  title = normalizeCapsWords(title)
    .replace(/Part-(\d+)/gi, 'Part $1')
    .replace(/\s{2,}/g, ' ')
    .trim();

  return title || 'Stream Replay';
}

function inferCategory(title: string): VideoCategory {
  const lower = title.toLowerCase();
  if (
    lower.includes('ollama') ||
    lower.includes('gemma') ||
    lower.includes('streamer.bot') ||
    /\bai\b/i.test(title)
  ) {
    return 'Stream Tech & AI';
  }
  if (
    lower.includes('it takes two') ||
    lower.includes('a way out') ||
    lower.includes('anomaly') ||
    lower.includes('green hell') ||
    lower.includes('horror') ||
    lower.includes('co-op')
  ) {
    return 'Co-op & Horror';
  }
  return 'Action & Battlegrounds';
}

function formatDisplayDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function formatIsoDuration(isoDuration?: string): string {
  if (!isoDuration) return '';
  const m = isoDuration.match(/^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/);
  if (!m) return '';
  const hours = Number(m[1] || 0);
  const mins = Number(m[2] || 0);
  const secs = Number(m[3] || 0);
  if (hours === 0 && mins === 0 && secs === 0) return '';
  if (hours > 0) {
    return `${hours}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

function dedupeExactTitleStreams(videos: ParsedFeedVideo[]): ParsedFeedVideo[] {
  const seenExactTitle = new Set<string>();
  const kept: ParsedFeedVideo[] = [];

  for (const video of videos) {
    const exactTitleKey = video.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();

    if (exactTitleKey && seenExactTitle.has(exactTitleKey)) {
      continue;
    }

    if (exactTitleKey) seenExactTitle.add(exactTitleKey);
    kept.push(video);
  }

  return kept;
}

function parseAtomFeed(xml: string): ParsedFeedVideo[] {
  const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g) ?? [];
  const results: ParsedFeedVideo[] = [];

  for (const entry of entries.slice(0, 15)) {
    const videoId = entry.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1]?.trim();
    const rawTitle = entry.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? '';
    const publishedAt = entry.match(/<published>([^<]+)<\/published>/)?.[1]?.trim() ?? '';
    const viewsRaw = entry.match(/<media:statistics\s+views="(\d+)"/)?.[1];

    if (!videoId) continue;

    const viewsNum = viewsRaw ? Number(viewsRaw) : null;
    const viewCount =
      viewsNum !== null && Number.isFinite(viewsNum)
        ? `${viewsNum.toLocaleString('en-US')} views`
        : undefined;

    const title = cleanVideoTitle(rawTitle);

    results.push({
      id: `yt-${videoId}`,
      videoId,
      title,
      publishedAt,
      displayDate: formatDisplayDate(publishedAt),
      duration: '',
      category: inferCategory(rawTitle),
      viewCount,
      rawViews: viewsNum ?? 0,
    });
  }

  return dedupeExactTitleStreams(results).map(({ rawViews: _raw, ...rest }) => rest);
}

async function fetchRssVideos(): Promise<ParsedFeedVideo[]> {
  const response = await fetch(YT_RSS_URL, {
    signal: AbortSignal.timeout(4500),
    headers: { Accept: 'application/atom+xml, application/xml, text/xml' },
  });
  if (!response.ok) return [];
  const xml = await response.text();
  return parseAtomFeed(xml);
}

async function fetchLiveCheckFromChannelPage(): Promise<{
  isLive: boolean;
  liveVideoId: string | null;
  liveTitle: string | null;
}> {
  const response = await fetch(YT_LIVE_URL, {
    signal: AbortSignal.timeout(5500),
    headers: {
      'User-Agent': 'Mozilla/5.0 (compatible; HariHQBot/1.0)',
      'Accept-Language': 'en-US,en;q=0.9',
    },
  });
  if (!response.ok) {
    return { isLive: false, liveVideoId: null, liveTitle: null };
  }

  const html = await response.text();
  const canonicalMatch = html.match(
    /<link\s+rel="canonical"\s+href="https:\/\/www\.youtube\.com\/watch\?v=([A-Za-z0-9_-]{11})"/,
  );
  const isLiveFlag = /"isLive"\s*:\s*true/.test(html);
  const isUpcomingFlag = /"isUpcoming"\s*:\s*true/.test(html);

  if (!canonicalMatch?.[1] || !isLiveFlag || isUpcomingFlag) {
    return { isLive: false, liveVideoId: null, liveTitle: null };
  }

  const rawPageTitle = html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? '';
  const cleanedTitle = cleanVideoTitle(
    rawPageTitle.replace(/\s*-\s*YouTube\s*$/i, ''),
  );

  return {
    isLive: true,
    liveVideoId: canonicalMatch[1],
    liveTitle: cleanedTitle,
  };
}

async function fetchApiV3Enrichment(
  apiKey: string,
  videoIds: string[],
) {
  const statsUrl = `${YT_API_BASE}/channels?part=statistics&id=${CHANNEL_ID}&key=${encodeURIComponent(apiKey)}`;
  const liveUrl = `${YT_API_BASE}/search?part=snippet&channelId=${CHANNEL_ID}&eventType=live&type=video&maxResults=1&key=${encodeURIComponent(apiKey)}`;
  const durationsUrl =
    videoIds.length > 0
      ? `${YT_API_BASE}/videos?part=contentDetails&id=${encodeURIComponent(videoIds.slice(0, 15).join(','))}&key=${encodeURIComponent(apiKey)}`
      : null;

  const [statsRes, liveRes, durRes] = await Promise.allSettled([
    fetch(statsUrl, { signal: AbortSignal.timeout(5000) }),
    fetch(liveUrl, { signal: AbortSignal.timeout(5000) }),
    durationsUrl
      ? fetch(durationsUrl, { signal: AbortSignal.timeout(5000) })
      : Promise.resolve(null),
  ]);

  let stats: {
    subscribers: number;
    totalViews: number;
    videosUploaded: number;
    lastUpdated: string;
  } | null = null;

  if (statsRes.status === 'fulfilled' && statsRes.value.ok) {
    const data = (await statsRes.value.json()) as {
      items?: Array<{
        statistics?: {
          subscriberCount?: string;
          viewCount?: string;
          videoCount?: string;
        };
      }>;
    };
    const s = data?.items?.[0]?.statistics;
    if (s) {
      stats = {
        subscribers: Number(s.subscriberCount) || 0,
        totalViews: Number(s.viewCount) || 0,
        videosUploaded: Number(s.videoCount) || 0,
        lastUpdated: 'Synced via YouTube',
      };
    }
  }

  let live: {
    isLive: boolean;
    liveVideoId: string | null;
    liveTitle: string | null;
  } | null = null;

  if (liveRes.status === 'fulfilled' && liveRes.value.ok) {
    const data = (await liveRes.value.json()) as {
      items?: Array<{
        id?: { videoId?: string };
        snippet?: { title?: string };
      }>;
    };
    const item = data?.items?.[0];
    if (item?.id?.videoId) {
      live = {
        isLive: true,
        liveVideoId: item.id.videoId,
        liveTitle: item.snippet?.title
          ? cleanVideoTitle(item.snippet.title)
          : 'HARI HQ Live Stream',
      };
    } else {
      live = { isLive: false, liveVideoId: null, liveTitle: null };
    }
  }

  const durationsById = new Map<string, string>();
  if (durRes.status === 'fulfilled' && durRes.value && durRes.value.ok) {
    const data = (await durRes.value.json()) as {
      items?: Array<{
        id?: string;
        contentDetails?: { duration?: string };
      }>;
    };
    for (const item of data?.items ?? []) {
      if (!item.id) continue;
      const formatted = formatIsoDuration(item.contentDetails?.duration);
      if (formatted) durationsById.set(item.id, formatted);
    }
  }

  return { stats, live, durationsById };
}

export default async function handler(
  req: ApiRequest,
  res: ApiResponse,
): Promise<void> {
  if (req.method && req.method !== 'GET' && req.method !== 'HEAD') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ error: 'Method not allowed' }));
    return;
  }

  try {
    const apiKey = (process.env.YOUTUBE_API_KEY ?? '').trim();

    const [rssResult, liveResult] = await Promise.allSettled([
      fetchRssVideos(),
      fetchLiveCheckFromChannelPage(),
    ]);

    let videos = rssResult.status === 'fulfilled' ? rssResult.value : [];
    const fallbackLive =
      liveResult.status === 'fulfilled'
        ? liveResult.value
        : { isLive: false, liveVideoId: null, liveTitle: null };

    const apiData = apiKey
      ? await fetchApiV3Enrichment(
          apiKey,
          videos.map((v) => v.videoId),
        ).catch(() => null)
      : null;

    if (apiData && apiData.durationsById.size > 0) {
      videos = videos.map((v) => ({
        ...v,
        duration: apiData.durationsById.get(v.videoId) ?? v.duration,
      }));
    }

    const liveStatus = apiData?.live ?? fallbackLive;

    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader(
      'Cache-Control',
      'public, s-maxage=120, stale-while-revalidate=300',
    );
    res.end(
      JSON.stringify({
        stats: apiData?.stats ?? null,
        liveStatus: {
          ...liveStatus,
          source: liveStatus.isLive ? 'youtube-live' : 'standby',
        },
        videos,
        feedAvailable: videos.length > 0,
        syncedAt: new Date().toISOString(),
      }),
    );
  } catch {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    res.end(
      JSON.stringify({
        stats: null,
        liveStatus: {
          isLive: false,
          liveVideoId: null,
          liveTitle: null,
          source: 'standby',
        },
        videos: [],
        feedAvailable: false,
        syncedAt: new Date().toISOString(),
      }),
    );
  }
}
