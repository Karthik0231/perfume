import React, { useEffect, useRef } from 'react';
import { gsap, useGSAP } from '@/lib/animations/gsapConfig';
import { useUIStore } from '@/store/useUIStore';

interface Wordmark3DProps {
  leftRef?: React.RefObject<HTMLDivElement>;
  rightRef?: React.RefObject<HTMLDivElement>;
  sceneRef?: React.RefObject<HTMLDivElement>;
  variant?: 'hero' | 'footer';
}

const EXTRUSION_COUNT = 14;

/**
 * Sculpted 3D-extruded "KUNDAROMA" wordmark built with 14 CSS 3D translateZ layers
 * shaded cleanly for both Dark (midnight navy/gold) and Light (warm limestone/ocean teal) themes.
 */
export const Wordmark3D: React.FC<Wordmark3DProps> = ({
  leftRef,
  rightRef,
  sceneRef,
  variant = 'hero',
}) => {
  const internalRef = useRef<HTMLDivElement>(null);
  const tiltRef = sceneRef || internalRef;
  const { tier, isTouch, reducedMotion } = useUIStore((s) => s.tierProfile);
  const theme = useUIStore((s) => s.theme);

  const layers = tier === 'low' || reducedMotion ? 1 : EXTRUSION_COUNT;

  useGSAP(
    () => {
      const target = tiltRef.current;
      if (!target || reducedMotion || tier === 'low') return;

      if (!isTouch) {
        const rotYTo = gsap.quickTo(target, 'rotateY', { duration: 0.55, ease: 'power3.out' });
        const rotXTo = gsap.quickTo(target, 'rotateX', { duration: 0.55, ease: 'power3.out' });

        const onMove = (e: MouseEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          rotYTo(nx * (variant === 'footer' ? 10 : 16));
          rotXTo(-ny * (variant === 'footer' ? 6 : 10));
        };

        window.addEventListener('mousemove', onMove, { passive: true });
        return () => window.removeEventListener('mousemove', onMove);
      } else if (variant === 'hero') {
        const sway = gsap.to(target, {
          rotateY: 6,
          rotateX: 2.5,
          duration: 3.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        return () => sway.kill();
      }
    },
    { scope: tiltRef, dependencies: [tier, isTouch, reducedMotion, variant] }
  );

  useEffect(() => {
    const target = tiltRef.current;
    if (!target || !isTouch || reducedMotion || tier === 'low' || variant !== 'hero') return;

    const onOrient = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      const ry = Math.max(-10, Math.min(10, e.gamma * 0.35));
      const rx = Math.max(-6, Math.min(6, (e.beta - 45) * 0.15));
      gsap.to(target, { rotateY: ry, rotateX: -rx, duration: 0.5, ease: 'power2.out' });
    };

    window.addEventListener('deviceorientation', onOrient, { passive: true });
    return () => window.removeEventListener('deviceorientation', onOrient);
  }, [isTouch, reducedMotion, tier, tiltRef, variant]);

  const getLayerColor = (i: number) => {
    if (i === 0) return undefined;
    if (theme === 'light') {
      if (i <= 3) return variant === 'footer' ? 'rgba(173, 119, 46, 0.25)' : 'rgba(163, 196, 199, 0.65)';
      if (i <= 8) return 'rgba(14, 58, 71, 0.28)';
      return 'rgba(203, 189, 166, 0.65)';
    }
    if (i <= 3) return variant === 'footer' ? 'rgba(217, 165, 91, 0.32)' : 'rgba(217, 165, 91, 0.52)';
    if (i <= 8) return 'rgba(14, 58, 71, 0.72)';
    return 'rgba(5, 11, 20, 0.9)';
  };

  const leftFaceClass =
    variant === 'footer'
      ? 'relative z-20 text-[#0E3A47]/45 dark:text-[#E9DCC6]/40'
      : 'relative z-20 text-[#0E3A47] dark:text-[#E9DCC6]';
  const rightFaceClass =
    variant === 'footer'
      ? 'relative z-20 text-[#AD772E]/55 dark:text-[#D9A55B]/45'
      : 'relative z-20 text-[#AD772E] dark:text-[#D9A55B]';

  const shadowStyle =
    theme === 'light'
      ? '0 10px 26px rgba(14, 58, 71, 0.14)'
      : '0 10px 30px rgba(5, 11, 20, 0.65)';

  return (
    <div
      aria-label="KUNDAROMA"
      className="pointer-events-none relative z-10 flex w-full max-w-[98vw] select-none items-center justify-center"
      style={{ perspective: '1100px' }}
    >
      <div
        ref={tiltRef}
        className="relative flex items-center justify-center will-change-transform"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div
          ref={leftRef}
          className="relative will-change-transform"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {Array.from({ length: layers }).map((_, i) => {
            const z = -i * 2.4;
            const isFront = i === 0;
            return (
              <span
                key={`L-${i}`}
                aria-hidden={!isFront}
                className={`block font-editorial fluid-display font-light uppercase ${
                  isFront ? leftFaceClass : 'pointer-events-none absolute inset-0 z-10'
                }`}
                style={{
                  transform: `translate3d(0, 0, ${isFront ? 2 : z}px)`,
                  color: getLayerColor(i),
                  textShadow: isFront ? shadowStyle : undefined,
                }}
              >
                KUNDA
              </span>
            );
          })}
        </div>

        <div
          ref={rightRef}
          className="relative will-change-transform"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {Array.from({ length: layers }).map((_, i) => {
            const z = -i * 2.4;
            const isFront = i === 0;
            return (
              <span
                key={`R-${i}`}
                aria-hidden={!isFront}
                className={`block font-editorial fluid-display font-light italic uppercase ${
                  isFront ? rightFaceClass : 'pointer-events-none absolute inset-0 z-10'
                }`}
                style={{
                  transform: `translate3d(0, 0, ${isFront ? 2 : z}px)`,
                  color: getLayerColor(i),
                  textShadow: isFront ? shadowStyle : undefined,
                }}
              >
                ROMA
              </span>
            );
          })}
        </div>

        {layers > 1 && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-8 left-1/2 h-10 w-[85%] -translate-x-1/2 rounded-full opacity-70"
            style={{
              background:
                theme === 'light'
                  ? 'radial-gradient(ellipse at center, rgba(14,58,71,0.22) 0%, transparent 72%)'
                  : 'radial-gradient(ellipse at center, rgba(5,11,20,0.85) 0%, transparent 72%)',
              transform: 'translateX(-50%) rotateX(80deg) translateZ(-40px)',
            }}
          />
        )}
      </div>
    </div>
  );
};
