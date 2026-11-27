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

## Folder Structure

- `src/components/` — Reusable motion & UI primitives (`SmoothScroll`, `Wordmark3D`, `SplitReveal`, `Magnetic`, `ParallaxImage`, `PinnedScene`, `PageTransition`, `CustomCursor`, `Navbar`, `CartDrawer`, `AuthModal`, `SearchModal`, `ConfirmDialog`)
- `src/sections/` — Scroll-driven homepage sections (`Preloader`, `HeroScene`, `StorySection`, `NotesJourneySection`, `ProductShowcaseSection`, `BestForSection`, `FounderSection`, `FooterSection`)
- `src/pages/` — Route-level views code-split with `React.lazy`
- `src/lib/animations/` — Centralized GSAP plugin registration & defaults
- `src/lib/detectTier/` — Hardware, memory, Save-Data, and `prefers-reduced-motion` profiling
- `src/store/` — Zustand stores (`useCartStore`, `useAuthStore`, `useUIStore`)
- `src/services/` — Auth & Razorpay/order mock service layer ready for real API wiring
- `src/data/` — Brand copy, Kadal product catalog, blog stories, Terms & Privacy

## Asset Pipeline & How to Swap Images

All production images live in `public/assets/` with WebP primary exports, responsive `480w`/`960w`/`1600w` `srcSet` variants, and PNG/JPG fallbacks:

| Asset Slot | Purpose |
| --- | --- |
| `logo-full.webp` / `.png` | Real Kundaroma brand logo (preloader, navbar, mobile menu, route transition, footer) |
| `logo-mark.webp` / `favicon.png` | Extracted `K` crest emblem for favicon & app icon |
| `og-image.jpg` | Social share preview (`1200x630`) combining real logo & Kadal bottle |
| `bottle-kadal.webp` / `.png` | Background-removed Kadal Eau De Perfum bottle (hero 3D depth, notes journey, product spotlight) |
| `founder-sushmitha-saree-cutout.webp` | Background-removed Sushmitha Saligrama portrait on Home & Hero badge |
| `founder-sushmitha-editorial.webp` & `founder-sushmitha-casual-full.webp` | Full founder portraits on About page |
| `notes-top-cutout.webp`, `notes-middle-cutout.webp`, `notes-base-cutout.webp` | Background-removed ingredient clusters for Notes Journey |
| `hero-ocean-mist.webp`, `story-rain-coast.webp`, `moment-*.webp` | Coastal atmosphere & Best For clip-path reveal scenes |

To swap any image: replace the corresponding `.webp` / `.png` files in `public/assets/` (and optional `-480.webp` / `-960.webp` responsive sizes), or update paths in `src/data/brand.ts`.

## Scrub Tuning & Device Tier Behavior

- **Device tiering (`src/lib/detectTier/index.ts`):**
  - `high` (>= 8 cores, >= 8 GB RAM, desktop non-touch): 14-layer CSS 3D `Wordmark3D` with `quickTo` tilt, grain overlay, floating mist particles, custom cursor, `scrubValue: 0.9`.
  - `mid` (typical phones & laptops): 14-layer CSS 3D wordmark with gentle sway/gyroscope on touch, no grain, `scrubValue: 0.6` (touch) / `0.85` (desktop).
  - `low` / `prefers-reduced-motion` / `Save-Data`: flat 1-layer wordmark, no grain/particles/cursor, pins disabled under reduced-motion, `scrubValue: 0.45`.
- **Scrub & pin duration:** Adjust `end` offsets (`+=165%` desktop / `+=125%` mobile) in `HeroScene.tsx`, `StorySection.tsx`, and `NotesJourneySection.tsx`.
