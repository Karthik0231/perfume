import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap, ScrollTrigger } from '@/lib/animations/gsapConfig';
import { BRAND_INFO } from '@/data/brand';
import { useUIStore } from '@/store/useUIStore';
import { useSmoothScroll } from '@/components/SmoothScroll';
import { resolveRouteMeta } from '@/lib/animations/transitionConfig';

/**
 * KUNDAROMA PAGE TRANSITION: "One Drop"
 *
 *  cover  : a single drop falls to the click point (or upper centre for menu
 *           nav), splashes, and a circle of sea spreads from that exact point
 *  hold   : logo + page name while the next route's chunk + images load
 *  reveal : the sea drains back into the point, revealing the new page
 *
 * Performance rules baked in:
 *  - transform + opacity only (no clip-path, no SVG path morph, no layout props)
 *  - no SplitText, no React state updates while animating
 *  - overlay stays mounted (visibility toggle) so no layer rebuild per click
 *  - big circle raster is capped (BASE_MAX) and scaled up instead of drawn huge
 *  - LOW tier / reduced motion: plain 0.16s fade with the logo
 */

/* ---------------- tuning ---------------- */
const DROP = {
  desktop: { fall: 0.24, cover: 0.55, holdMin: 0.2, holdMax: 1.8, pull: 0.5 },
  mobile: { fall: 0.18, cover: 0.45, holdMin: 0.15, holdMax: 1.6, pull: 0.42 },
};
const BASE_MAX = 1400; // px, max raster size of the sea circle
const RING_BASE = 400; // px, ripple ring size
const FLIGHT_DURATION = 0.7; // product bottle flight (seconds)

type Req = NonNullable<ReturnType<typeof useUIStore.getState>['transitionRequest']>;

/* ---------------- helpers ---------------- */
const raf2 = () =>
  new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));

const wait = (s: number) => new Promise<void>((r) => window.setTimeout(r, s * 1000));

function preloadImages(urls: string[]): Promise<void> {
  if (!urls || urls.length === 0) return Promise.resolve();
  return Promise.all(
    urls.map(
      (src) =>
        new Promise<void>((resolve) => {
          const img = new Image();
          img.onload = () => {
            if (typeof img.decode === 'function') {
              img.decode().then(() => resolve(), () => resolve());
            } else {
              resolve();
            }
          };
          img.onerror = () => resolve();
          img.src = src;
        })
    )
  ).then(() => undefined);
}

export const PageTransition: React.FC = () => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const flatRef = useRef<HTMLDivElement>(null);
  const foamRef = useRef<HTMLDivElement>(null);
  const seaRef = useRef<HTMLDivElement>(null);
  const dropRef = useRef<HTMLDivElement>(null);
  const washRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLParagraphElement>(null);
  const subtitleRef = useRef<HTMLSpanElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const flightRef = useRef<HTMLDivElement>(null);
  const flightImgRef = useRef<HTMLImageElement>(null);

  const tlRef = useRef<ReturnType<typeof gsap.timeline> | null>(null);
  const busyRef = useRef(false);

  const navigate = useNavigate();
  const { stop, start, scrollToTop } = useSmoothScroll();

  const transitionRequest = useUIStore((s) => s.transitionRequest);
  const clearTransition = useUIStore((s) => s.clearTransition);
  const routeAnnouncement = useUIStore((s) => s.routeAnnouncement);
  const setRouteAnnouncement = useUIStore((s) => s.setRouteAnnouncement);
  const tierProfile = useUIStore((s) => s.tierProfile);
  const theme = useUIStore((s) => s.theme);

  /* run a timeline and resolve when it completes */
  const play = (build: (tl: ReturnType<typeof gsap.timeline>) => void) =>
    new Promise<void>((resolve) => {
      const tl = gsap.timeline({ onComplete: () => resolve() });
      tlRef.current = tl;
      build(tl);
    });

  /* swap the route while the screen is covered */
  const swapRoute = async (to: string, title: string) => {
    const main = document.querySelector('main');
    // only kill triggers that live inside the routed page (keeps navbar etc. alive)
    ScrollTrigger.getAll().forEach((st) => {
      const t = st.trigger as Element | null | undefined;
      if (t && main && main.contains(t)) st.kill(true);
    });
    navigate(to);
    scrollToTop();
    window.scrollTo(0, 0);
    await raf2(); // let React commit the new page
    ScrollTrigger.refresh();
    setRouteAnnouncement(`Navigated to ${title}`);
  };

  const run = async (req: Req) => {
    const overlay = overlayRef.current;
    const flat = flatRef.current;
    const foam = foamRef.current;
    const sea = seaRef.current;
    const drop = dropRef.current;
    const wash = washRef.current;
    const center = centerRef.current;
    const line = lineRef.current;
    const flight = flightRef.current;
    const flightImg = flightImgRef.current;
    if (!overlay || !flat || !foam || !sea || !drop || !wash || !center || !line || !flight) {
      navigate(req.to);
      return;
    }

    busyRef.current = true;

    const meta = resolveRouteMeta(req.to);
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const mobile = vw < 768;
    const tier = tierProfile.tier;
    const lite = tierProfile.reducedMotion || tier === 'low';
    const T = mobile ? DROP.mobile : DROP.desktop;
    const seaColor = theme === 'light' ? '#F6F1E7' : meta.waveColors[2];
    const foamColor = theme === 'light' ? '#A3C4C7' : meta.waveColors[0];

    const rings = gsap.utils.toArray<HTMLElement>('.t-ring', overlay);
    const dots = gsap.utils.toArray<HTMLElement>('.t-dot', overlay);
    const hideAll = [flat, foam, sea, drop, wash, flight, ...rings];

    if (titleRef.current) titleRef.current.textContent = meta.title;
    if (subtitleRef.current) subtitleRef.current.textContent = meta.subtitle;

    // Start loading the next page right away, in parallel with the cover animation
    const gate = Promise.race([
      Promise.all([meta.prefetchChunk().catch(() => undefined), preloadImages(meta.heroImages)]),
      wait(T.holdMax),
    ]);

    const finish = () => {
      gsap.set(hideAll, { visibility: 'hidden', willChange: 'auto' });
      gsap.set(overlay, { visibility: 'hidden', pointerEvents: 'none', opacity: 1 });
      gsap.set(center, { opacity: 0 });
      start();
      busyRef.current = false;
      // accessibility: move focus to the new page heading
      const h1 = document.querySelector<HTMLElement>('main h1');
      if (h1) {
        h1.setAttribute('tabindex', '-1');
        h1.focus({ preventScroll: true });
      }
    };

    stop();
    gsap.set(overlay, { visibility: 'visible', pointerEvents: 'auto' });

    try {
      /* ============ LOW TIER / REDUCED MOTION: simple fade ============ */
      if (lite) {
        gsap.set(flat, { visibility: 'visible', backgroundColor: seaColor });
        gsap.set(center, { opacity: 1, y: 0 });
        gsap.set(line, { scaleX: 1 });
        gsap.set(dots, { opacity: 1, scale: 1 });
        gsap.set(overlay, { opacity: 0 });
        await play((tl) => tl.to(overlay, { opacity: 1, duration: 0.16, ease: 'none' }));
        await Promise.all([gate, wait(0.1)]);
        await swapRoute(req.to, meta.title);
        window.dispatchEvent(new Event('page:reveal'));
        await play((tl) => tl.to(overlay, { opacity: 0, duration: 0.2, ease: 'none' }));
        return;
      }

      /* ============ PRODUCT: shared bottle flight (transform only) ============ */
      if (req.variant === 'product' && req.productRect && req.productImage && flightImg) {
        const r = req.productRect;
        flightImg.src = req.productImage;
        gsap.set(flight, {
          visibility: 'visible',
          left: r.left,
          top: r.top,
          width: r.width,
          height: r.height,
          x: 0,
          y: 0,
          scale: 1,
          opacity: 1,
          willChange: 'transform',
        });
        gsap.set(wash, { visibility: 'visible', opacity: 0, backgroundColor: seaColor });

        await play((tl) => tl.to(wash, { opacity: 0.96, duration: 0.28, ease: 'power2.out' }));
        await gate;
        await swapRoute(req.to, meta.title);

        const target = document.querySelector<HTMLElement>('[data-shared-bottle]');
        window.dispatchEvent(new Event('page:reveal'));
        if (target) {
          const dst = target.getBoundingClientRect();
          const s = dst.width / r.width;
          const dx = dst.left + dst.width / 2 - (r.left + r.width / 2);
          const dy = dst.top + dst.height / 2 - (r.top + r.height / 2);
          await play((tl) =>
            tl.to(flight, { x: dx, y: dy, scale: s, duration: FLIGHT_DURATION, ease: 'power4.inOut', force3D: true })
          );
        }
        await play((tl) => {
          tl.to(wash, { opacity: 0, duration: 0.4, ease: 'power2.out' }, 0).to(
            flight,
            { opacity: 0, duration: 0.15, ease: 'none' },
            0.3
          );
        });
        return;
      }

      /* ============ DEFAULT: ONE DROP ============ */
      const origin = req.origin ?? { x: vw / 2, y: vh * 0.42 };
      const maxDist = Math.hypot(Math.max(origin.x, vw - origin.x), Math.max(origin.y, vh - origin.y));
      const needed = maxDist * 2 * 1.03;
      const base = Math.min(needed, BASE_MAX);
      const finalScale = needed / base;

      const foamOn = tier === 'high';
      const ringsOn = tier === 'high' && !mobile;

      // drop falls from up to 45% of the screen above the impact point
      const fallPx = Math.min(origin.y + 40, vh * 0.45);
      const fall = T.fall * gsap.utils.clamp(0.55, 1, fallPx / (vh * 0.45));

      const circleBase = {
        left: origin.x,
        top: origin.y,
        width: base,
        height: base,
        xPercent: -50,
        yPercent: -50,
        scale: 1, // rasterised at full size first, scaled from a point afterwards
        opacity: 0.01,
        visibility: 'visible' as const,
        willChange: 'transform',
      };
      gsap.set(sea, { ...circleBase, backgroundColor: seaColor });
      if (foamOn) gsap.set(foam, { ...circleBase, backgroundColor: foamColor });

      gsap.set(drop, {
        left: origin.x,
        top: origin.y,
        xPercent: -50,
        yPercent: -50,
        y: -fallPx,
        scaleX: 0.8,
        scaleY: 1.45,
        opacity: 0,
        visibility: 'visible',
        willChange: 'transform',
      });
      if (ringsOn) {
        gsap.set(rings, {
          left: origin.x,
          top: origin.y,
          xPercent: -50,
          yPercent: -50,
          scale: 0.1,
          opacity: 0,
          visibility: 'visible',
        });
      }
      gsap.set(center, { opacity: 0, y: 12 });
      gsap.set(line, { scaleX: 0 });
      gsap.set(dots, { opacity: 0.3, scale: 0.6 });

      const seaDelay = foamOn ? 0.07 : 0;

      await play((tl) => {
        // 1) the drop falls (gravity ease)
        tl.to(drop, { opacity: 1, duration: 0.04, ease: 'none' }, 0)
          .to(drop, { y: 0, duration: fall, ease: 'power2.in', force3D: true }, 0)
          // 2) impact: drop squashes flat and vanishes, the sea starts at that point
          .to(drop, { scaleX: 1.8, scaleY: 0.25, opacity: 0, duration: 0.08, ease: 'power1.out' }, fall)
          .set(foamOn ? [sea, foam] : [sea], { scale: 0.01, opacity: 1 }, fall);

        if (foamOn) {
          tl.to(foam, { scale: finalScale, duration: T.cover, ease: 'power3.out', force3D: true }, fall);
        }
        tl.to(sea, { scale: finalScale, duration: T.cover, ease: 'power3.out', force3D: true }, fall + seaDelay);

        if (ringsOn) {
          tl.to(
            rings,
            {
              scale: (needed / RING_BASE) * 0.9,
              opacity: 0.55,
              duration: T.cover * 1.1,
              ease: 'power2.out',
              stagger: 0.08,
            },
            fall
          ).to(rings, { opacity: 0, duration: T.cover * 0.6, ease: 'none', stagger: 0.08 }, fall + T.cover * 0.5);
        }

        // 3) logo + page name settle in as the sea arrives
        const hold = fall + T.cover * 0.55;
        tl.to(center, { opacity: 1, y: 0, duration: 0.2, ease: 'power2.out' }, hold)
          .to(line, { scaleX: 1, duration: 0.25, ease: 'power2.out' }, hold + 0.05)
          .to(dots, { opacity: 1, scale: 1, duration: 0.15, ease: 'power2.out', stagger: 0.07 }, hold + 0.08);
      });

      // hold only as long as the next page needs (min short, max capped by `gate`)
      await Promise.all([gate, wait(T.holdMin)]);
      await swapRoute(req.to, meta.title);
      window.dispatchEvent(new Event('page:reveal'));

      // 4) reveal: the sea drains back into the point
      await play((tl) => {
        tl.to(center, { opacity: 0, y: -10, duration: 0.14, ease: 'power2.in' }, 0).to(
          sea,
          { scale: 0.01, duration: T.pull, ease: 'power3.inOut', force3D: true },
          0.04
        );
        if (foamOn) {
          tl.to(foam, { scale: 0.01, duration: T.pull, ease: 'power3.inOut', force3D: true }, 0.1);
        }
      });
    } finally {
      finish();
    }
  };

  /* ---------------- start a transition when one is requested ---------------- */
  useEffect(() => {
    if (!transitionRequest) return;
    const req = transitionRequest;
    clearTransition();
    if (busyRef.current) return; // ignore clicks while one is running: no stacking, no glitches
    void run(req);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [transitionRequest]);

  /* ---------------- browser back / forward: light fade, no cover ---------------- */
  useEffect(() => {
    const onPop = () => {
      if (busyRef.current) return;
      const title = resolveRouteMeta(window.location.pathname).title;
      scrollToTop();
      window.scrollTo(0, 0);
      requestAnimationFrame(() => ScrollTrigger.refresh());
      setRouteAnnouncement(`Navigated to ${title}`);
      const main = document.querySelector('main');
      if (main && !tierProfile.reducedMotion) {
        gsap.fromTo(
          main,
          { opacity: 0 },
          { opacity: 1, duration: 0.25, ease: 'power1.out', clearProps: 'opacity' }
        );
      }
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [scrollToTop, setRouteAnnouncement, tierProfile.reducedMotion]);

  /* ---------------- cleanup on unmount ---------------- */
  useEffect(
    () => () => {
      tlRef.current?.kill();
    },
    []
  );

  return (
    <>
      <div aria-live="polite" className="sr-only">
        {routeAnnouncement}
      </div>

      <div
        ref={overlayRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
        style={{ visibility: 'hidden' }}
      >
        {/* low tier / reduced motion backdrop */}
        <div ref={flatRef} className="absolute inset-0" style={{ visibility: 'hidden' }} />

        {/* product flight backdrop */}
        <div ref={washRef} className="absolute inset-0" style={{ visibility: 'hidden' }} />

        {/* foam rim (high tier) + sea circle */}
        <div ref={foamRef} className="absolute rounded-full" style={{ visibility: 'hidden' }} />
        <div ref={seaRef} className="absolute rounded-full" style={{ visibility: 'hidden' }} />

        {/* ripple rings (high tier, desktop) */}
        {[0, 1].map((i) => (
          <div
            key={i}
            className="t-ring absolute rounded-full border-2"
            style={{
              width: RING_BASE,
              height: RING_BASE,
              borderColor: 'rgba(246,241,231,0.55)',
              visibility: 'hidden',
            }}
          />
        ))}

        {/* the drop (outer = gsap movement, inner = static teardrop shape) */}
        <div ref={dropRef} className="absolute h-5 w-5" style={{ visibility: 'hidden' }}>
          <div
            className="h-full w-full"
            style={{
              borderRadius: '50% 0 50% 50%',
              transform: 'rotate(-45deg)',
              background: 'radial-gradient(circle at 35% 35%, #F6F1E7 0%, #A3C4C7 55%, #2B7F8F 100%)',
            }}
          />
        </div>

        {/* logo + page name */}
        <div
          ref={centerRef}
          className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center"
          style={{ opacity: 0 }}
        >
          <img
            src={BRAND_INFO.logoFull}
            alt=""
            width={321}
            height={92}
            className="logo-adaptive h-12 w-auto object-contain sm:h-16"
          />
          <div ref={lineRef} className="my-4 h-px w-44 origin-left bg-[#AD772E] dark:bg-[#D9A55B]" />
          <p ref={titleRef} className="font-editorial text-4xl italic text-[#050B14] dark:text-[#F6F1E7] sm:text-6xl" />
          <div className="mt-4 flex items-center gap-3 text-sm tracking-wide text-[#0E3A47] dark:text-[#E9DCC6]/80">
            <span ref={subtitleRef} />
            <span className="flex items-center gap-1.5">
              <span className="t-dot h-1.5 w-1.5 rounded-full bg-[#AD772E] dark:bg-[#D9A55B]" />
              <span className="t-dot h-1.5 w-1.5 rounded-full bg-[#AD772E] dark:bg-[#D9A55B]" />
              <span className="t-dot h-1.5 w-1.5 rounded-full bg-[#AD772E] dark:bg-[#D9A55B]" />
            </span>
          </div>
        </div>
      </div>

      {/* shared-element bottle (positioned once, then moved with transform only) */}
      <div
        ref={flightRef}
        className="pointer-events-none fixed z-[95]"
        style={{ visibility: 'hidden' }}
      >
        <img
          ref={flightImgRef}
          src="/assets/bottle-kadal.webp"
          alt=""
          draggable={false}
          className="h-full w-full select-none object-contain"
        />
      </div>
    </>
  );
};

export default PageTransition;