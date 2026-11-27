import React, { useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/animations/gsapConfig';
import { KADAL_PRODUCT, NOTE_PHASES } from '@/data/brand';
import { useUIStore } from '@/store/useUIStore';

const ORBIT_R = 142;
const ORBIT_CIRC = 2 * Math.PI * ORBIT_R;

/**
 * Centered 3-circle connected orbital Fragrance Notes Journey:
 * - Left: active phase header & title
 * - Center: 3 circular ingredient nodes connected by a continuous progressive gold ring -> converge forward into Kadal bottle
 * - Right: active note pills & scent story
 */
export const NotesJourneySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const progressArcRef = useRef<SVGCircleElement>(null);
  const trackerArmRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const centerImgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const finalBottleRef = useRef<HTMLDivElement>(null);
  const leftCopyRefs = useRef<(HTMLDivElement | null)[]>([]);
  const leftFinalRef = useRef<HTMLDivElement>(null);
  const rightCopyRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rightFinalRef = useRef<HTMLDivElement>(null);
  const bgRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [activeStep, setActiveStep] = useState(0); // 0=Top, 1=Middle, 2=Base, 3=Kadal
  const tierProfile = useUIStore((s) => s.tierProfile);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const arc = progressArcRef.current;
      if (!section || !arc) return;

      const setInitialStates = () => {
        centerImgRefs.current.forEach((el, i) => {
          if (el) gsap.set(el, { opacity: i === 0 ? 1 : 0, scale: i === 0 ? 1 : 0.78 });
        });
        leftCopyRefs.current.forEach((el, i) => {
          if (el) gsap.set(el, { opacity: i === 0 ? 1 : 0, y: i === 0 ? 0 : 18 });
        });
        rightCopyRefs.current.forEach((el, i) => {
          if (el) gsap.set(el, { opacity: i === 0 ? 1 : 0, y: i === 0 ? 0 : 18 });
        });
        bgRefs.current.forEach((el, i) => {
          if (el) gsap.set(el, { opacity: i === 0 ? 1 : 0 });
        });
        if (leftFinalRef.current) gsap.set(leftFinalRef.current, { opacity: 0, y: 18 });
        if (rightFinalRef.current) gsap.set(rightFinalRef.current, { opacity: 0, y: 18 });
        if (finalBottleRef.current) gsap.set(finalBottleRef.current, { opacity: 0, scale: 0.65 });

        // Continuous line starts cleanly at Node 0 (12 o'clock) with initial 10% glow arc
        gsap.set(arc, {
          strokeDasharray: ORBIT_CIRC,
          strokeDashoffset: ORBIT_CIRC * 0.94,
        });
        if (trackerArmRef.current) {
          gsap.set(trackerArmRef.current, { rotation: 22 });
        }
      };

      setInitialStates();

      if (tierProfile.reducedMotion || !tierProfile.enablePins) return;

      const mm = gsap.matchMedia();
      mm.add(
        {
          isDesktop: '(min-width: 1024px)',
          isMobile: '(max-width: 1023px)',
        },
        (context) => {
          const { isDesktop } = context.conditions as { isDesktop: boolean };

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: isDesktop ? '+=185%' : '+=145%',
              pin: true,
              anticipatePin: 1,
              scrub: tierProfile.scrubValue,
              onUpdate: (self) => {
                const p = self.progress;
                if (p < 0.27) setActiveStep(0);
                else if (p < 0.54) setActiveStep(1);
                else if (p < 0.79) setActiveStep(2);
                else setActiveStep(3);
              },
            },
          });

          // 0 -> 1: Smooth continuous line sweep 12 o'clock -> 4 o'clock (120deg = 33.3% circle)
          tl.to(arc, { strokeDashoffset: ORBIT_CIRC * 0.667, duration: 0.65, ease: 'none' }, 0.15)
            .to(trackerArmRef.current, { rotation: 120, duration: 0.65, ease: 'none' }, 0.15)
            .to([leftCopyRefs.current[0], rightCopyRefs.current[0]], { opacity: 0, y: -16, duration: 0.25 }, 0.45)
            .to(centerImgRefs.current[0], { opacity: 0, scale: 0.78, duration: 0.25 }, 0.45)
            .to(bgRefs.current[0], { opacity: 0, duration: 0.35 }, 0.45)
            .to(bgRefs.current[1], { opacity: 1, duration: 0.35 }, 0.45)
            .to(centerImgRefs.current[1], { opacity: 1, scale: 1, duration: 0.35 }, 0.6)
            .to([leftCopyRefs.current[1], rightCopyRefs.current[1]], { opacity: 1, y: 0, duration: 0.35 }, 0.6)

            // 1 -> 2: Continuous line sweep 4 o'clock -> 8 o'clock (240deg = 66.7% circle)
            .to(arc, { strokeDashoffset: ORBIT_CIRC * 0.333, duration: 0.65, ease: 'none' }, 0.95)
            .to(trackerArmRef.current, { rotation: 240, duration: 0.65, ease: 'none' }, 0.95)
            .to([leftCopyRefs.current[1], rightCopyRefs.current[1]], { opacity: 0, y: -16, duration: 0.25 }, 1.25)
            .to(centerImgRefs.current[1], { opacity: 0, scale: 0.78, duration: 0.25 }, 1.25)
            .to(bgRefs.current[1], { opacity: 0, duration: 0.35 }, 1.25)
            .to(bgRefs.current[2], { opacity: 1, duration: 0.35 }, 1.25)
            .to(centerImgRefs.current[2], { opacity: 1, scale: 1, duration: 0.35 }, 1.4)
            .to([leftCopyRefs.current[2], rightCopyRefs.current[2]], { opacity: 1, y: 0, duration: 0.35 }, 1.4)

            // 2 -> 3: Complete full 360° circle, bring all 3 circles forward to center, merge into Kadal
            .to(arc, { strokeDashoffset: 0, duration: 0.45, ease: 'none' }, 1.75)
            .to(trackerArmRef.current, { rotation: 360, opacity: 0, duration: 0.45, ease: 'none' }, 1.75)
            .to([leftCopyRefs.current[2], rightCopyRefs.current[2]], { opacity: 0, y: -16, duration: 0.25 }, 1.95)
            .to(centerImgRefs.current[2], { opacity: 0, scale: 0.65, duration: 0.25 }, 1.95)
            .to(
              nodeRefs.current[0],
              { y: 120, scale: 1.25, opacity: 0, duration: 0.5, ease: 'power3.inOut', force3D: true },
              2.0
            )
            .to(
              nodeRefs.current[1],
              { x: -108, y: -62, scale: 1.25, opacity: 0, duration: 0.5, ease: 'power3.inOut', force3D: true },
              2.0
            )
            .to(
              nodeRefs.current[2],
              { x: 108, y: -62, scale: 1.25, opacity: 0, duration: 0.5, ease: 'power3.inOut', force3D: true },
              2.0
            )
            .to(
              finalBottleRef.current,
              { opacity: 1, scale: 1, duration: 0.55, ease: 'power3.out', force3D: true },
              2.18
            )
            .to([leftFinalRef.current, rightFinalRef.current], { opacity: 1, y: 0, duration: 0.45 }, 2.22);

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

  const nodePositions = [
    'left-1/2 -top-4 -translate-x-1/2', // 0: Top (12 o'clock)
    'bottom-[9%] -right-3 sm:right-0', // 1: Middle (4 o'clock)
    'bottom-[9%] -left-3 sm:left-0', // 2: Base (8 o'clock)
  ];

  return (
    <section
      ref={sectionRef}
      aria-label="Fragrance Notes Journey"
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#050B14] px-5 py-14 sm:px-10"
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

      <div className="relative z-20 mx-auto grid w-full max-w-7xl items-center gap-6 lg:grid-cols-12 lg:gap-8">
        {/* LEFT: Phase Title & Movement */}
        <div className="order-1 text-center lg:col-span-3 lg:text-left">
          <p className="mb-2 text-[11px] uppercase tracking-[0.3em] text-[#D9A55B]">
            02 — Scent Alchemy
          </p>
          <div className="relative min-h-[82px] lg:min-h-[140px]">
            {NOTE_PHASES.map((phase, idx) => (
              <div
                key={phase.id}
                ref={(el) => {
                  leftCopyRefs.current[idx] = el;
                }}
                className={
                  tierProfile.reducedMotion || !tierProfile.enablePins
                    ? 'mb-4'
                    : 'absolute inset-0 flex flex-col justify-center'
                }
              >
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#A3C4C7]">
                  {phase.label}
                </span>
                <h2 className="font-editorial mt-1 text-3xl text-[#F6F1E7] sm:text-5xl">
                  {phase.phaseTitle}
                </h2>
              </div>
            ))}

            <div
              ref={leftFinalRef}
              className={
                tierProfile.reducedMotion || !tierProfile.enablePins
                  ? 'mt-2'
                  : 'absolute inset-0 flex flex-col justify-center opacity-0'
              }
            >
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#D9A55B]">
                All Notes United
              </span>
              <h2 className="font-editorial mt-1 text-4xl text-[#F6F1E7] sm:text-5xl">
                {KADAL_PRODUCT.name}
              </h2>
            </div>
          </div>
        </div>

        {/* CENTER: 3 Connected Image Circles + Continuous SVG Orbit -> Kadal */}
        <div className="order-2 flex items-center justify-center lg:col-span-6">
          <div className="relative flex h-[290px] w-[290px] items-center justify-center sm:h-[420px] sm:w-[420px]">
            <svg viewBox="0 0 360 360" className="pointer-events-none absolute inset-0 h-full w-full">
              <circle
                cx="180"
                cy="180"
                r={ORBIT_R}
                fill="none"
                stroke="rgba(233, 220, 198, 0.14)"
                strokeWidth="1.5"
                strokeDasharray="5 5"
              />
              {/* Continuous unbroken progress ring starting at 12 o'clock */}
              <circle
                ref={progressArcRef}
                cx="180"
                cy="180"
                r={ORBIT_R}
                fill="none"
                stroke="#D9A55B"
                strokeWidth="2.5"
                strokeLinecap="round"
                transform="rotate(-90 180 180)"
              />
            </svg>

            {/* Smooth orbiting head dot synchronized with progress arc */}
            <div
              ref={trackerArmRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 will-change-transform"
            >
              <span className="absolute left-1/2 top-[10.5%] h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D9A55B] shadow-[0_0_14px_#D9A55B]" />
            </div>

            {/* 3 Small Circular Nodes with Ingredient Images (NO text inside!) */}
            {NOTE_PHASES.map((phase, idx) => {
              const isSelected = activeStep === idx;
              return (
                <div
                  key={phase.id}
                  ref={(el) => {
                    nodeRefs.current[idx] = el;
                  }}
                  className={`absolute z-20 flex items-center justify-center overflow-hidden rounded-full border p-2 transition-all duration-500 will-change-transform ${
                    nodePositions[idx]
                  } ${
                    isSelected
                      ? 'h-20 w-20 scale-110 border-[#D9A55B] bg-[#0E3A47] shadow-[0_0_30px_rgba(217,165,91,0.42)] sm:h-24 sm:w-24'
                      : 'h-16 w-16 border-white/25 bg-[#050B14]/90 opacity-75 sm:h-20 sm:w-20'
                  }`}
                >
                  <img
                    src={phase.image}
                    srcSet={phase.srcSet}
                    sizes="96px"
                    alt={phase.phaseTitle}
                    width={96}
                    height={96}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-contain"
                  />
                </div>
              );
            })}

            {/* Center Focal Circle */}
            <div className="relative z-10 flex h-[172px] w-[172px] items-center justify-center overflow-hidden rounded-full border border-[#D9A55B]/35 bg-[#050B14]/80 shadow-[inset_0_0_40px_rgba(14,58,71,0.55)] backdrop-blur-md sm:h-[250px] sm:w-[250px]">
              {NOTE_PHASES.map((phase, idx) => (
                <img
                  key={phase.id}
                  ref={(el) => {
                    centerImgRefs.current[idx] = el;
                  }}
                  src={phase.image}
                  srcSet={phase.srcSet}
                  sizes="(max-width: 640px) 172px, 250px"
                  alt={`${phase.phaseTitle}: ${phase.notes.join(', ')}`}
                  width={250}
                  height={250}
                  loading="eager"
                  decoding="async"
                  className="pointer-events-none absolute h-[84%] w-[84%] object-contain will-change-transform"
                />
              ))}

              <div
                ref={finalBottleRef}
                className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 will-change-transform"
              >
                <img
                  src={KADAL_PRODUCT.image}
                  srcSet={KADAL_PRODUCT.srcSet}
                  sizes="(max-width: 640px) 140px, 210px"
                  alt={KADAL_PRODUCT.subtitle}
                  width={896}
                  height={1200}
                  className="h-[88%] w-auto object-contain drop-shadow-[0_18px_36px_rgba(217,165,91,0.4)]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: Active Note Pills & Scent Description */}
        <div className="order-3 text-center lg:col-span-3 lg:text-left">
          <div className="relative min-h-[125px] lg:min-h-[180px]">
            {NOTE_PHASES.map((phase, idx) => (
              <div
                key={phase.id}
                ref={(el) => {
                  rightCopyRefs.current[idx] = el;
                }}
                className={
                  tierProfile.reducedMotion || !tierProfile.enablePins
                    ? 'mb-4'
                    : 'absolute inset-0 flex flex-col justify-center'
                }
              >
                <div className="flex flex-wrap justify-center gap-2 lg:justify-start">
                  {phase.notes.map((note) => (
                    <span
                      key={note}
                      className="rounded-full border border-[#D9A55B]/35 bg-[#0E3A47]/40 px-3.5 py-1 text-xs uppercase tracking-[0.16em] text-[#F6F1E7]"
                    >
                      {note}
                    </span>
                  ))}
                </div>
                <p className="mx-auto mt-3.5 max-w-xs text-sm leading-relaxed text-[#E9DCC6]/85 lg:mx-0">
                  {phase.description}
                </p>
              </div>
            ))}

            <div
              ref={rightFinalRef}
              className={
                tierProfile.reducedMotion || !tierProfile.enablePins
                  ? 'mt-2'
                  : 'absolute inset-0 flex flex-col justify-center opacity-0'
              }
            >
              <span className="text-xs uppercase tracking-[0.22em] text-[#A3C4C7]">
                {KADAL_PRODUCT.subtitle}
              </span>
              <p className="mx-auto mt-2.5 max-w-xs text-sm leading-relaxed text-[#E9DCC6]/90 lg:mx-0">
                {KADAL_PRODUCT.whatItSmellsLike}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
