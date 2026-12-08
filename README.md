# HARI HQ (@ItsHariHQ) — Official Gaming & Streaming Hub

> **Create. Play. Explore.**  
> Official website for **HARI HQ** (`@ItsHariHQ`), built with React 19, TypeScript, Vite, and Tailwind CSS v4.

## Architecture

- **Editorial Black & 24K Gold Design System**: Tokenized obsidian surfaces, hairline gold borders, `Bricolage Grotesque` + `DM Sans` typography (`tabular-nums` on channel metrics), and WCAG AA contrast compliance.
- **Live Broadcast Standby & YouTube Feed Sync (`/api/youtube`)**: Server-side Vercel function combining YouTube's Atom RSS feed and channel `/live` verification (plus optional `YOUTUBE_API_KEY` enrichment without exposing credentials to browsers). Avoids eager offline embeds and mounts YouTube players only on explicit user click.
- **Curated Game Roster, Video Archive & Co-op Playlists**: Keyboard-accessible filter tabs (`All Games` + 3 categories, `All Videos` + 3 categories), full episode series cards (`It Takes Two`, `A Way Out`), and focus-trapped theater/privacy modals.
- **Security & SEO**: Configured with strict `vercel.json` headers, canonical `https://itsharihq.vercel.app/` Open Graph & Twitter preview metadata, and verified community links for YouTube, Discord, X, and Kick.

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the local dev server:
   ```bash
   npm run dev
   ```
3. Run typecheck and production build:
   ```bash
   npm run typecheck
   npm run build
   ```
4. *(Optional on Vercel)* Add `YOUTUBE_API_KEY` in Vercel Project Settings → Environment Variables for live channel subscriber and view counts via `/api/youtube`.
