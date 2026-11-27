import React, { useRef } from 'react';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { gsap, useGSAP } from '@/lib/animations/gsapConfig';
import { BRAND_INFO } from '@/data/brand';
import { SplitReveal } from '@/components/SplitReveal';
import { Magnetic } from '@/components/Magnetic';
import { useTransitionNavigate } from '@/hooks/useTransitionNavigate';
import { useUIStore } from '@/store/useUIStore';

/**
 * Editorial Founder showcase using Sushmitha Saligrama's full portraits.
 * Inverts cleanly to Warm Sand in Dark Mode and Ocean Teal in Light Mode.
 */
export const FounderSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const mainFrameRef = useRef<HTMLDivElement>(null);
  const sideTopRef = useRef<HTMLDivElement>(null);
  const sideBotRef = useRef<HTMLDivElement>(null);
  const navigate = useTransitionNavigate();
  const { reducedMotion, tier } = useUIStore((s) => s.tierProfile);

  useGSAP(
    () => {
      const mainFrame = mainFrameRef.current;
      if (!mainFrame || reducedMotion) return;

      gsap.fromTo(
        mainFrame,
        { clipPath: 'inset(14% 0% 0% 0%)', opacity: 0.4 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          duration: 0.95,
          ease: 'power3.out',
          scrollTrigger: { trigger: mainFrame, start: 'top 84%', once: true },
        }
      );

      if (tier !== 'low') {
        if (sideTopRef.current) {
          gsap.fromTo(
            sideTopRef.current,
            { y: 20 },
            {
              y: -16,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: mainFrame,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.75,
              },
            }
          );
        }
        if (sideBotRef.current) {
          gsap.fromTo(
            sideBotRef.current,
            { y: -14 },
            {
              y: 18,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: mainFrame,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.85,
              },
            }
          );
        }
      }
    },
    { scope: sectionRef, dependencies: [reducedMotion, tier] }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Founder Sushmitha Saligrama"
      className="relative overflow-hidden bg-[#0E3A47] py-20 text-[#F6F1E7] dark:bg-[#E9DCC6] dark:text-[#050B14] sm:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-5 sm:px-12">
        <p
          aria-hidden="true"
          className="pointer-events-none select-none font-editorial text-[clamp(2.8rem,10.5vw,9rem)] font-light uppercase leading-[0.86] tracking-tight text-[#F6F1E7]/[0.09] dark:text-[#0E3A47]/[0.10]"
        >
          Sushmitha
          <br />
          Saligrama
        </p>

        <div className="relative z-10 -mt-5 grid items-center gap-12 sm:-mt-10 lg:grid-cols-12">
          <div className="relative lg:col-span-6">
            <div
              ref={mainFrameRef}
              className="relative z-10 overflow-hidden rounded-[2rem] border border-white/15 shadow-[0_28px_60px_rgba(5,11,20,0.28)] dark:border-[#050B14]/10 dark:shadow-[0_28px_60px_rgba(5,11,20,0.22)] will-change-transform"
            >
              <img
                src={BRAND_INFO.founderStudio}
                srcSet={BRAND_INFO.founderStudioSrcSet}
                sizes="(max-width: 640px) 92vw, 520px"
                alt={`${BRAND_INFO.founder} — Studio Portrait`}
                width={1278}
                height={954}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover object-top"
              />
              <div className="flex items-center justify-between bg-[#050B14] px-5 py-3 text-xs text-[#E9DCC6]">
                <span className="uppercase tracking-[0.22em] text-[#D9A55B]">Founder</span>
                <span className="font-editorial italic text-sm">{BRAND_INFO.founder}</span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4">
              <div
                ref={sideTopRef}
                className="overflow-hidden rounded-2xl border border-white/15 shadow-lg dark:border-[#050B14]/10 will-change-transform"
              >
                <img
                  src={BRAND_INFO.founderSareeEditorial}
                  srcSet={BRAND_INFO.founderSareeEditorialSrcSet}
                  sizes="(max-width: 640px) 45vw, 250px"
                  alt={`${BRAND_INFO.founder} — Heritage Portrait`}
                  width={1270}
                  height={970}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover object-top"
                />
              </div>
              <div
                ref={sideBotRef}
                className="overflow-hidden rounded-2xl border border-white/15 shadow-lg dark:border-[#050B14]/10 will-change-transform"
              >
                <img
                  src={BRAND_INFO.founderCasualEditorial}
                  srcSet={BRAND_INFO.founderCasualEditorialSrcSet}
                  sizes="(max-width: 640px) 45vw, 250px"
                  alt={`${BRAND_INFO.founder} — Studio Candid`}
                  width={1287}
                  height={969}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs uppercase tracking-[0.3em] text-[#D9A55B] dark:text-[#0E3A47]">
              04 — Founder &amp; Creative Director
            </p>

            <SplitReveal as="h2" className="font-editorial fluid-h2 mt-3">
              {BRAND_INFO.founder}
            </SplitReveal>

            <blockquote className="font-editorial mt-5 text-2xl italic leading-snug text-[#E9DCC6] dark:text-[#0E3A47] sm:text-4xl">
              &ldquo;We capture emotions in a bottle, transforming the soul of the coast into
              fragrances that linger beyond the senses.&rdquo;
            </blockquote>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#E9DCC6]/85 dark:text-[#050B14]/80">
              We are storytellers and fragrance is our art. Where creativity meets chemistry, every
              Kundaroma perfume connects coastal memories with signature presence.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Magnetic>
                <button
                  type="button"
                  onClick={(e) => navigate('/about', { event: e })}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#F6F1E7] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#050B14] transition-colors hover:bg-[#D9A55B] dark:bg-[#050B14] dark:text-[#F6F1E7] dark:hover:bg-[#0E3A47]"
                >
                  Meet Sushmitha <ArrowUpRight className="h-4 w-4 text-[#0E3A47] dark:text-[#D9A55B]" />
                </button>
              </Magnetic>
              <Magnetic>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#F6F1E7]/35 px-7 py-3.5 text-xs uppercase tracking-[0.22em] text-[#F6F1E7] hover:border-[#D9A55B] dark:border-[#050B14]/30 dark:text-[#050B14] dark:hover:border-[#050B14]"
                >
                  <Instagram className="h-4 w-4 text-[#D9A55B] dark:text-[#0E3A47]" /> Follow Us
                </a>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
