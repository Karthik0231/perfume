import React, { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap } from '@/lib/animations/gsapConfig';
import { KADAL_PRODUCT, PRODUCTS } from '@/data/brand';
import { useUIStore } from '@/store/useUIStore';
import { useCartStore } from '@/store/useCartStore';
import { useTransitionNavigate } from '@/hooks/useTransitionNavigate';
import { Magnetic } from '@/components/Magnetic';
import { SplitReveal } from '@/components/SplitReveal';
import { AsyncActionContent } from '@/components/transitions/BrandLoader';

/**
 * Compact, breathable home product spotlight for Kadal (+ slim row when more scents launch).
 */
export const ProductShowcaseSection: React.FC = () => {
  const bottleTiltRef = useRef<HTMLDivElement>(null);
  const bottleImgRef = useRef<HTMLImageElement>(null);
  const [cartFeedback, setCartFeedback] = useState<'idle' | 'success'>('idle');
  const tierProfile = useUIStore((s) => s.tierProfile);
  const addItem = useCartStore((s) => s.addItem);
  const navigate = useTransitionNavigate();

  const handleTiltMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (tierProfile.isTouch || tierProfile.reducedMotion || !bottleTiltRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(bottleTiltRef.current, {
      rotateY: x * 14,
      rotateX: -y * 10,
      duration: 0.45,
      ease: 'power2.out',
      transformPerspective: 900,
    });
  };

  const handleTiltLeave = () => {
    if (!bottleTiltRef.current) return;
    gsap.to(bottleTiltRef.current, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.55,
      ease: 'power3.out',
    });
  };

  const featured = KADAL_PRODUCT;
  const additional = PRODUCTS.slice(1);

  return (
    <section
      aria-label="Featured Fragrance"
      className="relative w-full bg-[#050B14] px-6 py-24 sm:px-12 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#D9A55B]">
              03 — Signature Spotlight
            </p>
            <SplitReveal as="h2" className="font-editorial fluid-h2 mt-2 text-[#F6F1E7]">
              The Scent of the Coast
            </SplitReveal>
          </div>
          <button
            type="button"
            onClick={() => navigate('/shop')}
            className="link-underline self-start text-xs uppercase tracking-[0.22em] text-[#A3C4C7] hover:text-[#D9A55B] sm:self-auto"
          >
            View All Products
          </button>
        </div>

        {/* Clean single-product spotlight */}
        <article className="grid items-center gap-10 lg:grid-cols-12">
          <div
            onClick={(e) =>
              navigate(`/buy-now/${featured.slug}`, {
                event: e,
                productEl: bottleImgRef.current,
                productImage: featured.image,
              })
            }
            onMouseMove={handleTiltMove}
            onMouseLeave={handleTiltLeave}
            data-cursor="View"
            className="relative flex cursor-pointer items-center justify-center py-6 lg:col-span-6"
          >
            <div
              aria-hidden="true"
              className="absolute h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(14,58,71,0.7),transparent_70%)]"
            />
            <div ref={bottleTiltRef} className="relative z-10 will-change-transform">
              <img
                ref={bottleImgRef}
                src={featured.image}
                srcSet={featured.srcSet}
                sizes="(max-width: 640px) 60vw, 340px"
                alt={featured.subtitle}
                width={896}
                height={1200}
                loading="lazy"
                decoding="async"
                className="h-[310px] w-auto object-contain drop-shadow-[0_28px_55px_rgba(0,0,0,0.85)] sm:h-[400px]"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <span className="text-xs uppercase tracking-[0.24em] text-[#D9A55B]">
              {featured.discountLabel} · {featured.weight}
            </span>

            <h3 className="font-editorial fluid-h1 mt-2 text-[#F6F1E7]">{featured.name}</h3>

            <p className="mt-4 max-w-md text-base leading-relaxed text-[#E9DCC6]/85">
              {featured.oneLineScent}
            </p>

            <div className="mt-6 flex items-baseline gap-4">
              <span className="font-editorial text-4xl text-[#D9A55B]">
                {featured.currency} {featured.price}
              </span>
              <span className="text-base text-white/40 line-through">
                {featured.currency} {featured.originalPrice}
              </span>
            </div>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <Magnetic>
                <button
                  type="button"
                  onClick={() => {
                    addItem(featured, 1);
                    setCartFeedback('success');
                    window.setTimeout(() => setCartFeedback('idle'), 900);
                  }}
                  className="min-h-[46px] rounded-full bg-[#D9A55B] px-8 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#050B14] transition-transform hover:scale-[1.03]"
                >
                  <AsyncActionContent state={cartFeedback} idleLabel="Add to Cart" />
                </button>
              </Magnetic>
              <Magnetic>
                <button
                  type="button"
                  onClick={(e) =>
                    navigate(`/buy-now/${featured.slug}`, {
                      event: e,
                      productEl: bottleImgRef.current,
                      productImage: featured.image,
                    })
                  }
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#E9DCC6]/30 px-7 py-3 text-xs uppercase tracking-[0.22em] text-[#F6F1E7] hover:border-[#D9A55B]"
                >
                  View <ArrowUpRight className="h-4 w-4 text-[#D9A55B]" />
                </button>
              </Magnetic>
            </div>
          </div>
        </article>

        {/* Tidy horizontal carousel slot when more products exist */}
        {additional.length > 0 && (
          <div className="mt-14 flex gap-6 overflow-x-auto border-t border-white/10 pt-10">
            {additional.map((item) => (
              <div
                key={item.slug}
                className="min-w-[260px] flex-1 rounded-3xl border border-white/10 bg-white/[0.02] p-6"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="mx-auto h-44 w-auto object-contain"
                />
                <h4 className="font-editorial mt-4 text-2xl text-[#F6F1E7]">{item.name}</h4>
                <p className="mt-1 text-xs text-[#E9DCC6]/70">{item.oneLineScent}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
