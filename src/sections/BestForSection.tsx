import React, { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { KADAL_PRODUCT } from '@/data/brand';
import { useTransitionNavigate } from '@/hooks/useTransitionNavigate';
import { SplitReveal } from '@/components/SplitReveal';

export const BestForSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useTransitionNavigate();
  const containerRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={containerRef}
      aria-label="Best For Moments"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#050B14] px-5 py-24 sm:px-12 sm:py-28"
    >
      {/* Full-bleed clip-path revealing backdrop images */}
      {KADAL_PRODUCT.bestFor.map((moment, idx) => {
        const isActive = activeIndex === idx;
        return (
          <div
            key={moment.label}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-[clip-path,opacity,transform] duration-700 ease-luxury"
            style={{
              opacity: isActive ? 0.42 : 0,
              clipPath: isActive ? 'inset(0% 0% 0% 0%)' : 'inset(12% 0% 12% 0%)',
              transform: isActive ? 'scale(1)' : 'scale(1.06)',
            }}
          >
            <img
              src={moment.image}
              srcSet={moment.srcSet}
              sizes="100vw"
              alt={moment.label}
              width={1408}
              height={768}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
        );
      })}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050B14] via-[#050B14]/65 to-[#050B14]"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#D9A55B]">
              04 — Best For
            </p>
            <SplitReveal as="h2" className="font-editorial fluid-h2 mt-3 text-[#F6F1E7]">
              Moments Carried by the Tide
            </SplitReveal>
          </div>
          <p className="max-w-sm text-sm text-[#E9DCC6]/75">
            {KADAL_PRODUCT.bestFor[activeIndex].caption}
          </p>
        </div>

        <ul className="divide-y divide-white/10 border-y border-white/10">
          {KADAL_PRODUCT.bestFor.map((moment, idx) => {
            const isActive = activeIndex === idx;
            return (
              <li key={moment.label}>
                <button
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => navigate('/buy-now/kadal')}
                  data-cursor="View"
                  className="group flex w-full items-center justify-between py-7 text-left transition-colors sm:py-10"
                >
                  <div className="flex items-baseline gap-6 sm:gap-10">
                    <span className="text-xs tabular-nums tracking-[0.22em] text-[#D9A55B]">
                      0{idx + 1}
                    </span>
                    <span
                      className={`font-editorial text-3xl transition-all duration-500 sm:text-6xl lg:text-7xl ${
                        isActive
                          ? 'translate-x-3 italic text-[#F6F1E7]'
                          : 'text-[#E9DCC6]/45 group-hover:text-[#E9DCC6]/80'
                      }`}
                    >
                      {moment.label}
                    </span>
                  </div>
                  <ArrowUpRight
                    className={`h-6 w-6 transition-transform duration-500 ${
                      isActive ? 'rotate-45 text-[#D9A55B]' : 'text-white/30'
                    }`}
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};
