import React, { useRef } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/animations/gsapConfig';
import { BRAND_INFO, KADAL_PRODUCT } from '@/data/brand';
import { useUIStore } from '@/store/useUIStore';
import { useCartStore } from '@/store/useCartStore';
import { useTransitionNavigate } from '@/hooks/useTransitionNavigate';
import { Magnetic } from '@/components/Magnetic';
import { Wordmark3D } from '@/components/Wordmark3D';

export const HeroScene: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgOceanRef = useRef<HTMLDivElement>(null);
  const mistLayerRef = useRef<HTMLImageElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);
  const wordmarkSceneRef = useRef<HTMLDivElement>(null);
  const leftWordRef = useRef<HTMLDivElement>(null);
  const rightWordRef = useRef<HTMLDivElement>(null);
  const bottleWrapRef = useRef<HTMLDivElement>(null);
  const bottleFloatRef = useRef<HTMLDivElement>(null);
  const metaOverlayRef = useRef<HTMLDivElement>(null);
  const portalGlowRef = useRef<HTMLDivElement>(null);

  const preloaderDone = useUIStore((s) => s.preloaderDone);
  const tierProfile = useUIStore((s) => s.tierProfile);
  const addItem = useCartStore((s) => s.addItem);
  const navigate = useTransitionNavigate();

  // Entrance + floating idle loop once preloader finishes
  useGSAP(
    () => {
      if (!preloaderDone) return;
      const bottleWrap = bottleWrapRef.current;
      const bottleFloat = bottleFloatRef.current;
      const leftWord = leftWordRef.current;
      const rightWord = rightWordRef.current;
      const meta = metaOverlayRef.current;

      if (!bottleWrap || !bottleFloat) return;

      if (tierProfile.reducedMotion) {
        gsap.set([bottleWrap, leftWord, rightWord, meta], { opacity: 1, scale: 1, x: 0, y: 0 });
        return;
      }

      const intro = gsap.timeline();
      intro
        .fromTo(
          bottleWrap,
          { scale: 0.74, rotation: -6, opacity: 0, y: 36 },
          {
            scale: 1,
            rotation: 0,
            opacity: 1,
            y: 0,
            duration: 1.15,
            ease: 'power4.out',
            force3D: true,
          }
        )
        .fromTo(
          [leftWord, rightWord],
          { y: 34, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.08, duration: 0.95, ease: 'power3.out' },
          '-=0.88'
        )
        .fromTo(
          meta,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
          '-=0.65'
        );

      const floatTween = gsap.to(bottleFloat, {
        y: -12,
        rotation: 1.2,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        force3D: true,
      });

      return () => {
        intro.kill();
        floatTween.kill();
      };
    },
    { scope: sectionRef, dependencies: [preloaderDone, tierProfile.reducedMotion] }
  );

  // Scroll-driven pinned zoom-through + 3D wordmark scrub (reversible)
  useGSAP(
    () => {
      const section = sectionRef.current;
      const bottleWrap = bottleWrapRef.current;
      const wordmarkScene = wordmarkSceneRef.current;
      const leftWord = leftWordRef.current;
      const rightWord = rightWordRef.current;
      const bgOcean = bgOceanRef.current;
      const mist = mistLayerRef.current;
      const particles = particlesRef.current;
      const meta = metaOverlayRef.current;
      const portalGlow = portalGlowRef.current;

      if (!section || !bottleWrap || tierProfile.reducedMotion || !tierProfile.enablePins) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: '(min-width: 768px)',
          isMobile: '(max-width: 767px)',
        },
        (context) => {
          const { isDesktop } = context.conditions as { isDesktop: boolean };
          const targetScale = isDesktop ? 3.45 : 2.6;

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: isDesktop ? '+=165%' : '+=125%',
              pin: true,
              anticipatePin: 1,
              scrub: tierProfile.scrubValue,
            },
          });

          tl.to(meta, { opacity: 0, y: 20, duration: 0.22, ease: 'power1.in' }, 0);

          if (wordmarkScene && tierProfile.tier !== 'low') {
            tl.to(
              wordmarkScene,
              { rotateX: 12, scale: 1.08, duration: 0.5, ease: 'power2.inOut', force3D: true },
              0.04
            );
          }

          tl.to(
            leftWord,
            { xPercent: -38, opacity: 0, duration: 0.55, ease: 'power2.in', force3D: true },
            0.05
          )
            .to(
              rightWord,
              { xPercent: 38, opacity: 0, duration: 0.55, ease: 'power2.in', force3D: true },
              0.05
            )
            .to(bgOcean, { opacity: 1, duration: 0.72, ease: 'none' }, 0.1)
            .to(
              mist,
              { scale: 1.2, yPercent: -8, opacity: 0.48, duration: 1, ease: 'none', force3D: true },
              0
            );

          if (particles) {
            tl.to(
              particles,
              { yPercent: -24, scale: 1.15, opacity: 0.75, duration: 1, ease: 'none', force3D: true },
              0
            );
          }

          tl.to(
            bottleWrap,
            {
              scale: targetScale,
              yPercent: 5,
              duration: 0.85,
              ease: 'power2.inOut',
              force3D: true,
            },
            0.05
          )
            .to(portalGlow, { opacity: 0.88, scale: 1.45, duration: 0.52, ease: 'power2.in' }, 0.42)
            .to(bottleWrap, { opacity: 0, duration: 0.25, ease: 'power1.in' }, 0.8);

          return () => {
            ScrollTrigger.getAll().forEach((st) => {
              if (st.trigger === section) st.kill();
            });
          };
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [tierProfile] }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Kundaroma Signature Scent — Kadal"
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#050B14] px-4 pt-16 sm:px-8"
    >
      <img
        ref={mistLayerRef}
        src="/assets/hero-ocean-mist.webp"
        srcSet="/assets/hero-ocean-mist-480.webp 480w, /assets/hero-ocean-mist-960.webp 960w, /assets/hero-ocean-mist.webp 1408w"
        sizes="100vw"
        alt="Midnight coastal ocean waves and sea mist"
        width={1408}
        height={768}
        loading="eager"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35 will-change-transform"
      />

      <div
        ref={bgOceanRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0E3A47] via-[#0A2C37] to-[#050B14] opacity-0"
      />

      <div
        ref={portalGlowRef}
        aria-hidden="true"
        className="pointer-events-none absolute h-[52vmin] w-[52vmin] rounded-full bg-[radial-gradient(circle,rgba(14,58,71,0.75)_0%,rgba(217,165,91,0.18)_45%,transparent_72%)] opacity-35"
      />

      {tierProfile.enableParticles && (
        <div
          ref={particlesRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45 will-change-transform"
        >
          <span className="absolute left-[14%] top-[24%] h-1.5 w-1.5 rounded-full bg-[#A3C4C7]/70" />
          <span className="absolute left-[82%] top-[28%] h-2 w-2 rounded-full bg-[#D9A55B]/60" />
          <span className="absolute left-[22%] top-[72%] h-2 w-2 rounded-full bg-[#E9DCC6]/40" />
          <span className="absolute left-[76%] top-[68%] h-1.5 w-1.5 rounded-full bg-[#A3C4C7]/60" />
          <span className="absolute left-[58%] top-[18%] h-1 w-1 rounded-full bg-[#F6F1E7]/50" />
        </div>
      )}

      {/* 3D-extruded KUNDAROMA wordmark behind the transparent bottle */}
      <h1 className="sr-only">{BRAND_INFO.name} — {KADAL_PRODUCT.subtitle}</h1>
      <Wordmark3D
        leftRef={leftWordRef}
        rightRef={rightWordRef}
        sceneRef={wordmarkSceneRef}
      />

      {/* Transparent Kadal bottle IN FRONT of the 3D wordmark */}
      <div
        ref={bottleWrapRef}
        className="pointer-events-none absolute z-20 flex items-center justify-center will-change-transform"
      >
        <div ref={bottleFloatRef} className="will-change-transform">
          <img
            src={KADAL_PRODUCT.image}
            srcSet={KADAL_PRODUCT.srcSet}
            sizes="(max-width: 640px) 60vw, 420px"
            alt="Kadal Eau De Perfum 50ml by Kundaroma"
            width={896}
            height={1200}
            loading="eager"
            decoding="async"
            className="h-[46svh] max-h-[540px] w-auto object-contain drop-shadow-[0_32px_65px_rgba(0,0,0,0.75)] sm:h-[60svh]"
          />
        </div>
      </div>

      {/* Bottom editorial bar with Founder signature + magnetic CTAs */}
      <div
        ref={metaOverlayRef}
        className="absolute bottom-5 left-0 right-0 z-30 mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 pb-[env(safe-area-inset-bottom)] sm:bottom-9 sm:flex-row sm:items-end sm:px-10"
      >
        <div className="flex flex-col items-center gap-2.5 sm:items-start">
          <button
            type="button"
            onClick={() => navigate('/about')}
            className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-[#E9DCC6]/20 bg-[#050B14]/70 py-1 pl-1.5 pr-4 backdrop-blur-md transition-colors hover:border-[#D9A55B]/60"
          >
            <img
              src={BRAND_INFO.founderSareeCutout}
              alt={BRAND_INFO.founder}
              width={40}
              height={40}
              className="h-8 w-8 rounded-full bg-[#0E3A47]/60 object-cover object-top"
            />
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#E9DCC6]">
              Created by <strong className="font-semibold text-[#D9A55B]">{BRAND_INFO.founder}</strong>
            </span>
          </button>

          <p className="max-w-sm text-center text-xs leading-relaxed text-[#E9DCC6]/80 sm:text-left sm:text-sm">
            {KADAL_PRODUCT.description}
          </p>
        </div>

        <div className="flex w-full flex-wrap items-center justify-center gap-3 sm:w-auto">
          <Magnetic>
            <button
              type="button"
              onClick={() => addItem(KADAL_PRODUCT, 1)}
              className="min-h-[46px] rounded-full bg-[#D9A55B] px-7 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#050B14] transition-transform hover:scale-[1.03]"
            >
              Buy Now · {KADAL_PRODUCT.currency} {KADAL_PRODUCT.price}
            </button>
          </Magnetic>
          <Magnetic>
            <button
              type="button"
              onClick={() => navigate('/buy-now/kadal')}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#E9DCC6]/30 bg-[#050B14]/65 px-6 py-3 text-xs uppercase tracking-[0.22em] text-[#F6F1E7] backdrop-blur-md transition-colors hover:border-[#D9A55B]"
            >
              Explore Kadal <ArrowDownRight className="h-3.5 w-3.5 text-[#D9A55B]" />
            </button>
          </Magnetic>
        </div>
      </div>
    </section>
  );
};
