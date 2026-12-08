export type GameCategory =
  | 'All Games'
  | 'Adventure Games'
  | 'Horror Games'
  | 'Story Mode Games'
  | 'Multiplayer Games'
  | 'Co-op Games'
  | 'Trending Games';

export type VideoCategory =
  | 'All Videos'
  | 'BGMI'
  | 'GTA V'
  | 'PUBG PC'
  | 'Co-op & Story'
  | 'Horror & Survival'
  | 'Stream Tech & AI';

export interface FeaturedGame {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  categories: Exclude<GameCategory, 'All Games'>[];
  artwork: string;
  youtubeVideoId: string;
  gameplayLabel: string;
  platform: string;
  accentColor: 'blue' | 'purple' | 'crimson';
  featured?: boolean;
}

export interface VideoItem {
  id: string;
  videoId: string;
  title: string;
  publishedAt: string;
  displayDate: string;
  duration: string;
  category: Exclude<VideoCategory, 'All Videos'>;
  thumbnailUrl?: string;
  viewCount?: string;
  description?: string;
}

export interface PlaylistEpisode {
  videoId: string;
  title: string;
  duration: string;
}

export interface PlaylistItem {
  id: string;
  playlistId: string;
  title: string;
  subtitle: string;
  description: string;
  artwork: string;
  episodeCountLabel: string;
  leadVideoId: string;
  playlistUrl: string;
  episodes: PlaylistEpisode[];
}

export interface StreamScheduleSlot {
  id: string;
  day: string;
  time: string;
  title: string;
  game: string;
  mode: string;
}

export interface SocialLinkItem {
  id: 'youtube' | 'discord' | 'x' | 'kick';
  label: string;
  handle: string;
  url: string;
  description: string;
  cta: string;
}

export interface ChannelStats {
  subscribers: number;
  totalViews: number;
  videosUploaded: number;
  gamesFeatured: number;
  source: 'youtube-api' | 'config-snapshot';
  lastUpdated: string;
}

export interface LiveStatusData {
  isLive: boolean;
  liveVideoId: string | null;
  liveTitle: string | null;
  source: 'youtube-api' | 'standby';
}

export interface TheaterMedia {
  title: string;
  videoId?: string;
  playlistId?: string;
}
