# HARI HQ (@ItsHariHQ) — Official Gaming & Streaming Hub

> **CREATE. PLAY. EXPLORE.**  
> Official website for **HARI HQ** (`@ItsHariHQ`, Channel ID `UCeepKuvzaMMNQkAJratiIvA`), built with React, Vite, TypeScript, Tailwind CSS, GSAP + ScrollTrigger, Framer Motion, Lenis, and Three.js.

## Features

- **3D Interactive Hero**: Three.js terrain wireframe, crystalline orbital core, particle nebula, and fluid-obsidian parallax banner backdrop.
- **Live Stream Tab (`#live`)**: Embeds the channel's current live broadcast directly via `https://www.youtube.com/embed/live_stream?channel=UCeepKuvzaMMNQkAJratiIvA`, with a quick toggle to replay VODs.
- **Curated Playlists (`#playlists`)**: Full series playback (`IT TAKES TWO`, `A WAY OUT`) with episode drawers and YouTube playlist modal embeds (`videoseries?list=...`).
- **Featured Games & Video Archive**: 3D tilt cards filtered across 6 game genres and filterable YouTube uploads with theater modal playback.
- **Community Links**: Verified connections for YouTube (`@ItsHariHQ`), Discord (`discord.gg/TafYG9EnCR`), X (`@itsHariHQ`), and Kick (`kick.com/HariHQ`).
- **Central Configuration**: Edit channel metadata, playlists, video IDs, featured games, schedule slots, and social links in [`src/config/siteConfig.ts`](src/config/siteConfig.ts).

## Installation & Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. (Optional) Add a YouTube Data API v3 key in `.env` from `.env.example`:
   ```bash
   cp .env.example .env
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```
