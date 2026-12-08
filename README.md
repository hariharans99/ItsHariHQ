# TN29LIVE — Official Gaming Creator & Live Streaming Website

> **PLAY. STREAM. CONQUER.**  
> Official web hub for **TN29LIVE** (`@TN29Live`), built with React, Vite, TypeScript, Tailwind CSS, GSAP + ScrollTrigger, Framer Motion, Lenis, and Three.js.

## Features

- **3D Interactive Hero**: Three.js terrain wireframe, crystalline orbital core, particle nebula, parallax channel backdrop, and masked GSAP typography reveal.
- **Authentic Channel Integration**: Pre-configured with real `@TN29Live` metadata (`UCeepKuvzaMMNQkAJratiIvA`), verified social links (YouTube, Discord, X, Kick, Twitch), and actual channel video IDs.
- **Strict Live Stream Honesty**: Never displays a fake `LIVE` badge. The pulsing live status activates only when `VITE_YOUTUBE_API_KEY` is configured and YouTube Data API v3 confirms an active broadcast.
- **Interactive Featured Games**: 3D perspective tilt cards with mouse-follow spotlight glow and genre filtering across Adventure, Horror, Story Mode, Multiplayer, Co-op, and Trending Games.
- **YouTube Theater Player & Gallery**: Filterable video gallery powered by YouTube video IDs with privacy-enhanced (`youtube-nocookie.com`) theater modal playback.
- **Central Configuration**: Edit channel info, video IDs, featured games, schedule slots, social URLs, and contact details in [`src/config/siteConfig.ts`](src/config/siteConfig.ts).

## Project Structure

```text
src/
  animations/   # GSAP + ScrollTrigger registration
  assets/       # Brand avatar/banner & featured game artwork
  components/   # Shared interactive UI (3D hero, tilt cards, modals, cursor)
  config/       # Centralized siteConfig.ts content management
  hooks/        # useYouTubeData, useScrollProgress, useReducedMotion
  pages/        # HomePage orchestration & Lenis smooth scroll
  sections/     # Hero, About, Games, Videos, Live, Stats, Community, Contact, Footer
  services/     # Optional YouTube Data API v3 client
  styles/       # Tailwind CSS v4 theme tokens & HUD effects
  types/        # Shared TypeScript interfaces
```

## Installation & Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. (Optional) Configure environment variables by copying `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   - `VITE_YOUTUBE_API_KEY`: Enables real-time subscriber/view counts, automatic latest uploads sync, and live broadcast detection.
   - `VITE_CONTACT_ENDPOINT`: Enables direct JSON POST submission for the contact form (defaults to a formatted `mailto:` draft when unset).
3. Start the dev server:
   ```bash
   npm run dev
   ```
4. Type-check and create a production build:
   ```bash
   npm run build
   ```

## Updating Content

Open `src/config/siteConfig.ts` to update:
- `videos`: Add or swap YouTube `videoId` entries.
- `featuredGames`: Update game descriptions, genres, artwork, or gameplay video links.
- `socials`: Update Discord, Instagram (marked editable placeholder), X, Kick, Twitch, or YouTube URLs.
- `liveStream.schedule`: Edit weekly stream days/times and upcoming stream notices.
- `contact.businessEmail`: Update the business email address.

## Deployment

Run `npm run build` to generate the static production bundle in `dist/`:
- **Vercel / Netlify / Cloudflare Pages**: Connect the repository, set build command `npm run build`, output directory `dist`, and add optional `VITE_*` environment variables in project settings.
- **Static Hosting / Nginx / S3**: Upload the contents of `dist/` and configure SPA fallback to `index.html`.
