import React from 'react';
import { Check } from 'lucide-react';
import { BRAND_INFO } from '@/data/brand';

interface BrandLoaderProps {
  label?: string;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Branded coastal loader featuring the Kundaroma crest with rising ocean-fill shimmer.
 */
export const BrandLoader: React.FC<BrandLoaderProps> = ({
  label = 'Preparing coastal essence',
  size = 'md',
}) => {
  const dim = size === 'sm' ? 'h-10 w-10' : size === 'lg' ? 'h-20 w-20' : 'h-14 w-14';

  return (
    <div className="flex flex-col items-center justify-center gap-3 py-4 text-center">
      <div className={`relative flex items-center justify-center overflow-hidden rounded-full border border-[#D9A55B]/35 bg-[#050B14] p-2 ${dim}`}>
        <div
          aria-hidden="true"
          className="animate-water-fill absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0E3A47] via-[#164E5E]/70 to-transparent"
        />
        <img
          src={BRAND_INFO.logoMark}
          alt="Kundaroma"
          width={64}
          height={64}
          className="relative z-10 h-full w-full object-contain"
        />
      </div>
      {label && (
        <span className="text-[11px] uppercase tracking-[0.26em] text-[#A3C4C7]">
          {label}
        </span>
      )}
    </div>
  );
};

interface AsyncActionContentProps {
  state: 'idle' | 'loading' | 'success';
  idleLabel: string;
}

/**
 * Inline ripple-dots loading -> success tick inside buttons without layout shift.
 */
export const AsyncActionContent: React.FC<AsyncActionContentProps> = ({ state, idleLabel }) => {
  return (
    <span className="relative inline-flex items-center justify-center">
      <span className={state === 'idle' ? 'opacity-100' : 'opacity-0'}>{idleLabel}</span>
      {state === 'loading' && (
        <span className="absolute inset-0 flex items-center justify-center gap-1.5" aria-label="Loading">
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current [animation-delay:0ms]" />
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current [animation-delay:140ms]" />
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current [animation-delay:280ms]" />
        </span>
      )}
      {state === 'success' && (
        <span className="absolute inset-0 flex items-center justify-center" aria-label="Success">
          <Check className="h-4 w-4 stroke-[2.5]" />
        </span>
      )}
    </span>
  );
};

/**
 * Sea-foam shimmer skeleton card for Shop & Blog loading states.
 */
export const CoastalSkeleton: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    aria-hidden="true"
    className={`animate-coastal-shimmer rounded-3xl border border-white/10 bg-[#0E3A47]/20 ${className}`}
  />
);
