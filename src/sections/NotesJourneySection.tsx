import React, { useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/animations/gsapConfig';
import { KADAL_PRODUCT, NOTE_PHASES } from '@/data/brand';
import { useUIStore } from '@/store/useUIStore';

export const NotesJourneySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bottleRef = useRef<HTMLImageElement>(null);
  const phaseRefs = useRef<(HTMLDivElement | null)[]>([]);
  const bgRefs = useRef<(HTMLDivElement | null)[]>([]);
  const ingRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activePhase, setActivePhase] = useState(0);

  const tierProfile = useUIStore((s) => s.tierProfile);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const bottle = bottleRef.current;
      if (!section || !bottle) return;

      if (tierProfile.reducedMotion || !tierProfile.enablePins) return;

      phaseRefs.current.forEach((el, idx) => {
        if (!el) return;
        gsap.set(el, { opacity: idx === 0 ? 1 : 0, y: idx === 0 ? 0 : 36 });
      });
      bgRefs.current.forEach((el, idx) => {
        if (!el) return;
        gsap.set(el, { opacity: idx === 0 ? 1 : 0 });
      });
      ingRefs.current.forEach((el, idx) => {
        if (!el) return;
        gsap.set(el, {
          opacity: idx === 0 ? 0.96 : 0,
          scale: idx === 0 ? 1 : 0.78,
          y: idx === 0 ? 0 : 80,
          rotation: idx === 0 ? 0 : 12,
        });
      });

      const mm = gsap.matchMedia();
      mm.add(
        {
          isDesktop: '(min-width: 768px)',
          isMobile: '(max-width: 767px)',
        },
        (context) => {
          const { isDesktop } = context.conditions as { isDesktop: boolean };

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: isDesktop ? '+=210%' : '+=155%',
              pin: true,
              anticipatePin: 1,
              scrub: tierProfile.scrubValue,
              onUpdate: (self) => {
                const p = self.progress;
                if (p < 0.34) setActivePhase(0);
                else if (p < 0.68) setActivePhase(1);
                else setActivePhase(2);
              },
            },
          });

          tl.to(bottle, { rotation: -7, scale: 1.06, duration: 1, force3D: true }, 0)
            .to(phaseRefs.current[0], { opacity: 0, y: -32, duration: 0.45 }, 0.65)
            .to(ingRefs.current[0], { opacity: 0, y: -80, scale: 1.12, rotation: -10, duration: 0.5 }, 0.65)
            .to(bgRefs.current[0], { opacity: 0, duration: 0.5 }, 0.7)
            .to(bgRefs.current[1], { opacity: 1, duration: 0.5 }, 0.7)
            .to(phaseRefs.current[1], { opacity: 1, y: 0, duration: 0.5 }, 0.95)
            .to(ingRefs.current[1], { opacity: 0.96, y: 0, scale: 1, rotation: -4, duration: 0.6 }, 0.9)
            .to(bottle, { rotation: 6, scale: 1.1, duration: 1, force3D: true }, 1.45)
            .to(phaseRefs.current[1], { opacity: 0, y: -32, duration: 0.45 }, 1.75)
            .to(ingRefs.current[1], { opacity: 0, y: -80, scale: 1.12, rotation: 10, duration: 0.5 }, 1.75)
            .to(bgRefs.current[1], { opacity: 0, duration: 0.5 }, 1.8)
            .to(bgRefs.current[2], { opacity: 1, duration: 0.5 }, 1.8)
            .to(phaseRefs.current[2], { opacity: 1, y: 0, duration: 0.55 }, 2.05)
            .to(ingRefs.current[2], { opacity: 0.96, y: 0, scale: 1, rotation: 3, duration: 0.6 }, 2.0)
            .to(bottle, { rotation: 0, scale: 1, duration: 0.6, force3D: true }, 2.3);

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
      aria-label="Fragrance Notes Journey"
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#050B14] px-5 py-16 sm:px-12"
    >
      {NOTE_PHASES.map((phase, idx) => (
        <div
          key={phase.id}
          ref={(el) => {
            bgRefs.current[idx] = el;
          }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: phase.gradient }}
        />
      ))}

      {/* Vertical scroll progress indicator */}
      <div
        aria-label="Fragrance progression"
        className="absolute right-6 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-4 sm:flex lg:right-12"
      >
        {NOTE_PHASES.map((phase, idx) => (
          <div key={phase.id} className="flex items-center gap-3">
            <span
              className={`text-[10px] uppercase tracking-[0.22em] transition-opacity duration-300 ${
                activePhase === idx ? 'text-[#F6F1E7] opacity-100' : 'text-[#A3C4C7] opacity-40'
              }`}
            >
              {phase.phaseTitle.split(' ')[0]}
            </span>
            <span
              className={`h-2.5 w-2.5 rounded-full border transition-all duration-300 ${
                activePhase === idx
                  ? 'scale-125 border-[#D9A55B] bg-[#D9A55B]'
                  : 'border-white/40 bg-transparent'
              }`}
            />
          </div>
        ))}
      </div>

      <div className="relative z-20 mx-auto grid w-full max-w-7xl items-center gap-8 lg:grid-cols-12">
        <div className="relative min-h-[240px] lg:col-span-5">
          <p className="mb-2 text-xs uppercase tracking-[0.32em] text-[#D9A55B]">
            02 — Fragrance Architecture
          </p>
          <div className="relative min-h-[230px] sm:min-h-[270px]">
            {NOTE_PHASES.map((phase, idx) => (
              <div
                key={phase.id}
                ref={(el) => {
                  phaseRefs.current[idx] = el;
                }}
                className={
                  tierProfile.reducedMotion || !tierProfile.enablePins
                    ? 'mb-8'
                    : 'absolute inset-0 flex flex-col justify-center'
                }
              >
                <span className="text-xs uppercase tracking-[0.24em] text-[#A3C4C7]">
                  {phase.label} · {phase.subtitle}
                </span>
                <h2 className="font-editorial fluid-h2 mt-2 text-[#F6F1E7]">
                  {phase.phaseTitle}
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {phase.notes.map((note) => (
                    <span
                      key={note}
                      className="rounded-full border border-[#E9DCC6]/25 bg-white/[0.04] px-4 py-1.5 text-xs uppercase tracking-[0.18em] text-[#F6F1E7]"
                    >
                      {note}
                    </span>
                  ))}
                </div>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-[#E9DCC6]/80 sm:text-base">
                  {phase.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex h-[340px] items-center justify-center sm:h-[500px] lg:col-span-7">
          {NOTE_PHASES.map((phase, idx) => (
            <div
              key={phase.id}
              ref={(el) => {
                ingRefs.current[idx] = el;
              }}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center will-change-transform"
            >
              <img
                src={phase.image}
                srcSet={phase.srcSet}
                sizes="(max-width: 640px) 80vw, 480px"
                alt={`${phase.phaseTitle} ingredients: ${phase.notes.join(', ')}`}
                width={1024}
                height={1024}
                loading="lazy"
                decoding="async"
                className="h-[88%] w-[88%] max-w-[460px] object-contain opacity-90 drop-shadow-[0_24px_48px_rgba(0,0,0,0.65)]"
              />
            </div>
          ))}

          <img
            ref={bottleRef}
            src={KADAL_PRODUCT.image}
            srcSet={KADAL_PRODUCT.srcSet}
            sizes="(max-width: 640px) 55vw, 320px"
            alt="Kadal Eau De Perfum bottle surrounded by coastal fragrance notes"
            width={896}
            height={1200}
            loading="lazy"
            decoding="async"
            className="relative z-10 h-[270px] w-auto object-contain drop-shadow-[0_28px_60px_rgba(0,0,0,0.85)] will-change-transform sm:h-[410px]"
          />
        </div>
      </div>
    </section>
  );
};
