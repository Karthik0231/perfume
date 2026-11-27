import React from 'react';
import { BRAND_INFO, KADAL_PRODUCT } from '@/data/brand';
import { SEO_DEFAULTS, SITE_URL } from '@/lib/seo/siteConfig';
import { Seo } from '@/components/Seo';
import { HeroScene } from '@/sections/HeroScene';
import { StorySection } from '@/sections/StorySection';
import { NotesJourneySection } from '@/sections/NotesJourneySection';
import { ProductShowcaseSection } from '@/sections/ProductShowcaseSection';
import { FounderSection } from '@/sections/FounderSection';

const HomePage: React.FC = () => {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Kundaroma',
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/assets/logo-full.png`,
    founder: {
      '@type': 'Person',
      name: BRAND_INFO.founder,
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Door No.3-89,20,Aradhana, V4 Sujivana Layout, Perupade, Pade Alevoor',
      addressLocality: 'Udupi',
      addressRegion: 'Karnataka',
      postalCode: '574118',
      addressCountry: 'IN',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      email: BRAND_INFO.email,
      contactType: 'customer support',
    },
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Kundaroma',
    url: `${SITE_URL}/`,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_URL}/shop`,
    },
  };

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: KADAL_PRODUCT.subtitle,
    image: [SEO_DEFAULTS.defaultOgImage, SEO_DEFAULTS.bottleImage],
    brand: { '@type': 'Brand', name: KADAL_PRODUCT.brand },
    description: `${KADAL_PRODUCT.description} ${KADAL_PRODUCT.whatItSmellsLike}`,
    offers: {
      '@type': 'Offer',
      url: `${SITE_URL}/buy-now/kadal`,
      priceCurrency: 'INR',
      price: KADAL_PRODUCT.price,
      availability: 'https://schema.org/InStock',
    },
  };

  return (
    <>
      <Seo
        title={BRAND_INFO.title}
        description={SEO_DEFAULTS.description}
        path="/"
        image={SEO_DEFAULTS.defaultOgImage}
        jsonLd={[organizationSchema, websiteSchema, productSchema]}
      />

      <HeroScene />
      <StorySection />
      <NotesJourneySection />
      <ProductShowcaseSection />
      <FounderSection />
    </>
  );
};

export default HomePage;
