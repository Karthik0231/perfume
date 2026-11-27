import React from 'react';
import { BRAND_INFO } from '@/data/brand';

interface FounderBadgeProps {
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

/**
 * Signature founder pill using the full editorial portrait of Sushmitha Saligrama.
 */
export const FounderBadge: React.FC<FounderBadgeProps> = ({ onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-[#E9DCC6]/25 bg-[#050B14]/75 py-1 pl-1.5 pr-4 backdrop-blur-md transition-colors hover:border-[#D9A55B]/70"
    >
      <img
        src={BRAND_INFO.founderStudio}
        alt={BRAND_INFO.founder}
        width={40}
        height={40}
        className="h-8 w-8 rounded-full object-cover object-top"
      />
      <span className="text-[11px] uppercase tracking-[0.2em] text-[#E9DCC6]">
        Created by <strong className="font-semibold text-[#D9A55B]">{BRAND_INFO.founder}</strong>
      </span>
    </button>
  );
};
