import React, { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/animations/gsapConfig';
import { useUIStore } from '@/store/useUIStore';

interface PinnedSceneProps {
  children: React.ReactNode;
  className?: string;
  duration?: string;
  onBuildTimeline?: (tl: gsap.core.Timeline, container: HTMLElement) => void;
}

/**
 * Reusable ScrollTrigger pin container respecting tierProfile & reduced-motion.
 */
export const PinnedScene: React.FC<PinnedSceneProps> = ({
  children,
  className = '',
  duration = '+=180%',
  onBuildTimeline,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { enablePins, scrubValue, reducedMotion } = useUIStore((s) => s.tierProfile);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || !onBuildTimeline || reducedMotion || !enablePins) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: duration,
          pin: true,
          anticipatePin: 1,
          scrub: scrubValue,
        },
      });

      onBuildTimeline(tl, el);

      return () => {
        ScrollTrigger.getAll().forEach((st) => {
          if (st.trigger === el) st.kill();
        });
      };
    },
    { scope: ref, dependencies: [duration, enablePins, scrubValue, reducedMotion] }
  );

  return (
    <section ref={ref} className={`relative w-full overflow-hidden ${className}`}>
      {children}
    </section>
  );
};
