import React, { useRef } from 'react';
import { gsap, ScrollTrigger, SplitText, useGSAP } from '@/lib/animations/gsapConfig';
import { BRAND_INFO, STORY_COPY } from '@/data/brand';
import { useUIStore } from '@/store/useUIStore';

export const StorySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgOneRef = useRef<HTMLImageElement>(null);
  const bgTwoRef = useRef<HTMLImageElement>(null);
  const leadRef = useRef<HTMLParagraphElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  const tierProfile = useUIStore((s) => s.tierProfile);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const lead = leadRef.current;
      const body = bodyRef.current;
      const bgOne = bgOneRef.current;
      const bgTwo = bgTwoRef.current;
      if (!section || !lead || !body) return;

      if (tierProfile.reducedMotion) return;

      const leadSplit = new SplitText(lead, { type: 'words' });
      const bodySplit = new SplitText(body.querySelectorAll('p'), { type: 'words' });
      const allWords = [...leadSplit.words, ...bodySplit.words];

      gsap.set(allWords, { opacity: 0.16 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: tierProfile.enablePins ? '+=185%' : 'bottom bottom',
          pin: tierProfile.enablePins,
          anticipatePin: 1,
          scrub: tierProfile.scrubValue,
        },
      });

      tl.to(allWords, {
        opacity: 1,
        stagger: 0.035,
        duration: 1,
        ease: 'none',
      });

      if (bgOne && bgTwo) {
        tl.fromTo(
          bgOne,
          { scale: 1.05, opacity: 0.35 },
          { scale: 1.18, opacity: 0.12, duration: 1, ease: 'none', force3D: true },
          0
        ).fromTo(
          bgTwo,
          { scale: 1.16, opacity: 0 },
          { scale: 1.04, opacity: 0.42, duration: 1, ease: 'none', force3D: true },
          0.25
        );
      }

      return () => {
        leadSplit.revert();
        bodySplit.revert();
        ScrollTrigger.getAll().forEach((st) => {
          if (st.trigger === section) st.kill();
        });
      };
    },
    { scope: sectionRef, dependencies: [tierProfile] }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Who We Are"
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#050B14] px-5 py-20 sm:px-12"
    >
      {/* Cross-fading coastal backgrounds */}
      <img
        ref={bgOneRef}
        src="/assets/hero-ocean-mist.webp"
        srcSet="/assets/hero-ocean-mist-480.webp 480w, /assets/hero-ocean-mist-960.webp 960w, /assets/hero-ocean-mist.webp 1408w"
        sizes="100vw"
        alt="Serenity of ocean waves at dusk"
        width={1408}
        height={768}
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35 will-change-transform"
      />
      <img
        ref={bgTwoRef}
        src="/assets/story-rain-coast.webp"
        srcSet="/assets/story-rain-coast-480.webp 480w, /assets/story-rain-coast-960.webp 960w, /assets/story-rain-coast.webp 1408w"
        sizes="100vw"
        alt="Earthy warmth of rain soaked coastal landscapes"
        width={1408}
        height={768}
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0 will-change-transform"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050B14] via-[#050B14]/65 to-[#050B14]"
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        <p className="mb-6 text-xs uppercase tracking-[0.32em] text-[#D9A55B]">
          01 — {STORY_COPY.heading}
        </p>

        <p
          ref={leadRef}
          className="font-editorial text-3xl font-light leading-[1.18] text-[#F6F1E7] sm:text-5xl lg:text-6xl"
        >
          {STORY_COPY.lead}
        </p>

        <div ref={bodyRef} className="mt-10 grid gap-6 text-base leading-relaxed text-[#E9DCC6]/90 sm:grid-cols-2 sm:gap-10 sm:text-lg">
          {STORY_COPY.paragraphs.map((text, index) => (
            <p
              key={index}
              className={
                index === STORY_COPY.paragraphs.length - 1
                  ? 'font-editorial text-2xl italic text-[#D9A55B] sm:col-span-2 sm:text-3xl'
                  : ''
              }
            >
              {text}
            </p>
          ))}
        </div>

        <p className="mt-8 text-xs uppercase tracking-[0.26em] text-[#A3C4C7]">
          {BRAND_INFO.chemistryLine}
        </p>
      </div>
    </section>
  );
};
