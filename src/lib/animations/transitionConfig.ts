export type TransitionVariant = 'tide' | 'ripple' | 'product' | 'popstate';

export interface RouteTransitionMeta {
  title: string;
  subtitle: string;
  waveColors: [string, string, string]; // [sea-foam/crest, mid-layer, deep-base]
  accent: string;
  prefetchChunk: () => Promise<unknown>;
  heroImages: string[];
}

/**
 * Tunable timing and colour tokens for "The Tide Pull" transition system.
 */
export const TRANSITION_TIMINGS = {
  desktop: {
    cover: 0.28,
    holdMin: 0.14,
    holdMax: 1.4,
    pullBack: 0.34,
  },
  mobile: {
    cover: 0.22,
    holdMin: 0.1,
    holdMax: 1.2,
    pullBack: 0.28,
  },
  popstate: {
    cover: 0.18,
    holdMin: 0.05,
    pullBack: 0.22,
  },
  reducedMotion: {
    total: 0.28,
  },
  productFlight: {
    duration: 0.56,
  },
} as const;

export const ROUTE_META: Record<string, RouteTransitionMeta> = {
  '/': {
    title: 'Kundaroma',
    subtitle: 'Top · Heart · Base',
    waveColors: ['#A3C4C7', '#0E3A47', '#050B14'],
    accent: '#D9A55B',
    prefetchChunk: () => import('@/pages/HomePage'),
    heroImages: ['/assets/bottle-kadal.webp', '/assets/hero-ocean-mist.webp'],
  },
  '/shop': {
    title: 'Shop',
    subtitle: 'Coastal Editions',
    waveColors: ['#A3C4C7', '#164E5E', '#0E3A47'],
    accent: '#A3C4C7',
    prefetchChunk: () => import('@/pages/ShopPage'),
    heroImages: ['/assets/bottle-kadal.webp'],
  },
  '/product': {
    title: 'Kadal',
    subtitle: 'Eau De Perfum · 50ml',
    waveColors: ['#E9DCC6', '#D9A55B', '#0E3A47'],
    accent: '#D9A55B',
    prefetchChunk: () => import('@/pages/ProductPage'),
    heroImages: ['/assets/bottle-kadal.webp'],
  },
  '/about': {
    title: 'Our Story',
    subtitle: 'Sushmitha Saligrama',
    waveColors: ['#E9DCC6', '#0E3A47', '#07222B'],
    accent: '#E9DCC6',
    prefetchChunk: () => import('@/pages/AboutPage'),
    heroImages: ['/assets/founder-real-3.webp'],
  },
  '/contact': {
    title: 'Contact',
    subtitle: 'Udupi Atelier',
    waveColors: ['#F6F1E7', '#A3C4C7', '#0E3A47'],
    accent: '#A3C4C7',
    prefetchChunk: () => import('@/pages/ContactPage'),
    heroImages: [],
  },
  '/blog': {
    title: 'Journal',
    subtitle: 'Fragrance Stories',
    waveColors: ['#D9A55B', '#0E3A47', '#050B14'],
    accent: '#D9A55B',
    prefetchChunk: () => import('@/pages/BlogPage'),
    heroImages: ['/assets/hero-ocean-mist.webp'],
  },
  '/track-order': {
    title: 'Track Order',
    subtitle: 'Kundaroma Dispatch',
    waveColors: ['#A3C4C7', '#0E3A47', '#050B14'],
    accent: '#D9A55B',
    prefetchChunk: () => import('@/pages/TrackOrderPage'),
    heroImages: [],
  },
  '/terms': {
    title: 'Terms',
    subtitle: 'Conditions of Use',
    waveColors: ['#A3C4C7', '#0E3A47', '#050B14'],
    accent: '#E9DCC6',
    prefetchChunk: () => import('@/pages/TermsPage'),
    heroImages: [],
  },
  '/privacy': {
    title: 'Privacy',
    subtitle: 'Data Stewardship',
    waveColors: ['#A3C4C7', '#0E3A47', '#050B14'],
    accent: '#E9DCC6',
    prefetchChunk: () => import('@/pages/PrivacyPage'),
    heroImages: [],
  },
};

export function resolveRouteMeta(pathname: string): RouteTransitionMeta {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean.startsWith('/buy-now') || clean.startsWith('/product')) {
    return ROUTE_META['/product'];
  }
  return ROUTE_META[clean] || ROUTE_META['/'];
}
