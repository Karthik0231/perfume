import React, { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/animations/gsapConfig';
import { useUIStore } from '@/store/useUIStore';

interface MagneticProps {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}

/**
 * Desktop magnetic pull wrapper powered by gsap.quickTo for 60fps pointer tracking.
 */
export const Magnetic: React.FC<MagneticProps> = ({
  children,
  strength = 0.32,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { isTouch, reducedMotion } = useUIStore((s) => s.tierProfile);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || isTouch || reducedMotion) return;

      const xTo = gsap.quickTo(el, 'x', { duration: 0.55, ease: 'power3.out' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.55, ease: 'power3.out' });

      const onMove = (e: MouseEvent) => {
        const rect = el.getBoundingClientRect();
        const relX = e.clientX - (rect.left + rect.width / 2);
        const relY = e.clientY - (rect.top + rect.height / 2);
        xTo(relX * strength);
        yTo(relY * strength);
      };

      const onLeave = () => {
        xTo(0);
        yTo(0);
      };

      el.addEventListener('mousemove', onMove);
      el.addEventListener('mouseleave', onLeave);

      return () => {
        el.removeEventListener('mousemove', onMove);
        el.removeEventListener('mouseleave', onLeave);
      };
    },
    { scope: ref, dependencies: [strength, isTouch, reducedMotion] }
  );

  return (
    <div ref={ref} className={`inline-block ${className}`}>
      {children}
    </div>
  );
};
