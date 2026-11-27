import React from 'react';
import { BRAND_INFO } from '@/data/brand';

interface FounderBadgeProps {
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

export const FounderBadge: React.FC<FounderBadgeProps> = ({ onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-[#050B14]/20 bg-[#F6F1E7]/85 py-1 pl-1.5 pr-4 backdrop-blur-md transition-colors hover:border-[#AD772E] dark:border-[#E9DCC6]/25 dark:bg-[#050B14]/75 dark:hover:border-[#D9A55B]/70"
    >
      <img
        src={BRAND_INFO.founderStudio}
        alt={BRAND_INFO.founder}
        width={40}
        height={40}
        className="h-8 w-8 rounded-full object-cover object-top"
      />
      <span className="text-[11px] uppercase tracking-[0.2em] text-[#050B14] dark:text-[#E9DCC6]">
        Created by{' '}
        <strong className="font-semibold text-[#AD772E] dark:text-[#D9A55B]">
          {BRAND_INFO.founder}
        </strong>
      </span>
    </button>
  );
};
