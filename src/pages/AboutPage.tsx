import React from 'react';
import { Instagram } from 'lucide-react';
import { ABOUT_ART_COPY, BRAND_INFO, STORY_COPY } from '@/data/brand';
import { SEO_DEFAULTS, SITE_URL } from '@/lib/seo/siteConfig';
import { Seo } from '@/components/Seo';
import { SplitReveal } from '@/components/SplitReveal';
import { ParallaxImage } from '@/components/ParallaxImage';
import { Magnetic } from '@/components/Magnetic';

const AboutPage: React.FC = () => {
  return (
    <>
      <Seo
        title="About Us – The Story Behind the Scent | Kundaroma"
        description={STORY_COPY.lead}
        path="/about"
        image={SEO_DEFAULTS.founderOgImage}
        imageAlt="Sushmitha Saligrama — Founder of Kundaroma"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: 'About Kundaroma & Sushmitha Saligrama',
          url: `${SITE_URL}/about`,
          mainEntity: {
            '@type': 'Person',
            name: BRAND_INFO.founder,
            worksFor: { '@type': 'Organization', name: 'Kundaroma' },
          },
        }}
      />

      <article className="min-h-[100svh] bg-[#F6F1E7] px-6 pb-24 pt-32 text-[#050B14] dark:bg-[#050B14] dark:text-[#F6F1E7] sm:px-12 sm:pt-36">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs uppercase tracking-[0.3em] text-[#AD772E] dark:text-[#D9A55B]">
            About Us · {BRAND_INFO.founder}
          </p>
          <SplitReveal as="h1" className="font-editorial fluid-h1 mt-4">
            {STORY_COPY.heading}
          </SplitReveal>

          <p className="font-editorial mt-8 max-w-4xl text-3xl font-light leading-snug text-[#0E3A47] dark:text-[#E9DCC6] sm:text-5xl">
            {STORY_COPY.lead}
          </p>

          <div className="mt-14 grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <ParallaxImage
                src={BRAND_INFO.founderStudio}
                alt={`${BRAND_INFO.founder} — Kundaroma`}
                aspect="aspect-[4/3]"
                className="rounded-[2.5rem]"
              />
            </div>
            <div className="space-y-6 text-base leading-relaxed opacity-85 lg:col-span-6">
              {STORY_COPY.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
              <Magnetic>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#AD772E]/50 px-6 py-3 text-xs uppercase tracking-[0.22em] text-[#AD772E] hover:bg-[#AD772E] hover:text-[#F6F1E7] dark:border-[#D9A55B]/45 dark:text-[#D9A55B] dark:hover:bg-[#D9A55B] dark:hover:text-[#050B14]"
                >
                  <Instagram className="h-4 w-4" /> Follow {BRAND_INFO.founder}
                </a>
              </Magnetic>
            </div>
          </div>

          <div className="mt-24 grid items-center gap-12 border-t border-black/10 pt-20 dark:border-white/10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <p className="text-xs uppercase tracking-[0.3em] text-[#AD772E] dark:text-[#D9A55B]">
                Craft
              </p>
              <SplitReveal as="h2" className="font-editorial fluid-h2">
                {ABOUT_ART_COPY.heading}
              </SplitReveal>
              {ABOUT_ART_COPY.paragraphs.map((p, idx) => (
                <p key={idx} className="text-base leading-relaxed opacity-85">
                  {p}
                </p>
              ))}
              <p className="font-editorial text-2xl italic text-[#AD772E] dark:text-[#D9A55B]">
                {BRAND_INFO.chemistryLine}
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
              <ParallaxImage
                src={BRAND_INFO.founderSareeEditorial}
                alt={`${BRAND_INFO.founder} in silk saree`}
                aspect="aspect-[4/3]"
                className="rounded-[2rem]"
              />
              <ParallaxImage
                src={BRAND_INFO.founderCasualEditorial}
                alt={`${BRAND_INFO.founder} in studio`}
                aspect="aspect-[4/3]"
                className="rounded-[2rem]"
              />
            </div>
          </div>
        </div>
      </article>
    </>
  );
};

export default AboutPage;
