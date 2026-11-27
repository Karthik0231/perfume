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
  const theme = useUIStore((s) => s.theme);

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
          end: tierProfile.enablePins ? '+=105%' : 'bottom bottom',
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

  const imgOne = theme === 'light' ? '/assets/hero-ocean-day.webp' : '/assets/hero-ocean-mist.webp';
  const imgOneSet =
    theme === 'light'
      ? '/assets/hero-ocean-day-480.webp 480w, /assets/hero-ocean-day-960.webp 960w, /assets/hero-ocean-day.webp 1408w'
      : '/assets/hero-ocean-mist-480.webp 480w, /assets/hero-ocean-mist-960.webp 960w, /assets/hero-ocean-mist.webp 1408w';

  const imgTwo = theme === 'light' ? '/assets/story-rain-day.webp' : '/assets/story-rain-coast.webp';
  const imgTwoSet =
    theme === 'light'
      ? '/assets/story-rain-day-480.webp 480w, /assets/story-rain-day-960.webp 960w, /assets/story-rain-day.webp 1408w'
      : '/assets/story-rain-coast-480.webp 480w, /assets/story-rain-coast-960.webp 960w, /assets/story-rain-coast.webp 1408w';

  return (
    <section
      ref={sectionRef}
      aria-label="Who We Are"
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#F6F1E7] px-5 py-20 dark:bg-[#050B14] sm:px-12"
    >
      <img
        ref={bgOneRef}
        src={imgOne}
        srcSet={imgOneSet}
        sizes="100vw"
        alt="Serenity of ocean waves"
        width={1408}
        height={768}
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35 will-change-transform"
      />
      <img
        ref={bgTwoRef}
        src={imgTwo}
        srcSet={imgTwoSet}
        sizes="100vw"
        alt="Coastal landscapes"
        width={1408}
        height={768}
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0 will-change-transform"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F6F1E7] via-[#F6F1E7]/70 to-[#F6F1E7] dark:from-[#050B14] dark:via-[#050B14]/65 dark:to-[#050B14]"
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        <p className="mb-6 text-xs uppercase tracking-[0.32em] text-[#AD772E] dark:text-[#D9A55B]">
          01 — {STORY_COPY.heading}
        </p>

        <p
          ref={leadRef}
          className="font-editorial text-3xl font-light leading-[1.18] text-[#050B14] dark:text-[#F6F1E7] sm:text-5xl lg:text-6xl"
        >
          {STORY_COPY.lead}
        </p>

        <div
          ref={bodyRef}
          className="mt-10 grid gap-6 text-base leading-relaxed text-[#050B14]/85 dark:text-[#E9DCC6]/90 sm:grid-cols-2 sm:gap-10 sm:text-lg"
        >
          {STORY_COPY.paragraphs.map((text, index) => (
            <p
              key={index}
              className={
                index === STORY_COPY.paragraphs.length - 1
                  ? 'font-editorial text-2xl italic text-[#AD772E] dark:text-[#D9A55B] sm:col-span-2 sm:text-3xl'
                  : ''
              }
            >
              {text}
            </p>
          ))}
        </div>

        <p className="mt-8 text-xs uppercase tracking-[0.26em] text-[#0E3A47] dark:text-[#A3C4C7]">
          {BRAND_INFO.chemistryLine}
        </p>
      </div>
    </section>
  );
};
