import React, { useRef } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/animations/gsapConfig';
import { BRAND_INFO, KADAL_PRODUCT } from '@/data/brand';
import { useUIStore } from '@/store/useUIStore';
import { useCartStore } from '@/store/useCartStore';
import { useTransitionNavigate } from '@/hooks/useTransitionNavigate';
import { Magnetic } from '@/components/Magnetic';
import { Wordmark3D } from '@/components/Wordmark3D';
import { FounderBadge } from '@/components/FounderBadge';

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
  const bottleImgRef = useRef<HTMLImageElement>(null);
  const metaOverlayRef = useRef<HTMLDivElement>(null);
  const portalGlowRef = useRef<HTMLDivElement>(null);

  const preloaderDone = useUIStore((s) => s.preloaderDone);
  const tierProfile = useUIStore((s) => s.tierProfile);
  const theme = useUIStore((s) => s.theme);
  const addItem = useCartStore((s) => s.addItem);
  const navigate = useTransitionNavigate();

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
          { scale: 0.76, rotation: -6, opacity: 0, y: 32 },
          {
            scale: 1,
            rotation: 0,
            opacity: 1,
            y: 0,
            duration: 1.05,
            ease: 'power4.out',
            force3D: true,
          }
        )
        .fromTo(
          [leftWord, rightWord],
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.08, duration: 0.9, ease: 'power3.out' },
          '-=0.82'
        )
        .fromTo(
          meta,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, ease: 'power3.out' },
          '-=0.6'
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
          const targetScale = isDesktop ? 3.2 : 2.35;

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: isDesktop ? '+=120%' : '+=90%',
              pin: true,
              anticipatePin: 1,
              scrub: tierProfile.scrubValue,
            },
          });

          tl.to(meta, { opacity: 0, y: 18, duration: 0.2, ease: 'power1.in' }, 0);

          if (wordmarkScene && tierProfile.tier !== 'low') {
            tl.to(
              wordmarkScene,
              { rotateX: 11, scale: 1.08, duration: 0.5, ease: 'power2.inOut', force3D: true },
              0.04
            );
          }

          tl.to(
            leftWord,
            { xPercent: -36, opacity: 0, duration: 0.5, ease: 'power2.in', force3D: true },
            0.05
          )
            .to(
              rightWord,
              { xPercent: 36, opacity: 0, duration: 0.5, ease: 'power2.in', force3D: true },
              0.05
            )
            .to(bgOcean, { opacity: 1, duration: 0.7, ease: 'none' }, 0.1)
            .to(
              mist,
              { scale: 1.18, yPercent: -6, opacity: 0.5, duration: 1, ease: 'none', force3D: true },
              0
            );

          if (particles) {
            tl.to(
              particles,
              { yPercent: -22, scale: 1.14, opacity: 0.72, duration: 1, ease: 'none', force3D: true },
              0
            );
          }

          tl.to(
            bottleWrap,
            {
              scale: targetScale,
              yPercent: 4,
              duration: 0.85,
              ease: 'power2.inOut',
              force3D: true,
            },
            0.05
          )
            .to(portalGlow, { opacity: 0.85, scale: 1.4, duration: 0.5, ease: 'power2.in' }, 0.4)
            .to(bottleWrap, { opacity: 0, duration: 0.22, ease: 'power1.in' }, 0.82);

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

  const heroSrc = theme === 'light' ? '/assets/hero-ocean-day.webp' : '/assets/hero-ocean-mist.webp';
  const heroSrcSet =
    theme === 'light'
      ? '/assets/hero-ocean-day-480.webp 480w, /assets/hero-ocean-day-960.webp 960w, /assets/hero-ocean-day.webp 1408w'
      : '/assets/hero-ocean-mist-480.webp 480w, /assets/hero-ocean-mist-960.webp 960w, /assets/hero-ocean-mist.webp 1408w';

  return (
    <section
      ref={sectionRef}
      aria-label="Kundaroma Signature Scent — Kadal"
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#F6F1E7] px-4 pt-16 dark:bg-[#050B14] sm:px-8"
    >
      <img
        ref={mistLayerRef}
        src={heroSrc}
        srcSet={heroSrcSet}
        sizes="100vw"
        alt="Coastal ocean waves and sea mist"
        width={1408}
        height={768}
        loading="eager"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50 will-change-transform dark:opacity-35"
      />

      {/* Light-mode sunlit sand veil at bottom for button readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F6F1E7]/50 via-transparent to-[#F6F1E7]/80 dark:hidden"
      />

      <div
        ref={bgOceanRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#DCE8EA] via-[#E9DCC6] to-[#F6F1E7] opacity-0 dark:from-[#0E3A47] dark:via-[#0A2C37] dark:to-[#050B14]"
      />

      <div
        ref={portalGlowRef}
        aria-hidden="true"
        className="pointer-events-none absolute h-[52vmin] w-[52vmin] rounded-full opacity-35"
        style={{
          background:
            theme === 'light'
              ? 'radial-gradient(circle, rgba(163,196,199,0.55) 0%, rgba(217,165,91,0.2) 45%, transparent 72%)'
              : 'radial-gradient(circle, rgba(14,58,71,0.75) 0%, rgba(217,165,91,0.18) 45%, transparent 72%)',
        }}
      />

      {tierProfile.enableParticles && (
        <div
          ref={particlesRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45 will-change-transform"
        >
          <span className="absolute left-[14%] top-[24%] h-1.5 w-1.5 rounded-full bg-[#0E3A47]/40 dark:bg-[#A3C4C7]/70" />
          <span className="absolute left-[82%] top-[28%] h-2 w-2 rounded-full bg-[#AD772E]/50 dark:bg-[#D9A55B]/60" />
          <span className="absolute left-[22%] top-[72%] h-2 w-2 rounded-full bg-[#0E3A47]/30 dark:bg-[#E9DCC6]/40" />
          <span className="absolute left-[76%] top-[68%] h-1.5 w-1.5 rounded-full bg-[#0E3A47]/40 dark:bg-[#A3C4C7]/60" />
          <span className="absolute left-[58%] top-[18%] h-1 w-1 rounded-full bg-[#AD772E]/40 dark:bg-[#F6F1E7]/50" />
        </div>
      )}

      <h1 className="sr-only">
        {BRAND_INFO.name} — {KADAL_PRODUCT.subtitle}
      </h1>
      <Wordmark3D leftRef={leftWordRef} rightRef={rightWordRef} sceneRef={wordmarkSceneRef} />

      <div
        ref={bottleWrapRef}
        className="pointer-events-none absolute z-20 flex items-center justify-center will-change-transform"
      >
        <div ref={bottleFloatRef} className="will-change-transform">
          <img
            ref={bottleImgRef}
            src={KADAL_PRODUCT.image}
            srcSet={KADAL_PRODUCT.srcSet}
            sizes="(max-width: 640px) 60vw, 420px"
            alt="Kadal Eau De Perfum 50ml by Kundaroma"
            width={896}
            height={1200}
            loading="eager"
            decoding="async"
            className="h-[46svh] max-h-[540px] w-auto object-contain drop-shadow-[0_24px_45px_rgba(5,11,20,0.28)] dark:drop-shadow-[0_32px_65px_rgba(0,0,0,0.75)] sm:h-[60svh]"
          />
        </div>
      </div>

      <div
        ref={metaOverlayRef}
        className="absolute bottom-5 left-0 right-0 z-30 mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 pb-[env(safe-area-inset-bottom)] sm:bottom-9 sm:flex-row sm:items-end sm:px-10"
      >
        <div className="flex flex-col items-center gap-2.5 sm:items-start">
          <FounderBadge onClick={(e) => navigate('/about', { event: e })} />
          <p className="max-w-sm text-center text-xs leading-relaxed text-[#050B14]/80 dark:text-[#E9DCC6]/80 sm:text-left sm:text-sm">
            {KADAL_PRODUCT.description}
          </p>
        </div>

        <div className="flex w-full flex-wrap items-center justify-center gap-3 sm:w-auto">
          <Magnetic>
            <button
              type="button"
              onClick={() => addItem(KADAL_PRODUCT, 1)}
              className="min-h-[46px] rounded-full bg-[#050B14] px-7 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#F6F1E7] transition-transform hover:scale-[1.03] dark:bg-[#D9A55B] dark:text-[#050B14]"
            >
              Buy Now · {KADAL_PRODUCT.currency} {KADAL_PRODUCT.price}
            </button>
          </Magnetic>
          <Magnetic>
            <button
              type="button"
              onClick={(e) =>
                navigate('/buy-now/kadal', {
                  event: e,
                  productEl: bottleImgRef.current,
                  productImage: KADAL_PRODUCT.image,
                })
              }
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#050B14]/25 bg-[#F6F1E7]/75 px-6 py-3 text-xs uppercase tracking-[0.22em] text-[#050B14] backdrop-blur-md transition-colors hover:border-[#AD772E] dark:border-[#E9DCC6]/30 dark:bg-[#050B14]/65 dark:text-[#F6F1E7] dark:hover:border-[#D9A55B]"
            >
              Explore Kadal <ArrowDownRight className="h-3.5 w-3.5 text-[#AD772E] dark:text-[#D9A55B]" />
            </button>
          </Magnetic>
        </div>
      </div>
    </section>
  );
};
