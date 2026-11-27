export type DeviceTier = 'high' | 'mid' | 'low';

export interface TierProfile {
  tier: DeviceTier;
  reducedMotion: boolean;
  isTouch: boolean;
  enableGrain: boolean;
  enableParticles: boolean;
  enableCustomCursor: boolean;
  enablePins: boolean;
  scrubValue: number;
}

interface NavigatorConnection {
  saveData?: boolean;
  effectiveType?: string;
}

interface ExtendedNavigator extends Navigator {
  deviceMemory?: number;
  connection?: NavigatorConnection;
}

/**
 * Evaluates device hardware, network hints, viewport size, and motion preferences
 * to adapt GSAP timeline complexity for consistent 60fps mobile & desktop playback.
 */
export function detectTier(): TierProfile {
  if (typeof window === 'undefined') {
    return {
      tier: 'mid',
      reducedMotion: false,
      isTouch: false,
      enableGrain: false,
      enableParticles: false,
      enableCustomCursor: false,
      enablePins: true,
      scrubValue: 0.85,
    };
  }

  const nav = navigator as ExtendedNavigator;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
  const cores = nav.hardwareConcurrency ?? 4;
  const memory = nav.deviceMemory ?? 4;
  const saveData = Boolean(nav.connection?.saveData);
  const width = window.innerWidth;

  if (reducedMotion || saveData || cores <= 2 || memory <= 2) {
    return {
      tier: 'low',
      reducedMotion,
      isTouch,
      enableGrain: false,
      enableParticles: false,
      enableCustomCursor: false,
      enablePins: !reducedMotion,
      scrubValue: 0.45,
    };
  }

  if (cores >= 8 && memory >= 8 && width >= 1024 && !isTouch) {
    return {
      tier: 'high',
      reducedMotion: false,
      isTouch: false,
      enableGrain: true,
      enableParticles: true,
      enableCustomCursor: true,
      enablePins: true,
      scrubValue: 0.9,
    };
  }

  return {
    tier: 'mid',
    reducedMotion: false,
    isTouch,
    enableGrain: false,
    enableParticles: !isTouch,
    enableCustomCursor: !isTouch && width >= 1024,
    enablePins: true,
    scrubValue: isTouch ? 0.6 : 0.85,
  };
}
