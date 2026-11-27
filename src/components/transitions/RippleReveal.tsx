import { forwardRef } from 'react';

interface RippleRevealProps {
  color: string;
  accent: string;
}

/**
 * Click-origin circular clip-path cover with concentric sea-foam/gold ripple rings.
 */
export const RippleReveal = forwardRef<HTMLDivElement, RippleRevealProps>(
  ({ color, accent }, ref) => {
    return (
      <div
        ref={ref}
        className="pointer-events-none absolute inset-0 overflow-hidden will-change-[clip-path,opacity]"
        style={{
          backgroundColor: color,
          clipPath: 'circle(0% at 50% 50%)',
          opacity: 0,
        }}
      >
        <div
          data-ripple-ring="1"
          className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full border will-change-transform"
          style={{ borderColor: accent, opacity: 0.35 }}
        />
        <div
          data-ripple-ring="2"
          className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full border will-change-transform"
          style={{ borderColor: '#F6F1E7', opacity: 0.18 }}
        />
      </div>
    );
  }
);

RippleReveal.displayName = 'RippleReveal';
