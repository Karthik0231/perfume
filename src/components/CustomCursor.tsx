import React, { useEffect, useRef, useState } from 'react';
import { gsap } from '@/lib/animations/gsapConfig';
import { useUIStore } from '@/store/useUIStore';

/**
 * Desktop-only custom cursor (dot + ring) using gsap.quickTo.
 * Displays contextual labels ("View", "Drag") on elements with data-cursor.
 */
export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>('');
  const [active, setActive] = useState(false);
  const enableCustomCursor = useUIStore((s) => s.tierProfile.enableCustomCursor);

  useEffect(() => {
    if (!enableCustomCursor) {
      document.body.classList.remove('custom-cursor-active');
      return;
    }

    document.body.classList.add('custom-cursor-active');
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const dotX = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3.out' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3.out' });
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.32, ease: 'power3.out' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.32, ease: 'power3.out' });

    const onMove = (e: MouseEvent) => {
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const cursorEl = target.closest<HTMLElement>('[data-cursor]');
      const interactiveEl = target.closest<HTMLElement>('a, button, input, textarea, [role="button"]');
      if (cursorEl) {
        setLabel(cursorEl.dataset.cursor || '');
        setActive(true);
      } else if (interactiveEl) {
        setLabel('');
        setActive(true);
      } else {
        setLabel('');
        setActive(false);
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
    };
  }, [enableCustomCursor]);

  if (!enableCustomCursor) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[95] -ml-1 -mt-1 h-2 w-2 rounded-full bg-[#D9A55B] mix-blend-difference"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[94] flex items-center justify-center rounded-full border border-[#E9DCC6]/60 transition-[width,height,margin,background-color] duration-300 ${
          label
            ? '-ml-10 -mt-10 h-20 w-20 bg-[#E9DCC6]/15 backdrop-blur-sm'
            : active
              ? '-ml-6 -mt-6 h-12 w-12 bg-[#D9A55B]/10'
              : '-ml-4 -mt-4 h-8 w-8'
        }`}
      >
        {label && (
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F6F1E7]">
            {label}
          </span>
        )}
      </div>
    </>
  );
};
