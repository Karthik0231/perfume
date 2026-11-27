import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { gsap } from '@/lib/animations/gsapConfig';
import { BLOG_POSTS, BRAND_INFO, PRODUCTS } from '@/data/brand';
import { useUIStore } from '@/store/useUIStore';
import { useTransitionNavigate } from '@/hooks/useTransitionNavigate';

export const SearchModal: React.FC = () => {
  const boxRef = useRef<HTMLDivElement>(null);
  const searchOpen = useUIStore((s) => s.searchOpen);
  const setSearchOpen = useUIStore((s) => s.setSearchOpen);
  const navigate = useTransitionNavigate();
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (searchOpen && boxRef.current) {
      gsap.fromTo(
        boxRef.current,
        { clipPath: 'circle(0% at 88% 4%)', opacity: 0.5 },
        { clipPath: 'circle(150% at 88% 4%)', opacity: 1, duration: 0.45, ease: 'power3.out' }
      );
    }
  }, [searchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matchedProducts = PRODUCTS.filter((p) => {
      if (!q) return true;
      const haystack = [
        p.name,
        p.subtitle,
        p.brand,
        p.description,
        ...p.notes.top,
        ...p.notes.middle,
        ...p.notes.base,
        ...p.bestFor.map((b) => b.label),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    const matchedStories = BLOG_POSTS.filter((post) => {
      if (!q) return true;
      return `${post.title} ${post.category} ${post.excerpt}`.toLowerCase().includes(q);
    });

    return { matchedProducts, matchedStories };
  }, [query]);

  if (!searchOpen) return null;

  const go = (to: string) => {
    setSearchOpen(false);
    navigate(to);
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center bg-black/80 px-4 pt-20 backdrop-blur-lg"
      role="dialog"
      aria-modal="true"
      aria-label="Search fragrances"
      onClick={(e) => {
        if (e.target === e.currentTarget) setSearchOpen(false);
      }}
    >
      <div
        ref={boxRef}
        className="glass-ui w-full max-w-2xl rounded-3xl border border-[#E9DCC6]/20 bg-[#050B14]/95 p-6 shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-white/10 pb-4">
          <Search className="h-5 w-5 text-[#D9A55B]" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={BRAND_INFO.searchPlaceholder}
            className="w-full bg-transparent text-base text-[#F6F1E7] placeholder:text-[#A3C4C7]/50 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 max-h-[60vh] space-y-6 overflow-y-auto">
          <div>
            <p className="mb-3 text-[11px] uppercase tracking-[0.24em] text-[#D9A55B]">
              Fragrances
            </p>
            {results.matchedProducts.length === 0 ? (
              <p className="text-sm text-[#A3C4C7]/70">No perfumes matched your search.</p>
            ) : (
              <div className="space-y-2">
                {results.matchedProducts.map((p) => (
                  <button
                    key={p.slug}
                    type="button"
                    onClick={() => go(`/buy-now/${p.slug}`)}
                    className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-3 text-left transition-colors hover:border-[#D9A55B]/50"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="h-14 w-12 rounded-lg bg-[#050B14] object-contain"
                      />
                      <div>
                        <p className="font-editorial text-xl text-[#F6F1E7]">{p.name}</p>
                        <p className="text-xs text-[#A3C4C7]">
                          {p.subtitle} · Top: {p.notes.top.join(', ')}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-semibold text-[#D9A55B]">
                        {p.currency} {p.price}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#E9DCC6]" />
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <p className="mb-3 text-[11px] uppercase tracking-[0.24em] text-[#A3C4C7]">
              Fragrance Stories &amp; Tips
            </p>
            <div className="space-y-2">
              {results.matchedStories.slice(0, 3).map((story) => (
                <button
                  key={story.slug}
                  type="button"
                  onClick={() => go('/blog')}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm text-[#E9DCC6]/85 hover:bg-white/5"
                >
                  <span>{story.title}</span>
                  <span className="text-xs text-[#D9A55B]">{story.date}</span>
                </button>
              ))}
            </div>
          </div>

          <p className="border-t border-white/10 pt-3 text-xs text-[#A3C4C7]/75">
            {BRAND_INFO.helpText}{' '}
            <button
              type="button"
              onClick={() => go('/contact')}
              className="text-[#D9A55B] underline"
            >
              Contact Us
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};
