import creatorAvatar from '../assets/brand/creator-avatar.jpg';
import channelBanner from '../assets/brand/channel-banner.jpg';
import bgmiArt from '../assets/games/bgmi.jpg';
import gtavArt from '../assets/games/gtav.jpg';
import pubgPcArt from '../assets/games/pubg-pc.jpg';
import itTakesTwoArt from '../assets/games/it-takes-two.jpg';
import aWayOutArt from '../assets/games/a-way-out.jpg';
import anomalyCompanyArt from '../assets/games/anomaly-company.jpg';
import greenHellArt from '../assets/games/green-hell.jpg';
import subwaySurfersArt from '../assets/games/subway-surfers.jpg';
import type {
  FeaturedGame,
  GameCategory,
  SocialLinkItem,
  StreamScheduleSlot,
  VideoCategory,
  VideoItem,
} from '../types/content';

/**
 * Helper to generate a YouTube thumbnail URL from a video ID.
 * Falls back gracefully in UI components if maxresdefault is unavailable.
 */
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

/**
 * Central configuration for the entire TN29LIVE website.
 * Update channel metadata, YouTube video IDs, featured games, social links,
 * and contact settings here without modifying UI components.
 */
export const siteConfig = {
  brand: {
    name: 'TN29LIVE',
    displayName: 'TN29 Live',
    handle: '@TN29Live',
    channelId: 'UCeepKuvzaMMNQkAJratiIvA',
    tagline: 'PLAY. STREAM. CONQUER.',
    heroSupport: 'Experience gaming beyond the ordinary.',
    youtubeUrl: 'https://www.youtube.com/@TN29Live',
    subscribeUrl: 'https://www.youtube.com/@TN29Live?sub_confirmation=1',
    avatarImage: creatorAvatar,
    bannerImage: channelBanner,
    joinedDate: 'Jan 10, 2025',
    location: 'India',
    languages: ['Tamil', 'English'],
    keywords: [
      'BGMI',
      'GTA V',
      'PUBG PC',
      'Co-op Story',
      'Horror Streams',
      'AI Stream Tech',
    ],
  },

  about: {
    eyebrow: '01 // CHANNEL IDENTITY',
    heading: 'MORE THAN JUST GAMING.',
    description:
      'TN29LIVE is a gaming-focused content channel bringing exciting gameplay, adventures, challenges and entertaining gaming experiences to the community.',
    creatorIntroduction:
      'Broadcasting from India in Tamil and English, TN29LIVE blends high-tempo multiplayer battles, gripping story-driven co-op runs, nerve-testing horror gauntlets, and custom local AI stream technology like Ollama + Gemma 12B into an interactive live arena.',
    pillars: [
      {
        code: '01',
        title: 'High-Stakes Action',
        detail:
          'Competitive BGMI drops, PUBG PC tactical clutch plays, and chaotic Los Santos GTA V mayhem.',
      },
      {
        code: '02',
        title: 'Story & Co-op Journeys',
        detail:
          'Full narrative playthroughs with friends across It Takes Two, A Way Out, and Green Hell survival.',
      },
      {
        code: '03',
        title: 'AI-Powered Broadcasts',
        detail:
          'Next-gen stream automation combining Streamer.bot and local Gemma/Ollama AI chat assistants.',
      },
    ],
  },

  /**
   * Verified channel baseline from @TN29Live (snapshot: Dec 8, 2026).
   * Automatically replaced with live numbers when VITE_YOUTUBE_API_KEY is configured.
   */
  statsBaseline: {
    subscribers: 573,
    totalViews: 43580,
    videosUploaded: 213,
    gamesFeatured: 8,
    snapshotDate: 'Dec 8, 2026',
  },

  /**
   * Live stream section configuration.
   * NOTE: Live indicator NEVER shows unless YouTube Data API v3 confirms an active live broadcast.
   */
  liveStream: {
    eyebrow: '04 // LIVE BROADCAST ARENA',
    heading: 'THE GAME IS ON.',
    defaultIsLive: false,
    featuredVodId: '7pOPahirf08',
    featuredVodTitle: 'BGMI Live — Squad Tactical Drop & Ranked Push | TN29LIVE',
    upcomingStream: {
      title: 'Next Live Session: Squad Drop & Co-op Story Continuation',
      game: 'BGMI / It Takes Two / GTA V',
      timingNote: 'Live announcements drop first on Discord & YouTube Notifications',
      isPlaceholder: true,
    },
    schedule: [
      {
        id: 'slot-mon',
        day: 'MON / WED',
        time: '8:30 PM IST',
        title: 'Tactical Battlegrounds',
        game: 'BGMI & PUBG PC',
        mode: 'Ranked Squads & Custom Challenges',
      },
      {
        id: 'slot-fri',
        day: 'FRIDAY',
        time: '9:00 PM IST',
        title: 'Co-op Story Mode Night',
        game: 'It Takes Two / A Way Out',
        mode: 'Full Episode Live Playthroughs',
      },
      {
        id: 'slot-sat',
        day: 'SATURDAY',
        time: '8:00 PM IST',
        title: 'Horror & Chaos Gauntlet',
        game: 'Anomaly Company / GTA V',
        mode: 'Multiplayer Horror & Viewer Missions',
      },
      {
        id: 'slot-sun',
        day: 'SUNDAY',
        time: '7:30 PM IST',
        title: 'Community Arena & Tech Lab',
        game: 'Green Hell / Arcade / AI Stream',
        mode: 'Survival Runs & Interactive AI Chat',
      },
    ] as StreamScheduleSlot[],
    scheduleDisclaimer:
      'Editable stream schedule template in src/config/siteConfig.ts — turn on YouTube bell notifications for exact go-live alerts.',
  },

  gameCategories: [
    'All Games',
    'Adventure Games',
    'Horror Games',
    'Story Mode Games',
    'Multiplayer Games',
    'Co-op Games',
    'Trending Games',
  ] as GameCategory[],

  featuredGames: [
    {
      id: 'bgmi',
      title: 'BGMI',
      subtitle: 'Battlegrounds Mobile India // 4.7 Arctic Chronicles',
      description:
        'High-intensity Tamil squad comms, ranked clutch pushes, Arctic Chronicles winter updates, and M416 Glacier combat showcases.',
      categories: ['Multiplayer Games', 'Trending Games'],
      artwork: bgmiArt,
      youtubeVideoId: '7pOPahirf08',
      gameplayLabel: 'Watch BGMI Gameplay',
      platform: 'Mobile / Emulator',
      accentColor: 'blue',
      featured: true,
    },
    {
      id: 'gta-v',
      title: 'Grand Theft Auto V',
      subtitle: 'Los Santos Chaos // Before GTA 6',
      description:
        'Unpredictable police chases, cinematic heist missions, outrageous stunt drives, and pure Los Santos sandbox chaos live with viewers.',
      categories: ['Adventure Games', 'Story Mode Games', 'Trending Games'],
      artwork: gtavArt,
      youtubeVideoId: 'MVcurwOUA_I',
      gameplayLabel: 'Watch GTA V Chaos',
      platform: 'PC',
      accentColor: 'purple',
      featured: true,
    },
    {
      id: 'pubg-pc',
      title: 'PUBG: Battlegrounds',
      subtitle: 'PC Tactical Comeback & Attack on Titan Collab',
      description:
        'Precision long-range gunplay, intense final-circle rotations, and massive Attack on Titan crossover event drops on PC.',
      categories: ['Multiplayer Games', 'Trending Games'],
      artwork: pubgPcArt,
      youtubeVideoId: 'dIJGeHM2FHA',
      gameplayLabel: 'Watch PUBG PC Stream',
      platform: 'PC',
      accentColor: 'blue',
    },
    {
      id: 'it-takes-two',
      title: 'It Takes Two',
      subtitle: 'Award-Winning Split-Screen Co-op Adventure',
      description:
        'Pure puzzle-platforming teamwork, inventive boss encounters, and hilarious co-op moments streamed in full Tamil commentary.',
      categories: ['Co-op Games', 'Adventure Games', 'Story Mode Games'],
      artwork: itTakesTwoArt,
      youtubeVideoId: 'XyLieoTdxNE',
      gameplayLabel: 'Watch Part 1 Live',
      platform: 'PC Co-op',
      accentColor: 'purple',
    },
    {
      id: 'a-way-out',
      title: 'A Way Out',
      subtitle: 'Co-op Prison Escape Thriller',
      description:
        'Two inmates, zero margin for error. High-tension stealth escapes, synchronized takedowns, and cinematic duo storytelling.',
      categories: ['Co-op Games', 'Story Mode Games', 'Adventure Games'],
      artwork: aWayOutArt,
      youtubeVideoId: '2MXZR4F3nVg',
      gameplayLabel: 'Watch Prison Escape',
      platform: 'PC Co-op',
      accentColor: 'blue',
    },
    {
      id: 'anomaly-company',
      title: 'Anomaly Company',
      subtitle: 'Multiplayer Survival Horror',
      description:
        'Dark corridors, terrifying entities, and chaotic squad panic under pressure in this unforgiving co-op horror experience.',
      categories: ['Horror Games', 'Multiplayer Games', 'Co-op Games'],
      artwork: anomalyCompanyArt,
      youtubeVideoId: '6b8jUWPuJSI',
      gameplayLabel: 'Watch Horror Run',
      platform: 'PC Horror Co-op',
      accentColor: 'crimson',
    },
    {
      id: 'green-hell',
      title: 'Green Hell',
      subtitle: 'Amazonian Survival Expedition',
      description:
        'Brutal rainforest survival testing sanity, shelter crafting, predator encounters, and story mystery in the uncharted jungle.',
      categories: ['Adventure Games', 'Story Mode Games', 'Horror Games'],
      artwork: greenHellArt,
      youtubeVideoId: 'WPQKbgE6PS4',
      gameplayLabel: 'Watch Jungle Survival',
      platform: 'PC Survival',
      accentColor: 'purple',
    },
    {
      id: 'subway-surfers',
      title: 'Subway Surfers',
      subtitle: 'High-Score Velocity Challenge',
      description:
        'Marathon reflex challenges pushing speed, precision lane swaps, and interactive live-chat high-score runs.',
      categories: ['Trending Games'],
      artwork: subwaySurfersArt,
      youtubeVideoId: 'bwdkop3ZbHA',
      gameplayLabel: 'Watch High-Score Run',
      platform: 'Mobile / Live',
      accentColor: 'blue',
    },
  ] as FeaturedGame[],

  videoCategories: [
    'All Videos',
    'BGMI',
    'GTA V',
    'PUBG PC',
    'Co-op & Story',
    'Horror & Survival',
    'Stream Tech & AI',
  ] as VideoCategory[],

  /**
   * Easily update or reorder videos by editing YouTube video IDs below.
   * When VITE_YOUTUBE_API_KEY is configured, the latest channel uploads automatically sync on top.
   */
  videos: [
    {
      id: 'vid-bgmi-1',
      videoId: '7pOPahirf08',
      title: 'BGMI Live — Squad Tactical Drop & Ranked Push',
      publishedAt: '2026-12-04',
      displayDate: 'Dec 4, 2026',
      duration: '3:42:25',
      category: 'BGMI',
      viewCount: '95 views',
      description: 'Live BGMI squad battles with tactical callouts and clutch moments.',
    },
    {
      id: 'vid-itt-1',
      videoId: 'XyLieoTdxNE',
      title: 'IT TAKES TWO LIVE PART-1 | Tamil Gaming | TN29LIVE',
      publishedAt: '2026-12-02',
      displayDate: 'Dec 2, 2026',
      duration: '3:24:15',
      category: 'Co-op & Story',
      viewCount: '94 views',
      description: 'Co-op story adventure kicking off It Takes Two live with Tamil commentary.',
    },
    {
      id: 'vid-awo-2',
      videoId: '2MXZR4F3nVg',
      title: 'A WAY OUT LIVE Part-2 | Co-op Prison Escape | Tamil Gameplay',
      publishedAt: '2026-12-01',
      displayDate: 'Dec 1, 2026',
      duration: '3:37:13',
      category: 'Co-op & Story',
      viewCount: '32 views',
      description: 'Part 2 of the high-stakes prison breakout mission in A Way Out.',
    },
    {
      id: 'vid-awo-1',
      videoId: 'CnYECGfKEKg',
      title: 'A WAY OUT LIVE Part-1 | Prison Escape Begins | Tamil Gameplay',
      publishedAt: '2026-11-30',
      displayDate: 'Nov 30, 2026',
      duration: '2:58:43',
      category: 'Co-op & Story',
      viewCount: '95 views',
      description: 'Launching the co-op prison break narrative adventure in Tamil.',
    },
    {
      id: 'vid-bgmi-ai',
      videoId: 'qmEzt8ouwAM',
      title: 'BGMI 4.7 UPDATE + GEMMA 12B AI CHAT ASSISTANT | M416 Glacier Gameplay',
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
      title: 'THE COMEBACK! PUBG PC LIVE | TN29LIVE',
      publishedAt: '2026-11-24',
      displayDate: 'Nov 24, 2026',
      duration: '6:34:46',
      category: 'PUBG PC',
      viewCount: '129 views',
      description: 'Six-hour PUBG PC comeback marathon packed with clutch sprays and chicken dinners.',
    },
    {
      id: 'vid-gtav-1',
      videoId: 'MVcurwOUA_I',
      title: 'GTA V BEFORE GTA 6! Los Santos Chaos Begins | TN29Live',
      publishedAt: '2026-11-18',
      displayDate: 'Nov 18, 2026',
      duration: '7:12:52',
      category: 'GTA V',
      viewCount: '287 views',
      description: 'Epic 7-hour GTA V sandbox stream featuring police chases, missions, and stunts.',
    },
    {
      id: 'vid-pubg-aot',
      videoId: 'dIJGeHM2FHA',
      title: 'PUBG PC × Attack on Titan COLLAB | New Skins & Titans | TN29LIVE',
      publishedAt: '2026-10-08',
      displayDate: 'Oct 2026',
      duration: '4:44:25',
      category: 'PUBG PC',
      viewCount: '157 views',
      description: 'Exploring the Attack on Titan crossover event in PUBG: Battlegrounds PC.',
    },
    {
      id: 'vid-anomaly',
      videoId: '6b8jUWPuJSI',
      title: 'ANOMALY COMPANY IS TERRIFYING | Multiplayer Horror Gameplay',
      publishedAt: '2026-10-05',
      displayDate: 'Oct 2026',
      duration: '3:02:49',
      category: 'Horror & Survival',
      viewCount: '108 views',
      description: 'Spine-chilling multiplayer horror co-op inside haunted Anomaly Company sectors.',
    },
    {
      id: 'vid-greenhell',
      videoId: 'WPQKbgE6PS4',
      title: 'GREEN HELL Gameplay Tamil | Jungle Survival Begins! | TN29LIVE',
      publishedAt: '2026-09-28',
      displayDate: 'Sep 2026',
      duration: '2:07:56',
      category: 'Horror & Survival',
      viewCount: '164 views',
      description: 'Surviving the unforgiving Amazon rainforest from scratch in Green Hell.',
    },
    {
      id: 'vid-ollama',
      videoId: 'aOZjTtP3Qmo',
      title: 'LIVE Ollama AI + Streamer.bot | Local AI Stream Setup',
      publishedAt: '2026-09-12',
      displayDate: 'Sep 2026',
      duration: '3:01:01',
      category: 'Stream Tech & AI',
      viewCount: '239 views',
      description: 'Building a real-time local AI assistant powered by Ollama and Streamer.bot.',
    },
    {
      id: 'vid-subway',
      videoId: 'bwdkop3ZbHA',
      title: 'TN29LIVE #subwaysurfers — 7-Hour Endurance Run',
      publishedAt: '2026-12-08',
      displayDate: 'Dec 8, 2026',
      duration: '7:19:03',
      category: 'BGMI',
      viewCount: '454 views',
      description: 'High-speed endless runner endurance challenge stream.',
    },
  ] as VideoItem[],

  community: {
    eyebrow: '06 // JOIN THE SQUAD',
    heading: 'JOIN THE TN29LIVE COMMUNITY.',
    description:
      'Connect beyond the livestream. Hang out with fellow PC & mobile gamers on Discord, catch live drops on YouTube, Kick, and Twitch, and never miss an upcoming co-op or tournament stream.',
  },

  socials: [
    {
      id: 'youtube',
      label: 'YouTube',
      handle: '@TN29Live',
      url: 'https://www.youtube.com/@TN29Live',
      description: 'Subscribe for BGMI, GTA V, PUBG PC, co-op story runs, and live broadcasts.',
      cta: 'Subscribe Now',
    },
    {
      id: 'discord',
      label: 'Discord',
      handle: 'discord.gg/TafYG9EnCR',
      url: 'https://discord.gg/TafYG9EnCR',
      description: 'Join squad matchmaking, stream pings, game nights, and community voice lobbies.',
      cta: 'Join Discord',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@tn29live',
      url: 'https://www.instagram.com/tn29live',
      description: 'Short-form highlights, stream clips, and creator updates (editable placeholder URL).',
      cta: 'Follow Profile',
      isPlaceholder: true,
    },
    {
      id: 'x',
      label: 'X (Twitter)',
      handle: '@TN29LIVE',
      url: 'https://x.com/TN29LIVE',
      description: 'Real-time stream alerts, schedule drops, and gaming commentary.',
      cta: 'Follow on X',
    },
    {
      id: 'kick',
      label: 'Kick',
      handle: 'kick.com/tn29live',
      url: 'https://kick.com/tn29live',
      description: 'Alternative live stream feed for extended marathon sessions.',
      cta: 'Watch on Kick',
    },
    {
      id: 'twitch',
      label: 'Twitch',
      handle: 'twitch.tv/tn29live',
      url: 'https://www.twitch.tv/tn29live',
      description: 'Multi-stream gaming broadcasts and interactive live sessions.',
      cta: 'Follow Twitch',
    },
  ] as SocialLinkItem[],

  contact: {
    eyebrow: '07 // PARTNERSHIPS & COLLABS',
    heading: 'LET’S BUILD SOMETHING EPIC.',
    description:
      'Open for gaming brand sponsorships, creator collaborations, custom hardware/software showcases, and esports event partnerships.',
    /** Replace with your official business inbox in src/config/siteConfig.ts */
    businessEmail: 'contact@tn29live.gg',
    isPlaceholderEmail: true,
    inquiryTypes: [
      'Business & Sponsorships',
      'Creator Collaborations',
      'Gaming Partnerships',
      'Esports & Events',
    ],
  },

  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Games', href: '#games' },
    { label: 'Videos', href: '#videos' },
    { label: 'Live', href: '#live' },
    { label: 'Stats', href: '#stats' },
    { label: 'Community', href: '#community' },
    { label: 'Contact', href: '#contact' },
  ],
} as const;
