import React, { useRef } from 'react';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { gsap, useGSAP } from '@/lib/animations/gsapConfig';
import { BRAND_INFO } from '@/data/brand';
import { SplitReveal } from '@/components/SplitReveal';
import { Magnetic } from '@/components/Magnetic';
import { useTransitionNavigate } from '@/hooks/useTransitionNavigate';
import { useUIStore } from '@/store/useUIStore';

const REEL_FRAMES = [
  { src: '/assets/moment-beach.webp', title: 'Beach Evenings', tag: 'Reel 01' },
  { src: '/assets/story-rain-coast.webp', title: 'Rain Soaked Coast', tag: 'Reel 02' },
  { src: '/assets/moment-date.webp', title: 'Amber Twilight', tag: 'Reel 03' },
];

export const FounderSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const portraitImgRef = useRef<HTMLImageElement>(null);
  const navigate = useTransitionNavigate();
  const { reducedMotion, tier } = useUIStore((s) => s.tierProfile);

  useGSAP(
    () => {
      const wrap = portraitWrapRef.current;
      const img = portraitImgRef.current;
      if (!wrap || !img || reducedMotion) return;

      gsap.fromTo(
        wrap,
        { clipPath: 'inset(18% 0% 0% 0%)', opacity: 0.4 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: wrap,
            start: 'top 82%',
            once: true,
          },
        }
      );

      if (tier !== 'low') {
        gsap.fromTo(
          img,
          { scale: 1.08, yPercent: 6 },
          {
            scale: 1,
            yPercent: -4,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: wrap,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.75,
            },
          }
        );
      }
    },
    { scope: sectionRef, dependencies: [reducedMotion, tier] }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Founder Sushmitha Saligrama"
      className="relative overflow-hidden bg-[#E9DCC6] pb-24 pt-16 text-[#050B14] sm:pb-32 sm:pt-20"
    >
      {/* Infinite marquee */}
      <div className="mb-14 overflow-hidden border-y border-[#050B14]/15 py-3.5">
        <div className="animate-marquee whitespace-nowrap">
          {Array.from({ length: 4 }).map((_, i) => (
            <span
              key={i}
              className="mx-6 font-editorial text-xl uppercase tracking-[0.26em] text-[#0E3A47] sm:text-3xl"
            >
              COASTAL • LUXURY • LONG LASTING • CRUELTY FREE •
            </span>
          ))}
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-12">
        {/* Giant overlapping background typography */}
        <p
          aria-hidden="true"
          className="pointer-events-none select-none text-center font-editorial text-[clamp(3.1rem,11vw,9.5rem)] font-light uppercase leading-[0.86] tracking-tight text-[#0E3A47]/[0.10] lg:text-left"
        >
          Sushmitha
          <br />
          Saligrama
        </p>

        <div className="relative z-10 -mt-6 grid items-end gap-10 sm:-mt-12 lg:grid-cols-12">
          {/* Large background-removed portrait of Sushmitha */}
          <div className="flex justify-center lg:col-span-6 lg:justify-start">
            <div
              ref={portraitWrapRef}
              className="relative w-full max-w-[460px] overflow-hidden will-change-transform"
            >
              <img
                ref={portraitImgRef}
                src={BRAND_INFO.founderSareeCutout}
                srcSet="/assets/founder-sushmitha-saree-cutout-480.webp 480w, /assets/founder-sushmitha-saree-cutout-960.webp 960w, /assets/founder-sushmitha-saree-cutout.webp 1355w"
                sizes="(max-width: 640px) 88vw, 460px"
                alt={`${BRAND_INFO.founder}, Founder of Kundaroma`}
                width={1355}
                height={1035}
                loading="lazy"
                decoding="async"
                className="h-auto w-full object-contain drop-shadow-[0_24px_45px_rgba(5,11,20,0.22)] will-change-transform"
              />
            </div>
          </div>

          <div className="pb-4 lg:col-span-6">
            <p className="text-xs uppercase tracking-[0.3em] text-[#0E3A47]">
              05 — Founder &amp; Creative Director
            </p>

            <SplitReveal as="h2" className="font-editorial fluid-h2 mt-3 text-[#050B14]">
              {BRAND_INFO.founder}
            </SplitReveal>

            <blockquote className="font-editorial mt-5 text-2xl italic leading-snug text-[#0E3A47] sm:text-3xl">
              &ldquo;We capture emotions in a bottle, transforming the soul of the coast into
              fragrances that linger beyond the senses.&rdquo;
            </blockquote>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Magnetic>
                <button
                  type="button"
                  onClick={() => navigate('/about')}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#050B14] px-7 py-3 text-xs uppercase tracking-[0.22em] text-[#F6F1E7] transition-colors hover:bg-[#0E3A47]"
                >
                  Meet Sushmitha <ArrowUpRight className="h-4 w-4 text-[#D9A55B]" />
                </button>
              </Magnetic>
              <Magnetic>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#050B14]/30 px-6 py-3 text-xs uppercase tracking-[0.22em] text-[#050B14] hover:border-[#050B14]"
                >
                  <Instagram className="h-4 w-4 text-[#0E3A47]" /> Follow Us
                </a>
              </Magnetic>
            </div>

            {/* Reels-style vertical editorial motion strip */}
            <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-4">
              {REEL_FRAMES.map((frame) => (
                <div
                  key={frame.tag}
                  onClick={() => navigate('/blog')}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') navigate('/blog');
                  }}
                  data-cursor="View"
                  className="group relative aspect-[9/14] cursor-pointer overflow-hidden rounded-2xl bg-[#050B14]"
                >
                  <img
                    src={frame.src}
                    alt={frame.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover opacity-85 transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#050B14]/85 via-transparent to-transparent p-3 text-[#F6F1E7]">
                    <span className="text-[10px] uppercase tracking-[0.22em] text-[#D9A55B]">
                      {frame.tag}
                    </span>
                    <span className="font-editorial text-xs sm:text-base">{frame.title}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
