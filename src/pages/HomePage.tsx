import React from 'react';
import { Helmet } from 'react-helmet-async';
import { BRAND_INFO, KADAL_PRODUCT } from '@/data/brand';
import { HeroScene } from '@/sections/HeroScene';
import { StorySection } from '@/sections/StorySection';
import { NotesJourneySection } from '@/sections/NotesJourneySection';
import { ProductShowcaseSection } from '@/sections/ProductShowcaseSection';
import { BestForSection } from '@/sections/BestForSection';
import { FounderSection } from '@/sections/FounderSection';

const HomePage: React.FC = () => {
  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: KADAL_PRODUCT.subtitle,
    brand: { '@type': 'Brand', name: KADAL_PRODUCT.brand },
    description: `${KADAL_PRODUCT.description} ${KADAL_PRODUCT.whatItSmellsLike}`,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: KADAL_PRODUCT.price,
      availability: 'https://schema.org/InStock',
    },
  };

  return (
    <>
      <Helmet>
        <title>{BRAND_INFO.title}</title>
        <meta
          name="description"
          content="We capture emotions in a bottle, transforming the soul of the coast into fragrances that linger beyond the senses. Shop Kadal Eau De Perfum 50ml."
        />
        <meta property="og:title" content={BRAND_INFO.title} />
        <meta property="og:description" content={KADAL_PRODUCT.description} />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(productSchema)}</script>
      </Helmet>

      <HeroScene />
      <StorySection />
      <NotesJourneySection />
      <ProductShowcaseSection />
      <BestForSection />
      <FounderSection />
    </>
  );
};

export default HomePage;
