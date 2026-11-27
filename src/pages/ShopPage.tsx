import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import { BRAND_INFO, PRODUCTS } from '@/data/brand';
import { SEO_DEFAULTS, SITE_URL } from '@/lib/seo/siteConfig';
import { Seo } from '@/components/Seo';
import { SplitReveal } from '@/components/SplitReveal';
import { Magnetic } from '@/components/Magnetic';
import { useCartStore } from '@/store/useCartStore';
import { useTransitionNavigate } from '@/hooks/useTransitionNavigate';

const ShopPage: React.FC = () => {
  const addItem = useCartStore((s) => s.addItem);
  const navigate = useTransitionNavigate();
  const [query, setQuery] = useState('');
  const [noteFilter, setNoteFilter] = useState<'all' | 'top' | 'middle' | 'base'>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const notesPool =
        noteFilter === 'all'
          ? [...p.notes.top, ...p.notes.middle, ...p.notes.base]
          : p.notes[noteFilter];
      if (!q) return true;
      return `${p.name} ${p.subtitle} ${p.description} ${notesPool.join(' ')}`
        .toLowerCase()
        .includes(q);
    });
  }, [query, noteFilter]);

  return (
    <>
      <Seo
        title="Shop Perfumes & Attars | Kundaroma"
        description="Shop Kundaroma luxury coastal fragrances. Explore Kadal Eau De Perfum 50ml crafted by Sushmitha Saligrama."
        path="/shop"
        image={SEO_DEFAULTS.defaultOgImage}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Shop Perfumes & Attars | Kundaroma',
          url: `${SITE_URL}/shop`,
        }}
      />

      <section className="relative min-h-[100svh] bg-[#F6F1E7] px-5 pb-24 pt-32 text-[#050B14] dark:bg-[#050B14] dark:text-[#F6F1E7] sm:px-12 sm:pt-36">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.3em] text-[#AD772E] dark:text-[#D9A55B]">
            {BRAND_INFO.tagline}
          </p>
          <SplitReveal as="h1" className="font-editorial fluid-h1 mt-4">
            {BRAND_INFO.shopBannerTitle}{' '}
            <span className="italic text-[#AD772E] dark:text-[#D9A55B]">
              {BRAND_INFO.shopBannerSub}
            </span>
          </SplitReveal>

          <div className="mt-10 flex flex-col justify-between gap-4 border-y border-black/10 py-5 dark:border-white/10 sm:flex-row sm:items-center">
            <div className="flex flex-wrap gap-2">
              {(['all', 'top', 'middle', 'base'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setNoteFilter(tab)}
                  className={`min-h-[44px] rounded-full px-5 text-xs uppercase tracking-[0.18em] transition-colors ${
                    noteFilter === tab
                      ? 'bg-[#050B14] font-semibold text-[#F6F1E7] dark:bg-[#D9A55B] dark:text-[#050B14]'
                      : 'border border-black/15 text-[#050B14]/75 hover:border-[#AD772E] dark:border-white/15 dark:text-[#E9DCC6]/80 dark:hover:border-[#D9A55B]/50'
                  }`}
                >
                  {tab === 'all' ? 'All Scents' : `${tab} Notes`}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:max-w-xs">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0E3A47] dark:text-[#A3C4C7]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search notes, name..."
                aria-label="Filter perfumes"
                className="min-h-[44px] w-full rounded-full border border-black/15 bg-black/[0.03] pl-11 pr-4 text-sm placeholder:text-[#050B14]/40 focus:border-[#AD772E] focus:outline-none dark:border-white/15 dark:bg-white/[0.04] dark:placeholder:text-white/40 dark:focus:border-[#D9A55B]"
              />
            </div>
          </div>

          <div className="mt-14 space-y-16">
            {filtered.length === 0 ? (
              <p className="text-sm text-[#0E3A47] dark:text-[#A3C4C7]">
                No fragrances matched your filter.
              </p>
            ) : (
              filtered.map((product) => (
                <article key={product.slug} className="grid items-center gap-10 lg:grid-cols-12">
                  <div
                    onClick={(e) => {
                      const img = e.currentTarget.querySelector('img');
                      navigate(`/buy-now/${product.slug}`, {
                        event: e,
                        productEl: img,
                        productImage: product.image,
                      });
                    }}
                    data-cursor="View"
                    className="relative flex cursor-pointer items-center justify-center rounded-[2.25rem] bg-gradient-to-b from-[#DCE8EA]/70 to-[#EFE5D4]/60 p-8 dark:from-[#0E3A47]/35 dark:to-[#050B14] lg:col-span-5"
                  >
                    <img
                      src={product.image}
                      srcSet={product.srcSet}
                      sizes="(max-width: 640px) 70vw, 320px"
                      alt={product.subtitle}
                      width={896}
                      height={1200}
                      className="h-[320px] w-auto object-contain transition-transform duration-700 hover:scale-105 sm:h-[400px]"
                    />
                  </div>

                  <div className="lg:col-span-7">
                    <div className="flex items-center gap-3">
                      <span className="rounded-full border border-[#AD772E]/45 bg-[#AD772E]/10 px-3.5 py-1 text-[11px] uppercase tracking-[0.2em] text-[#AD772E] dark:border-[#D9A55B]/45 dark:bg-[#D9A55B]/10 dark:text-[#D9A55B]">
                        {product.discountLabel}
                      </span>
                      <span className="text-xs uppercase tracking-[0.2em] text-[#0E3A47] dark:text-[#A3C4C7]">
                        In Stock · {product.weight}
                      </span>
                    </div>

                    <h2 className="font-editorial fluid-h2 mt-3">{product.name}</h2>
                    <p className="mt-1 text-sm text-[#0E3A47] dark:text-[#A3C4C7]">
                      {product.subtitle}
                    </p>
                    <p className="mt-4 max-w-xl text-base leading-relaxed opacity-85">
                      {product.whatItSmellsLike}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {(noteFilter === 'all'
                        ? [...product.notes.top, ...product.notes.middle, ...product.notes.base]
                        : product.notes[noteFilter]
                      ).map((note) => (
                        <span
                          key={note}
                          className="rounded-full border border-black/15 px-3 py-1 text-xs opacity-80 dark:border-white/15"
                        >
                          {note}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-4">
                      <span className="font-editorial text-4xl text-[#AD772E] dark:text-[#D9A55B]">
                        {product.currency} {product.price}
                      </span>
                      <span className="text-base opacity-40 line-through">
                        {product.currency} {product.originalPrice}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#0E3A47] dark:text-[#A3C4C7]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#AD772E] dark:bg-[#D9A55B]" />{' '}
                        Cruelty Free
                      </span>
                    </div>

                    <div className="mt-7 flex flex-wrap gap-3.5">
                      <Magnetic>
                        <button
                          type="button"
                          onClick={() => addItem(product, 1)}
                          className="min-h-[46px] rounded-full bg-[#050B14] px-8 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#F6F1E7] dark:bg-[#D9A55B] dark:text-[#050B14]"
                        >
                          Add to Cart
                        </button>
                      </Magnetic>
                      <Magnetic>
                        <button
                          type="button"
                          onClick={(e) =>
                            navigate(`/buy-now/${product.slug}`, { event: e })
                          }
                          className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-black/25 px-7 py-3 text-xs uppercase tracking-[0.22em] hover:border-[#AD772E] dark:border-[#E9DCC6]/35 dark:hover:border-[#D9A55B]"
                        >
                          View Details <ArrowUpRight className="h-4 w-4 text-[#AD772E] dark:text-[#D9A55B]" />
                        </button>
                      </Magnetic>
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default ShopPage;
