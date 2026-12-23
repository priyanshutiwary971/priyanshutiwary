# Eminelleviz

Personal portfolio and showcase website for **Priyanshu Tiwary**, Video Architect based out of India.

## Highlights

- **Lightweight Particle Intro Loader:** RAM-friendly `<ParticleText />` scan animation with an italic *Instrument Serif* `by Priyanshu` blur-in byline that adapts to the host device's color scheme.
- **Device-Aware Dark & Light Themes:** Automatically follows OS theme preference on first load, with a manual Sun/Moon toggle beside the metallic-rim menu button.
- **Interactive Reel Carousel & iPhone 15 Mockup Modal:** Drag/swipe-enabled portrait reel strip with viewport-gated Vimeo embeds, colored shimmer loaders, prominent scroll controls, and a full iPhone lightbox player with mute toggle and volume slider.
- **Frosted Glass Bento System:** Unified dark/light frosted glass design across *Badges earned*, *My Clientele*, *What I bring to the timeline.*, and the edge-to-edge *Client feedback* marquee.
- **3D Interactive Lanyard Card:** Metallic-finish portrait card hanging cleanly beneath the About section with mobile-tuned DPR and idle physics sleep.
- **Cal.com Booking Integration:** Deferred embed initialization so booking never blocks initial paint.
- **Performance Tuned:** Static intro loading (no white Suspense flash), mobile WebGL/DPR throttling, lazy viewport-gated video embeds, and GPU-composited transitions.

## Tech Stack

- **React 19** + **Vite 6**
- **Three.js** (interactive lanyard)
- **WebGL2** (Silk backdrop)
- **Cal.com Embed React**

## Run Locally

Requires Node.js 18 or newer.

```sh
pnpm install
pnpm dev
```

Build and preview production output:

```sh
pnpm build
pnpm preview
```

## Updating Content & Media

- Page copy, clientele, reel IDs, and Cal.com booking link: `src/App.jsx`
- Theme tokens and light-mode overrides: `src/tokens.css`, `src/styles.css`, and `src/light-theme.css`
- Portfolio imagery & mockup assets: `public/`
- Hero showreel video: update `showreel` in `src/App.jsx` (recommended: 4–8 MB H.264/MP4 with `-movflags +faststart` served with `Content-Type: video/mp4` for instant mobile playback).

## Credits

Landing page redesign, performance audit, and development by **AFTRVOID** (Aryan Sharma).
