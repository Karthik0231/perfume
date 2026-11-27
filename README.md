# Kundaroma — Flagship Coastal Luxury Fragrance Experience

Ultra-smooth, scroll-choreographed React + GSAP + Lenis web experience for **Kundaroma** (`Kadal Eau De Perfum 50ml`, Sushmitha Saligrama).

## Tech Stack

- **Vite + React 18 + TypeScript**
- **React Router v6** (`/`, `/shop`, `/product/:slug`, `/buy-now/:slug`, `/about`, `/contact`, `/blog`, `/terms`, `/privacy`, `/track-order`)
- **GSAP 3 + ScrollTrigger + SplitText + Flip** via `@gsap/react` (`useGSAP`)
- **Lenis** smooth scrolling synced directly to `gsap.ticker`
- **Zustand** persistent state for Cart, Auth, and UI/Tier profile
- **Tailwind CSS** + CSS custom property design tokens
- **react-helmet-async** for SEO metadata & Product JSON-LD

## Setup & Deployment

```bash
npm install
npm run dev
```

Production build & preview:

```bash
npm run build
npm run preview
```

Deploy the generated `dist/` folder to Vercel, Netlify, or Cloudflare Pages with SPA fallback routing (`/* -> /index.html`).

## "The Tide Pull" Route Transition System

Centralized in `src/lib/animations/transitionConfig.ts` and orchestrated by `<PageTransition />`:

- **Primitives (`src/components/transitions/`):**
  - `TideWaves.tsx` — Pre-rendered multi-layer SVG waves (`sea-foam`, `ocean teal`, `midnight navy`) with organic path morphing and optional rising foam bubbles (HIGH tier only; 2 layers on mobile).
  - `RippleReveal.tsx` — Click-origin circular `clip-path` cover with concentric rings for link/button clicks.
  - `SharedElementFlight.tsx` — Flies the product bottle directly into `[data-shared-bottle]` on `ProductPage` when clicking a bottle card on Home or Shop.
  - `BrandLoader.tsx` — Branded Kundaroma crest loader with rising ocean-fill shimmer, inline `AsyncActionContent` (`ripple dots -> check tick`), and `CoastalSkeleton`.
- **Smart Variants (`src/hooks/useTransitionNavigate.ts`):**
  - Menu links -> Full upward multi-wave tide
  - Normal links/buttons -> Click-origin circular ripple
  - Product cards -> Shared-element bottle flight
  - Browser Back/Forward (`popstate`) -> Lightweight reversed tide (~0.5s)
  - Same-route / `#hash` -> Smooth `lenis.scrollTo` without transition
- **Tuning (`src/lib/animations/transitionConfig.ts`):**
  - Edit `TRANSITION_TIMINGS` (`desktop`, `mobile`, `popstate`, `reducedMotion`, `productFlight`) to adjust Cover, Hold (`0.4s` min / `2.0s` timeout), and Pull Back durations.
  - Edit `ROUTE_META` to customize per-destination wave tint colors, display titles, subtitles, and prefetched hero images.

## Folder Structure

- `src/components/` — Reusable motion & UI primitives (`SmoothScroll`, `Wordmark3D`, `SplitReveal`, `Magnetic`, `ParallaxImage`, `PinnedScene`, `PageTransition`, `FounderBadge`, `CustomCursor`, `Navbar`, `CartDrawer`, `AuthModal`, `SearchModal`, `ConfirmDialog`)
- `src/components/transitions/` — `TideWaves`, `RippleReveal`, `SharedElementFlight`, `BrandLoader`
- `src/sections/` — Scroll-driven homepage sections (`Preloader`, `HeroScene`, `StorySection`, `NotesJourneySection` 3-circle orbital alchemy, `ProductShowcaseSection`, `FounderSection`, `FooterSection`)
- `src/pages/` — Route-level views code-split with `React.lazy`
- `src/lib/animations/` — `gsapConfig.ts` & `transitionConfig.ts`
- `src/lib/detectTier/` — Hardware, memory, Save-Data, and `prefers-reduced-motion` profiling
- `src/store/` — Zustand stores (`useCartStore`, `useAuthStore`, `useUIStore`)
- `src/services/` — Auth & Razorpay/order mock service layer ready for real API wiring
- `src/data/` — Brand copy, Kadal product catalog, blog stories, Terms & Privacy

## Asset Pipeline & How to Swap Images

All production images live in `public/assets/` with WebP primary exports, responsive `480w`/`960w`/`1600w` `srcSet` variants, and PNG/JPG fallbacks:

| Asset Slot | Purpose |
| --- | --- |
| `logo-full.webp` / `.png` | Real Kundaroma brand logo (preloader, navbar, mobile menu, route transition, footer) |
| `logo-mark.webp` / `favicon.png` | Extracted `K` crest emblem for preloader ring, loaders, favicon & app icon |
| `og-image.jpg` | Social share preview (`1200x630`) combining real logo & Kadal bottle |
| `bottle-kadal.webp` / `.png` | Background-removed Kadal Eau De Perfum bottle |
| `founder-sushmitha-studio.webp`, `founder-sushmitha-editorial.webp`, `founder-sushmitha-casual-full.webp` | Full (non-cutout) founder photographs on Home Hero badge, Founder editorial collage & About page |
| `notes-top-cutout.webp`, `notes-middle-cutout.webp`, `notes-base-cutout.webp` | Background-removed ingredient clusters for 3-circle orbital Notes Journey |
| `hero-ocean-mist.webp`, `story-rain-coast.webp`, `moment-*.webp` | Coastal atmosphere & blog/story visuals |

## Scrub Tuning & Device Tier Behavior

- **Device tiering (`src/lib/detectTier/index.ts`):**
  - `high`: 14-layer CSS 3D `Wordmark3D` with `quickTo` tilt, grain overlay, floating particles, custom cursor, tide bubbles, shared-element bottle flight, `scrubValue: 0.9`.
  - `mid`: 14-layer CSS 3D wordmark with gentle sway/gyroscope on touch, wave transitions without bubbles, `scrubValue: 0.6` (touch) / `0.85` (desktop).
  - `low` / `prefers-reduced-motion` / `Save-Data`: flat 1-layer wordmark, no grain/particles/cursor, clean ~0.4s logo crossfade route transitions, `scrubValue: 0.45`.
