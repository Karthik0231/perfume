import React, { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/animations/gsapConfig';
import { useUIStore } from '@/store/useUIStore';

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  aspect?: string;
  speed?: number;
  priority?: boolean;
}

/**
 * Editorial image reveal: clip-path wipe + scale-down from 1.2 + subtle scrubbed parallax.
 */
export const ParallaxImage: React.FC<ParallaxImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  aspect = 'aspect-[4/5]',
  speed = 18,
  priority = false,
}) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const { reducedMotion, tier } = useUIStore((s) => s.tierProfile);

  useGSAP(
    () => {
      const wrap = wrapRef.current;
      const img = imgRef.current;
      if (!wrap || !img || reducedMotion) return;

      gsap.fromTo(
        wrap,
        { clipPath: 'inset(14% 0% 14% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: wrap,
            start: 'top 85%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        img,
        { scale: 1.2 },
        {
          scale: 1.06,
          duration: 1.35,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: wrap,
            start: 'top 85%',
            once: true,
          },
        }
      );

      if (tier !== 'low') {
        gsap.fromTo(
          img,
          { yPercent: -speed / 2 },
          {
            yPercent: speed / 2,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: wrap,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );
      }
    },
    { scope: wrapRef, dependencies: [reducedMotion, tier, speed] }
  );

  return (
    <div ref={wrapRef} className={`relative overflow-hidden ${aspect} ${className}`}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className={`h-full w-full object-cover will-change-transform ${imgClassName}`}
      />
    </div>
  );
};
