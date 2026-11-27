import React, { createContext, useContext, useEffect, useState } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '@/lib/animations/gsapConfig';
import { useUIStore } from '@/store/useUIStore';

interface SmoothScrollContextValue {
  lenis: Lenis | null;
  stop: () => void;
  start: () => void;
  scrollToTop: () => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  lenis: null,
  stop: () => {},
  start: () => {},
  scrollToTop: () => {},
});

export const useSmoothScroll = () => useContext(SmoothScrollContext);

export const SmoothScrollProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);
  const tierProfile = useUIStore((s) => s.tierProfile);
  const preloaderDone = useUIStore((s) => s.preloaderDone);

  useEffect(() => {
    if (tierProfile.reducedMotion) {
      return;
    }

    const lenis = new Lenis({
      duration: tierProfile.tier === 'low' ? 0.9 : 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    if (!preloaderDone) {
      lenis.stop();
    }

    setLenisInstance(lenis);

    const handleFonts = () => {
      ScrollTrigger.refresh();
    };
    if (document.fonts?.ready) {
      document.fonts.ready.then(handleFonts);
    }

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenisInstance(null);
    };
  }, [tierProfile.reducedMotion, tierProfile.tier]);

  useEffect(() => {
    if (!lenisInstance) return;
    if (preloaderDone) {
      lenisInstance.start();
      ScrollTrigger.refresh();
    } else {
      lenisInstance.stop();
    }
  }, [lenisInstance, preloaderDone]);

  useEffect(() => {
    if (tierProfile.enableGrain) {
      document.body.classList.add('has-grain');
    } else {
      document.body.classList.remove('has-grain');
    }
  }, [tierProfile.enableGrain]);

  const stop = () => lenisInstance?.stop();
  const start = () => lenisInstance?.start();
  const scrollToTop = () => {
    if (lenisInstance) {
      lenisInstance.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  };

  return (
    <SmoothScrollContext.Provider value={{ lenis: lenisInstance, stop, start, scrollToTop }}>
      {children}
    </SmoothScrollContext.Provider>
  );
};
