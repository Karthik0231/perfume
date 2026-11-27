import React, { useRef } from 'react';
import { gsap, SplitText, useGSAP } from '@/lib/animations/gsapConfig';
import { useUIStore } from '@/store/useUIStore';

interface SplitRevealProps {
  children: React.ReactNode;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div' | 'span';
  mode?: 'lines' | 'words' | 'chars';
  className?: string;
  delay?: number;
  stagger?: number;
  triggerOnScroll?: boolean;
  start?: string;
}

/**
 * GSAP SplitText masked reveal component.
 * Automatically simplifies to a clean opacity fade under prefers-reduced-motion.
 */
export const SplitReveal: React.FC<SplitRevealProps> = ({
  children,
  as: Tag = 'div',
  mode = 'lines',
  className = '',
  delay = 0,
  stagger = 0.06,
  triggerOnScroll = true,
  start = 'top 86%',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useUIStore((s) => s.tierProfile.reducedMotion);

  useGSAP(
    () => {
      const el = containerRef.current;
      if (!el) return;

      if (reducedMotion) {
        gsap.fromTo(
          el,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.5,
            delay,
            scrollTrigger: triggerOnScroll ? { trigger: el, start, once: true } : undefined,
          }
        );
        return;
      }

      const split = new SplitText(el, {
        type: mode === 'chars' ? 'lines,chars' : mode === 'words' ? 'lines,words' : 'lines',
        mask: 'lines',
      });

      const targets = mode === 'chars' ? split.chars : mode === 'words' ? split.words : split.lines;

      gsap.from(targets, {
        yPercent: 115,
        opacity: 0,
        duration: 1.05,
        stagger,
        delay,
        ease: 'power4.out',
        force3D: true,
        scrollTrigger: triggerOnScroll
          ? {
              trigger: el,
              start,
              once: true,
            }
          : undefined,
      });

      return () => {
        split.revert();
      };
    },
    { scope: containerRef, dependencies: [mode, delay, stagger, triggerOnScroll, reducedMotion] }
  );

  return (
    <Tag ref={containerRef as React.RefObject<never>} className={className}>
      {children}
    </Tag>
  );
};
