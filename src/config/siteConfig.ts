import creatorAvatar from '../assets/brand/creator-avatar.webp';
import bgmiArt from '../assets/games/bgmi.webp';
import gtavArt from '../assets/games/gtav.webp';
import pubgPcArt from '../assets/games/pubg-pc.webp';
import itTakesTwoArt from '../assets/games/it-takes-two.webp';
import aWayOutArt from '../assets/games/a-way-out.webp';
import anomalyCompanyArt from '../assets/games/anomaly-company.webp';
import greenHellArt from '../assets/games/green-hell.webp';
import subwaySurfersArt from '../assets/games/subway-surfers.webp';
import type {
  FeaturedGame,
  GameCategory,
  PlaylistItem,
  SocialLinkItem,
  VideoCategory,
  VideoItem,
} from '../types/content';

export const getYoutubeThumbnail = (
  videoId: string,
  quality: 'maxresdefault' | 'hqdefault' | 'sddefault' = 'maxresdefault',
): string => `https://i.ytimg.com/vi/${videoId}/${quality}.jpg`;

export const getYoutubeWatchUrl = (videoId: string): string =>
  `https://www.youtube.com/watch?v=${videoId}`;

export const getYoutubeEmbedUrl = (videoId: string, autoplay = true): string =>
  `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1${
    autoplay ? '&autoplay=1' : ''
  }`;

export const getYoutubePlaylistEmbedUrl = (
  playlistId: string,
  autoplay = true,
): string =>
  `https://www.youtube-nocookie.com/embed/videoseries?list=${playlistId}&rel=0&modestbranding=1${
    autoplay ? '&autoplay=1' : ''
  }`;

const CHANNEL_ID = 'UCeepKuvzaMMNQkAJratiIvA';

export const siteConfig = {
  brand: {
    name: 'HARI HQ',
    handle: '@ItsHariHQ',
    channelId: CHANNEL_ID,
    tagline: 'Create. Play. Explore.',
    heroSupport:
      'Tamil and English gaming from India — competitive BGMI and PUBG PC squads, complete co-op story campaigns, survival horror, and live streams built with local AI tools.',
    youtubeUrl: 'https://www.youtube.com/@ItsHariHQ',
    subscribeUrl: 'https://www.youtube.com/@ItsHariHQ?sub_confirmation=1',
    livePageUrl: 'https://www.youtube.com/@ItsHariHQ/live',
    avatarImage: creatorAvatar,
    joinedDate: 'Jan 10, 2025',
    location: 'India',
    languages: ['Tamil', 'English'],
  },

  about: {
    eyebrow: 'Channel overview',
    heading: 'Squad play, full story runs, and live broadcast craft',
    description:
      'Started in January 2025, HARI HQ pairs tactical battlegrounds and multi-part co-op playthroughs with hands-on stream engineering around Streamer.bot and local Ollama AI.',
    pillars: [
      {
        code: '01',
        title: 'Battlegrounds & Sandbox',
        detail:
          'Ranked BGMI drops, PUBG PC tactical rotations, and spontaneous Los Santos sessions in GTA V.',
      },
      {
        code: '02',
        title: 'Co-op Story Campaigns',
        detail:
          'Unabridged multi-episode playthroughs across It Takes Two, A Way Out, and cooperative survival horror.',
      },
      {
        code: '03',
        title: 'Live Stream Engineering',
        detail:
          'Custom interactive broadcast tools powered by Streamer.bot and local Gemma 12B / Ollama voice and chat workflows.',
      },
    ],
  },

  statsBaseline: {
    subscribers: 573,
    totalViews: 43580,
    videosUploaded: 213,
    gamesFeatured: 8,
    snapshotDate: 'Dec 8, 2026',
  },

  liveStream: {
    eyebrow: 'Live broadcast',
    heading: 'Stream arena & latest replay',
    featuredVodId: 'bwdkop3ZbHA',
    featuredVodTitle: 'Subway Surfers 7-Hour Endurance Run',
    cadence: {
      headline: 'Live drops announced first on Discord and YouTube',
      summary:
        'Streams go live in the evenings and late nights IST based on squad readiness and ongoing co-op chapters.',
      rotation: ['BGMI', 'GTA V', 'PUBG PC', 'It Takes Two', 'Horror Co-op'],
      note: 'While the channel is offline, load the most recent stream replay directly in the theater or enable alerts below.',
    },
  },

  gameCategories: [
    'All Games',
    'Trending',
    'Multiplayer & Co-op',
    'Story & Survival',
  ] as GameCategory[],

  featuredGames: [
    {
      id: 'bgmi',
      title: 'BGMI',
      subtitle: 'Arctic Chronicles · Squad Ranked',
      description:
        'Tamil squad callouts, winter update drops, and M416 Glacier clutch sessions.',
      categories: ['Trending', 'Multiplayer & Co-op'],
      artwork: bgmiArt,
      youtubeVideoId: '7pOPahirf08',
      gameplayLabel: 'Watch stream',
      platform: 'Mobile / Emulator',
      featured: true,
    },
    {
      id: 'gta-v',
      title: 'Grand Theft Auto V',
      subtitle: 'Los Santos Sandbox',
      description:
        'Police pursuits, heist runs, stunt drives, and unscripted open-world chaos.',
      categories: ['Trending', 'Story & Survival'],
      artwork: gtavArt,
      youtubeVideoId: 'MVcurwOUA_I',
      gameplayLabel: 'Watch stream',
      platform: 'PC',
      featured: true,
    },
    {
      id: 'pubg-pc',
      title: 'PUBG: Battlegrounds',
      subtitle: 'PC Tactical Comeback',
      description:
        'Long-range gunplay, final-circle rotations, and Attack on Titan crossover drops.',
      categories: ['Trending', 'Multiplayer & Co-op'],
      artwork: pubgPcArt,
      youtubeVideoId: 'dIJGeHM2FHA',
      gameplayLabel: 'Watch stream',
      platform: 'PC',
    },
    {
      id: 'it-takes-two',
      title: 'It Takes Two',
      subtitle: 'Split-Screen Co-op Story',
      description:
        'Puzzle-platforming teamwork, boss encounters, and full Tamil co-op commentary.',
      categories: ['Multiplayer & Co-op', 'Story & Survival'],
      artwork: itTakesTwoArt,
      youtubeVideoId: 'XyLieoTdxNE',
      gameplayLabel: 'Watch Part 1',
      platform: 'PC Co-op',
    },
    {
      id: 'a-way-out',
      title: 'A Way Out',
      subtitle: 'Prison Escape Thriller',
      description:
        'Stealth breakouts, synchronized takedowns, and duo decisions from lockup to escape.',
      categories: ['Multiplayer & Co-op', 'Story & Survival'],
      artwork: aWayOutArt,
      youtubeVideoId: '2MXZR4F3nVg',
      gameplayLabel: 'Watch Part 2',
      platform: 'PC Co-op',
    },
    {
      id: 'anomaly-company',
      title: 'Anomaly Company',
      subtitle: 'Co-op Survival Horror',
      description:
        'Unlit corridors, relentless entities, and tense squad comms in hostile sectors.',
      categories: ['Multiplayer & Co-op', 'Story & Survival'],
      artwork: anomalyCompanyArt,
      youtubeVideoId: '6b8jUWPuJSI',
      gameplayLabel: 'Watch horror run',
      platform: 'PC Co-op',
    },
    {
      id: 'green-hell',
      title: 'Green Hell',
      subtitle: 'Amazonian Survival',
      description:
        'Rainforest survival from scratch — shelter building, sanity control, and story exploration.',
      categories: ['Story & Survival'],
      artwork: greenHellArt,
      youtubeVideoId: 'WPQKbgE6PS4',
      gameplayLabel: 'Watch survival',
      platform: 'PC Survival',
    },
    {
      id: 'subway-surfers',
      title: 'Subway Surfers',
      subtitle: '7-Hour Endurance Runs',
      description:
        'Marathon reflex challenges pushing new personal records alongside live chat.',
      categories: ['Trending'],
      artwork: subwaySurfersArt,
      youtubeVideoId: 'bwdkop3ZbHA',
      gameplayLabel: 'Watch endurance',
      platform: 'Mobile / Live',
    },
  ] as FeaturedGame[],

  videoCategories: [
    'All Videos',
    'Action & Battlegrounds',
    'Co-op & Horror',
    'Stream Tech & AI',
  ] as VideoCategory[],

  videos: [
    {
      id: 'vid-subway',
      videoId: 'bwdkop3ZbHA',
      title: 'Subway Surfers 7-Hour Endurance Run',
      publishedAt: '2026-12-08',
      displayDate: 'Dec 8, 2026',
      duration: '7:19:03',
      category: 'Action & Battlegrounds',
      viewCount: '455 views',
      description: 'Seven-hour endless runner endurance challenge stream.',
    },
    {
      id: 'vid-bgmi-1',
      videoId: '7pOPahirf08',
      title: 'BGMI Live — Squad Tactical Drop & Ranked Push',
      publishedAt: '2026-12-04',
      displayDate: 'Dec 4, 2026',
      duration: '3:42:25',
      category: 'Action & Battlegrounds',
      viewCount: '95 views',
      description: 'Live BGMI squad battles with tactical callouts and clutch moments.',
    },
    {
      id: 'vid-itt-1',
      videoId: 'XyLieoTdxNE',
      title: 'It Takes Two Live Part 1 — Tamil Co-op Gameplay',
      publishedAt: '2026-12-02',
      displayDate: 'Dec 2, 2026',
      duration: '3:24:15',
      category: 'Co-op & Horror',
      viewCount: '94 views',
      description: 'Co-op story adventure kicking off It Takes Two live with Tamil commentary.',
    },
    {
      id: 'vid-awo-2',
      videoId: '2MXZR4F3nVg',
      title: 'A Way Out Live Part 2 — Co-op Prison Escape',
      publishedAt: '2026-12-01',
      displayDate: 'Dec 1, 2026',
      duration: '3:37:13',
      category: 'Co-op & Horror',
      viewCount: '32 views',
      description: 'Part 2 of the high-stakes prison breakout mission in A Way Out.',
    },
    {
      id: 'vid-awo-1',
      videoId: 'CnYECGfKEKg',
      title: 'A Way Out Live Part 1 — Prison Escape Begins',
      publishedAt: '2026-11-30',
      displayDate: 'Nov 30, 2026',
      duration: '2:58:43',
      category: 'Co-op & Horror',
      viewCount: '95 views',
      description: 'Launching the co-op prison break narrative adventure in Tamil.',
    },
    {
      id: 'vid-bgmi-ai',
      videoId: 'qmEzt8ouwAM',
      title: 'BGMI 4.7 Update + Gemma 12B AI Chat Assistant',
      publishedAt: '2026-11-27',
      displayDate: 'Nov 27, 2026',
      duration: '2:53:24',
      category: 'Stream Tech & AI',
      viewCount: '41 views',
      description: 'Arctic Chronicles BGMI 4.7 gameplay paired with local Google Gemma 12B live stream AI.',
    },
    {
      id: 'vid-pubg-comeback',
      videoId: 'grJ_iNeY6a8',
      title: 'The Comeback — PUBG PC Live Marathon',
      publishedAt: '2026-11-24',
      displayDate: 'Nov 24, 2026',
      duration: '6:34:46',
      category: 'Action & Battlegrounds',
      viewCount: '129 views',
      description: 'Six-hour PUBG PC comeback marathon packed with clutch sprays and chicken dinners.',
    },
    {
      id: 'vid-gtav-1',
      videoId: 'MVcurwOUA_I',
      title: 'GTA V Before GTA 6 — Los Santos Chaos Begins',
      publishedAt: '2026-11-18',
      displayDate: 'Nov 18, 2026',
      duration: '7:12:52',
      category: 'Action & Battlegrounds',
      viewCount: '287 views',
      description: 'Seven-hour GTA V sandbox stream featuring police chases, missions, and stunts.',
    },
    {
      id: 'vid-pubg-aot',
      videoId: 'dIJGeHM2FHA',
      title: 'PUBG PC × Attack on Titan Collab Event',
      publishedAt: '2026-10-08',
      displayDate: 'Oct 8, 2026',
      duration: '4:44:25',
      category: 'Action & Battlegrounds',
      viewCount: '157 views',
      description: 'Exploring the Attack on Titan crossover event in PUBG: Battlegrounds PC.',
    },
    {
      id: 'vid-anomaly',
      videoId: '6b8jUWPuJSI',
      title: 'Anomaly Company — Multiplayer Horror Run',
      publishedAt: '2026-10-05',
      displayDate: 'Oct 5, 2026',
      duration: '3:02:49',
      category: 'Co-op & Horror',
      viewCount: '108 views',
      description: 'Multiplayer horror co-op inside haunted Anomaly Company sectors.',
    },
    {
      id: 'vid-greenhell',
      videoId: 'WPQKbgE6PS4',
      title: 'Green Hell Gameplay Tamil — Jungle Survival Begins',
      publishedAt: '2026-09-28',
      displayDate: 'Sep 28, 2026',
      duration: '2:07:56',
      category: 'Co-op & Horror',
      viewCount: '164 views',
      description: 'Surviving the Amazon rainforest from scratch in Green Hell.',
    },
    {
      id: 'vid-ollama',
      videoId: 'aOZjTtP3Qmo',
      title: 'Live Ollama AI + Streamer.bot Local Stream Setup',
      publishedAt: '2026-09-12',
      displayDate: 'Sep 12, 2026',
      duration: '3:01:01',
      category: 'Stream Tech & AI',
      viewCount: '239 views',
      description: 'Building a real-time local AI assistant powered by Ollama and Streamer.bot.',
    },
  ] as VideoItem[],

  playlists: [
    {
      id: 'pl-it-takes-two',
      playlistId: 'PLbxH1Av0Otz0',
      title: 'It Takes Two',
      subtitle: 'Co-op Story Campaign',
      description:
        'Full Tamil split-screen co-op playthrough packed with teamwork puzzles, boss battles, and unscripted moments.',
      artwork: itTakesTwoArt,
      episodeCountLabel: 'Series · Co-op Live',
      leadVideoId: 'XyLieoTdxNE',
      playlistUrl: 'https://www.youtube.com/watch?v=XyLieoTdxNE&list=PLbxH1Av0Otz0',
      episodes: [
        {
          videoId: 'XyLieoTdxNE',
          title: 'It Takes Two Live Part 1 — Tamil Gaming',
          duration: '3:24:15',
        },
      ],
    },
    {
      id: 'pl-a-way-out',
      playlistId: 'PLB3a1QzVGoGQ',
      title: 'A Way Out',
      subtitle: 'Co-op Prison Escape Saga',
      description:
        'Complete co-op prison break series following Leo and Vincent from cellblock escape to fugitive action.',
      artwork: aWayOutArt,
      episodeCountLabel: '2 Parts · 6h 35m',
      leadVideoId: '2MXZR4F3nVg',
      playlistUrl: 'https://www.youtube.com/watch?v=2MXZR4F3nVg&list=PLB3a1QzVGoGQ',
      episodes: [
        {
          videoId: 'CnYECGfKEKg',
          title: 'A Way Out Live Part 1 — Prison Escape Begins',
          duration: '2:58:43',
        },
        {
          videoId: '2MXZR4F3nVg',
          title: 'A Way Out Live Part 2 — Prison Breakout Continues',
          duration: '3:37:13',
        },
      ],
    },
  ] as PlaylistItem[],

  community: {
    eyebrow: 'Community',
    heading: 'Connect with HARI HQ',
    description:
      'Jump into squad matchmaking on Discord, catch live notifications on X, and follow broadcasts across YouTube and Kick.',
  },

  socials: [
    {
      id: 'youtube',
      label: 'YouTube',
      handle: '@ItsHariHQ',
      url: 'https://www.youtube.com/@ItsHariHQ',
      description:
        'Primary home for BGMI, GTA V, co-op story playlists, and livestreams.',
      cta: 'Visit YouTube',
    },
    {
      id: 'discord',
      label: 'Discord',
      handle: 'discord.gg/TafYG9EnCR',
      url: 'https://discord.gg/TafYG9EnCR',
      description:
        'Squad voice lobbies, stream pings, and co-op community nights.',
      cta: 'Join Discord',
    },
    {
      id: 'x',
      label: 'X (Twitter)',
      handle: '@itsHariHQ',
      url: 'https://x.com/itsHariHQ',
      description:
        'Go-live alerts, short highlights, and channel announcements.',
      cta: 'Follow on X',
    },
    {
      id: 'kick',
      label: 'Kick',
      handle: 'kick.com/HariHQ',
      url: 'https://kick.com/HariHQ',
      description:
        'Extended marathon streams and live gameplay broadcasts.',
      cta: 'Watch on Kick',
    },
  ] as SocialLinkItem[],

  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Games', href: '#games' },
    { label: 'Videos', href: '#videos' },
    { label: 'Community', href: '#community' },
  ],
} as const;
