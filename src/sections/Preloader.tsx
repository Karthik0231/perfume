import React, { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP } from '@/lib/animations/gsapConfig';
import { BRAND_INFO } from '@/data/brand';
import { useUIStore } from '@/store/useUIStore';

const PRELOAD_ASSETS = [
  '/assets/logo-full.webp',
  '/assets/logo-mark.webp',
  '/assets/bottle-kadal.webp',
];

const RING_RADIUS = 58;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export const Preloader: React.FC = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const emblemRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const topCurtainRef = useRef<HTMLDivElement>(null);
  const bottomCurtainRef = useRef<HTMLDivElement>(null);

  const [progress, setProgress] = useState(0);
  const [assetsReady, setAssetsReady] = useState(false);

  const preloaderDone = useUIStore((s) => s.preloaderDone);
  const setPreloaderDone = useUIStore((s) => s.setPreloaderDone);
  const reducedMotion = useUIStore((s) => s.tierProfile.reducedMotion);
  const theme = useUIStore((s) => s.theme);

  useEffect(() => {
    if (preloaderDone) return;

    const assets = [
      ...PRELOAD_ASSETS,
      theme === 'light' ? '/assets/hero-ocean-day.webp' : '/assets/hero-ocean-mist.webp',
    ];
    let loaded = 0;
    const total = assets.length;
    const proxy = { val: 0 };

    const updateTween = (target: number) => {
      gsap.to(proxy, {
        val: target,
        duration: 0.35,
        ease: 'power2.out',
        onUpdate: () => setProgress(Math.round(proxy.val)),
        onComplete: () => {
          if (target >= 100) setAssetsReady(true);
        },
      });
    };

    assets.forEach((src) => {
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
      if (emblemRef.current) {
        gsap.fromTo(
          emblemRef.current,
          { scale: 0.85, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.65, ease: 'power3.out' }
        );
      }
      if (logoRef.current) {
        gsap.fromTo(
          logoRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.65, delay: 0.15, ease: 'power3.out' }
        );
      }
    },
    { scope: rootRef, dependencies: [preloaderDone, reducedMotion] }
  );

  // Split coastal curtains cleanly on 100% completion
  useGSAP(
    () => {
      if (!assetsReady || preloaderDone) return;
      const root = rootRef.current;
      const topC = topCurtainRef.current;
      const botC = bottomCurtainRef.current;
      if (!root) return;

      if (reducedMotion) {
        gsap.to(root, {
          opacity: 0,
          duration: 0.25,
          onComplete: () => setPreloaderDone(true),
        });
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => setPreloaderDone(true),
      });

      tl.to([emblemRef.current, logoRef.current], {
        scale: 1.04,
        opacity: 0,
        duration: 0.32,
        ease: 'power2.in',
      })
        .to(
          topC,
          { yPercent: -100, duration: 0.62, ease: 'power4.inOut', force3D: true },
          '-=0.05'
        )
        .to(
          botC,
          { yPercent: 100, duration: 0.62, ease: 'power4.inOut', force3D: true },
          '<'
        )
        .to(root, { opacity: 0, duration: 0.15 }, '-=0.15');
    },
    { scope: rootRef, dependencies: [assetsReady, preloaderDone, reducedMotion] }
  );

  if (preloaderDone) return null;

  const dashOffset = RING_CIRCUMFERENCE * (1 - progress / 100);

  const ringTrack = theme === 'light' ? 'rgba(5, 11, 20, 0.14)' : 'rgba(233, 220, 198, 0.14)';
  const ringGold = theme === 'light' ? '#AD772E' : '#D9A55B';

  return (
    <div
      ref={rootRef}
      role="status"
      aria-label="Loading Kundaroma experience"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-transparent px-6 text-[#050B14] dark:text-[#F6F1E7]"
    >
      <div
        ref={topCurtainRef}
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-[#F6F1E7] to-[#DCE8EA] dark:from-[#050B14] dark:to-[#071D26] will-change-transform"
      />
      <div
        ref={bottomCurtainRef}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#F6F1E7] to-[#DCE8EA] dark:from-[#050B14] dark:to-[#071D26] will-change-transform"
      />

      <div className="relative z-10 flex flex-col items-center text-center">
        <div ref={emblemRef} className="relative flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28">
          <svg className="h-full w-full -rotate-90" viewBox="0 0 132 132">
            <circle cx="66" cy="66" r={RING_RADIUS} fill="none" stroke={ringTrack} strokeWidth="1.5" />
            <circle
              cx="66"
              cy="66"
              r={RING_RADIUS}
              fill="none"
              stroke={ringGold}
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={dashOffset}
              className="transition-[stroke-dashoffset] duration-200"
            />
          </svg>
          <span className="font-editorial absolute text-xl tabular-nums sm:text-2xl">{progress}%</span>
        </div>

        <img
          ref={logoRef}
          src={BRAND_INFO.logoFull}
          alt="Kundaroma by Sushmitha Saligrama"
          width={321}
          height={92}
          className="logo-adaptive mt-7 h-12 w-auto object-contain sm:h-16"
        />

        <div className="mt-5 flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#0E3A47] dark:text-[#A3C4C7]">
          <span>Top</span>
          <span className="h-1 w-1 rounded-full bg-[#AD772E] dark:bg-[#D9A55B]" />
          <span>Heart</span>
          <span className="h-1 w-1 rounded-full bg-[#AD772E] dark:bg-[#D9A55B]" />
          <span>Base</span>
        </div>
      </div>
    </div>
  );
};
