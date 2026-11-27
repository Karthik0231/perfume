import React, { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP } from '@/lib/animations/gsapConfig';
import { BRAND_INFO } from '@/data/brand';
import { useUIStore } from '@/store/useUIStore';

const PRELOAD_ASSETS = [
  '/assets/logo-full.webp',
  '/assets/bottle-kadal.webp',
  '/assets/hero-ocean-mist.webp',
];

export const Preloader: React.FC = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const bottleRef = useRef<HTMLImageElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);

  const [progress, setProgress] = useState(0);
  const [assetsReady, setAssetsReady] = useState(false);

  const preloaderDone = useUIStore((s) => s.preloaderDone);
  const setPreloaderDone = useUIStore((s) => s.setPreloaderDone);
  const reducedMotion = useUIStore((s) => s.tierProfile.reducedMotion);

  useEffect(() => {
    if (preloaderDone) return;

    let loaded = 0;
    const total = PRELOAD_ASSETS.length;
    const proxy = { val: 0 };

    const updateTween = (target: number) => {
      gsap.to(proxy, {
        val: target,
        duration: 0.4,
        ease: 'power2.out',
        onUpdate: () => setProgress(Math.round(proxy.val)),
        onComplete: () => {
          if (target >= 100) setAssetsReady(true);
        },
      });
    };

    PRELOAD_ASSETS.forEach((src) => {
      const img = new Image();
      const markOne = () => {
        loaded += 1;
        updateTween(Math.round((loaded / total) * 100));
      };
      img.onload = () => {
        if (typeof img.decode === 'function') {
          img.decode().then(markOne).catch(markOne);
        } else {
          markOne();
        }
      };
      img.onerror = markOne;
      img.src = src;
    });
  }, [preloaderDone]);

  useGSAP(
    () => {
      if (preloaderDone || reducedMotion) return;
      if (logoRef.current) {
        gsap.fromTo(
          logoRef.current,
          { opacity: 0, y: 18, scale: 0.94 },
          { opacity: 1, y: 0, scale: 1, duration: 0.75, ease: 'power3.out' }
        );
      }
    },
    { scope: rootRef, dependencies: [preloaderDone, reducedMotion] }
  );

  useGSAP(
    () => {
      if (!assetsReady || preloaderDone) return;
      const root = rootRef.current;
      const bottle = bottleRef.current;
      const curtain = curtainRef.current;
      if (!root) return;

      if (reducedMotion) {
        gsap.to(root, {
          opacity: 0,
          duration: 0.3,
          onComplete: () => setPreloaderDone(true),
        });
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => setPreloaderDone(true),
      });

      if (bottle) {
        tl.fromTo(
          bottle,
          { y: 70, opacity: 0, scale: 0.85 },
          { y: 0, opacity: 1, scale: 1, duration: 0.65, ease: 'power3.out' }
        );
      }

      tl.to(logoRef.current, { opacity: 0.35, y: -10, duration: 0.45 }, '-=0.3');

      if (curtain) {
        tl.to(curtain, {
          yPercent: -100,
          duration: 0.82,
          ease: 'power4.inOut',
        });
      }

      tl.to(
        root,
        {
          opacity: 0,
          duration: 0.35,
          ease: 'power2.out',
        },
        '-=0.3'
      );
    },
    { scope: rootRef, dependencies: [assetsReady, preloaderDone, reducedMotion] }
  );

  if (preloaderDone) return null;

  return (
    <div
      ref={rootRef}
      role="status"
      aria-label="Loading Kundaroma experience"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#050B14] px-6 text-[#F6F1E7]"
    >
      <div
        ref={curtainRef}
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0E3A47]/40 via-[#050B14] to-[#050B14]"
      />

      <div className="relative z-10 flex flex-col items-center text-center">
        <img
          ref={logoRef}
          src={BRAND_INFO.logoFull}
          alt="Kundaroma by Sushmitha Saligrama"
          width={321}
          height={92}
          className="h-14 w-auto object-contain sm:h-20"
        />

        <div className="relative mt-8 h-36 w-28 sm:h-44 sm:w-32">
          <img
            ref={bottleRef}
            src="/assets/bottle-kadal.webp"
            alt="Kadal bottle preview"
            width={896}
            height={1200}
            className="h-full w-full object-contain opacity-0 will-change-transform"
          />
        </div>
      </div>

      <div className="relative z-10 mt-10 flex w-full max-w-xs flex-col items-center gap-2">
        <div className="h-[1px] w-full overflow-hidden bg-white/15">
          <div
            className="h-full bg-[#D9A55B] transition-all duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex w-full justify-between text-[11px] uppercase tracking-[0.26em] text-[#A3C4C7]">
          <span>Soul of the Coast</span>
          <span className="tabular-nums text-[#F6F1E7]">{progress}%</span>
        </div>
      </div>
    </div>
  );
};
