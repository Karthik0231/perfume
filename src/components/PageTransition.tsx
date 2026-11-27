import React, { useEffect, useRef } from 'react';
import { gsap } from '@/lib/animations/gsapConfig';
import { useUIStore } from '@/store/useUIStore';
import { BRAND_INFO } from '@/data/brand';

/**
 * Full-screen ocean curtain/wave wipe overlay featuring the real Kundaroma logo.
 */
export const PageTransition: React.FC = () => {
  const curtainRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLDivElement>(null);
  const isNavigating = useUIStore((s) => s.isNavigating);
  const reducedMotion = useUIStore((s) => s.tierProfile.reducedMotion);

  useEffect(() => {
    const curtain = curtainRef.current;
    const mark = markRef.current;
    if (!curtain || !mark) return;

    if (isNavigating) {
      gsap.set(curtain, { pointerEvents: 'auto', display: 'flex' });
      if (reducedMotion) {
        gsap.fromTo(curtain, { opacity: 0 }, { opacity: 1, duration: 0.22 });
      } else {
        gsap.fromTo(
          curtain,
          { yPercent: 100, borderTopLeftRadius: '40%', borderTopRightRadius: '40%' },
          {
            yPercent: 0,
            borderTopLeftRadius: '0%',
            borderTopRightRadius: '0%',
            duration: 0.5,
            ease: 'power4.inOut',
          }
        );
        gsap.fromTo(
          mark,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.32, delay: 0.14, ease: 'power3.out' }
        );
      }
    } else {
      if (reducedMotion) {
        gsap.to(curtain, {
          opacity: 0,
          duration: 0.22,
          onComplete: () => {
            gsap.set(curtain, { display: 'none', pointerEvents: 'none' });
          },
        });
      } else {
        gsap.to(mark, { opacity: 0, y: -14, duration: 0.2 });
        gsap.to(curtain, {
          yPercent: -100,
          duration: 0.56,
          delay: 0.06,
          ease: 'power4.inOut',
          onComplete: () => {
            gsap.set(curtain, { display: 'none', pointerEvents: 'none', yPercent: 100 });
          },
        });
      }
    }
  }, [isNavigating, reducedMotion]);

  return (
    <div
      ref={curtainRef}
      aria-hidden="true"
      className="fixed inset-0 z-[90] hidden items-center justify-center bg-gradient-to-b from-[#0E3A47] via-[#07222B] to-[#050B14]"
    >
      <div ref={markRef} className="flex flex-col items-center px-6">
        <img
          src={BRAND_INFO.logoFull}
          alt={BRAND_INFO.name}
          width={321}
          height={92}
          className="h-14 w-auto object-contain sm:h-20"
        />
      </div>
    </div>
  );
};
