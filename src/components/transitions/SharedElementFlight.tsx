import { forwardRef } from 'react';

interface SharedElementFlightProps {
  imageSrc: string | null;
}

/**
 * Floating bottle layer used during Shop/Home -> Product shared-element GSAP flight.
 */
export const SharedElementFlight = forwardRef<HTMLDivElement, SharedElementFlightProps>(
  ({ imageSrc }, ref) => {
    if (!imageSrc) return null;

    return (
      <div
        ref={ref}
        aria-hidden="true"
        className="pointer-events-none fixed z-[92] hidden items-center justify-center will-change-transform"
      >
        <img
          src={imageSrc}
          alt=""
          className="h-full w-full object-contain drop-shadow-[0_32px_65px_rgba(0,0,0,0.85)]"
        />
      </div>
    );
  }
);

SharedElementFlight.displayName = 'SharedElementFlight';
