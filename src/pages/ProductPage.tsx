import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Check, Minus, Plus } from 'lucide-react';
import { KADAL_PRODUCT, PRODUCTS } from '@/data/brand';
import { SEO_DEFAULTS, SITE_URL } from '@/lib/seo/siteConfig';
import { Seo } from '@/components/Seo';
import { useCartStore } from '@/store/useCartStore';
import { SplitReveal } from '@/components/SplitReveal';
import { Magnetic } from '@/components/Magnetic';

const ProductPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = PRODUCTS.find((p) => p.slug === slug) || KADAL_PRODUCT;

  const [selectedImage, setSelectedImage] = useState(product.gallery[0]);
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((s) => s.addItem);

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.subtitle,
      image: [SEO_DEFAULTS.defaultOgImage, SEO_DEFAULTS.bottleImage],
      brand: { '@type': 'Brand', name: product.brand },
      description: `${product.description} ${product.whatItSmellsLike}`,
      offers: {
        '@type': 'Offer',
        url: `${SITE_URL}/buy-now/${product.slug}`,
        priceCurrency: 'INR',
        price: product.price,
        availability: 'https://schema.org/InStock',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Shop', item: `${SITE_URL}/shop` },
        {
          '@type': 'ListItem',
          position: 3,
          name: product.name,
          item: `${SITE_URL}/buy-now/${product.slug}`,
        },
      ],
    },
  ];

  return (
    <>
      <Seo
        title={`${product.name} Eau De Perfum 50ml | Kundaroma`}
        description={product.whatItSmellsLike}
        path={`/buy-now/${product.slug}`}
        type="product"
        image={SEO_DEFAULTS.defaultOgImage}
        imageAlt={`${product.subtitle} by Kundaroma`}
        jsonLd={schema}
      />

      <section className="min-h-[100svh] bg-[#F6F1E7] px-5 pb-32 pt-28 text-[#050B14] dark:bg-[#050B14] dark:text-[#F6F1E7] sm:px-12 sm:pb-24 sm:pt-32">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-[2.25rem] bg-gradient-to-b from-[#DCE8EA]/75 to-[#EFE5D4]/65 p-8 dark:from-[#0E3A47]/40 dark:to-[#050B14]">
              <img
                data-shared-bottle
                src={selectedImage}
                alt={product.subtitle}
                className="h-full max-h-[500px] w-full object-contain"
              />
            </div>
            <div className="mt-4 flex gap-3">
              {product.gallery.map((img, i) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setSelectedImage(img)}
                  aria-label={`Select gallery image ${i + 1}`}
                  className={`h-20 w-20 overflow-hidden rounded-2xl border p-1 transition-colors ${
                    selectedImage === img
                      ? 'border-[#AD772E] bg-[#DCE8EA]/60 dark:border-[#D9A55B] dark:bg-[#0E3A47]/40'
                      : 'border-black/10 bg-black/[0.02] dark:border-white/10 dark:bg-white/[0.02]'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} view ${i + 1}`}
                    className="h-full w-full rounded-xl object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs uppercase tracking-[0.28em] text-[#0E3A47] dark:text-[#A3C4C7]">
                {product.brand}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#AD772E]/45 bg-[#AD772E]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#AD772E] dark:border-[#D9A55B]/45 dark:bg-[#D9A55B]/10 dark:text-[#D9A55B]">
                {product.discountLabel}
              </span>
              <span className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.18em] text-[#0E3A47] dark:text-[#A3C4C7]">
                <Check className="h-3.5 w-3.5 text-[#AD772E] dark:text-[#D9A55B]" /> In Stock
              </span>
            </div>

            <SplitReveal as="h1" className="font-editorial fluid-h1 mt-3">
              {product.name}
            </SplitReveal>
            <p className="mt-1 text-sm uppercase tracking-[0.2em] text-[#0E3A47] dark:text-[#A3C4C7]">
              {product.subtitle}
            </p>

            <div className="mt-5 flex items-baseline gap-4">
              <span className="font-editorial text-4xl text-[#AD772E] dark:text-[#D9A55B] sm:text-5xl">
                {product.currency} {product.price}
              </span>
              <span className="text-lg opacity-40 line-through">
                {product.currency} {product.originalPrice}
              </span>
            </div>

            <p className="mt-5 text-base leading-relaxed opacity-90">{product.description}</p>

            <div className="mt-5 space-y-2 border-t border-black/10 pt-5 dark:border-white/10">
              <p className="text-xs uppercase tracking-[0.24em] text-[#AD772E] dark:text-[#D9A55B]">
                What it smells like
              </p>
              <p className="text-sm leading-relaxed opacity-85">{product.whatItSmellsLike}</p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <div className="flex min-h-[46px] items-center rounded-full border border-black/20 px-2 dark:border-white/20">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-10 w-10 items-center justify-center hover:text-[#AD772E] dark:hover:text-[#D9A55B]"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-8 text-center text-sm tabular-nums">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="flex h-10 w-10 items-center justify-center hover:text-[#AD772E] dark:hover:text-[#D9A55B]"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <Magnetic>
                <button
                  type="button"
                  onClick={() => addItem(product, quantity)}
                  className="min-h-[46px] rounded-full border border-[#AD772E] px-7 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#AD772E] hover:bg-[#AD772E] hover:text-[#F6F1E7] dark:border-[#D9A55B] dark:text-[#D9A55B] dark:hover:bg-[#D9A55B] dark:hover:text-[#050B14]"
                >
                  Add to Cart
                </button>
              </Magnetic>

              <Magnetic>
                <button
                  type="button"
                  onClick={() => addItem(product, quantity)}
                  className="min-h-[46px] rounded-full bg-[#050B14] px-8 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#F6F1E7] dark:bg-[#D9A55B] dark:text-[#050B14]"
                >
                  Buy Now
                </button>
              </Magnetic>
            </div>

            <div className="mt-10 space-y-4 border-t border-black/10 pt-8 dark:border-white/10">
              <h2 className="text-xs uppercase tracking-[0.26em] text-[#AD772E] dark:text-[#D9A55B]">
                Fragrance Notes
              </h2>
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#0E3A47] dark:text-[#A3C4C7]">
                    Top Notes
                  </p>
                  <p className="mt-1 text-sm">{product.notes.top.join(' • ')}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#0E3A47] dark:text-[#A3C4C7]">
                    Middle Notes
                  </p>
                  <p className="mt-1 text-sm">{product.notes.middle.join(' • ')}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#0E3A47] dark:text-[#A3C4C7]">
                    Base Notes
                  </p>
                  <p className="mt-1 text-sm">{product.notes.base.join(' • ')}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-6 border-t border-black/10 pt-8 dark:border-white/10 sm:grid-cols-2">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-[#AD772E] dark:text-[#D9A55B]">
                  Best For
                </p>
                <ul className="mt-2 space-y-1.5 text-sm opacity-85">
                  {product.bestFor.map((m) => (
                    <li key={m.label}>• {m.label}</li>
                  ))}
                </ul>
              </div>
              <div className="space-y-2 text-sm opacity-85">
                <p>
                  <span className="text-[#0E3A47] dark:text-[#A3C4C7]">Weight:</span>{' '}
                  {product.weight}
                </p>
                <p>
                  <span className="text-[#0E3A47] dark:text-[#A3C4C7]">Concentration:</span>{' '}
                  {product.concentration}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {product.badges.map((b) => (
                    <span
                      key={b}
                      className="inline-flex items-center gap-2 rounded-full border border-black/15 px-3 py-1 text-xs dark:border-white/15"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#AD772E] dark:bg-[#D9A55B]" />{' '}
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="glass-ui fixed bottom-0 left-0 right-0 z-40 flex items-center justify-between border-t border-black/10 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] dark:border-white/15 lg:hidden">
          <div>
            <p className="font-editorial text-lg leading-none">{product.name}</p>
            <p className="mt-1 text-xs text-[#AD772E] dark:text-[#D9A55B]">
              {product.currency} {product.price}{' '}
              <span className="ml-1 opacity-40 line-through">
                {product.currency} {product.originalPrice}
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={() => addItem(product, quantity)}
            className="min-h-[46px] rounded-full bg-[#050B14] px-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#F6F1E7] dark:bg-[#D9A55B] dark:text-[#050B14]"
          >
            Add to Cart
          </button>
        </div>
      </section>
    </>
  );
};

export default ProductPage;
