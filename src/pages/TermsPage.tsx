import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { TERMS_SECTIONS } from '@/data/brand';
import { SEO_DEFAULTS } from '@/lib/seo/siteConfig';
import { Seo } from '@/components/Seo';
import { useTransitionNavigate } from '@/hooks/useTransitionNavigate';
import { SplitReveal } from '@/components/SplitReveal';

const TermsPage: React.FC = () => {
  const navigate = useTransitionNavigate();

  return (
    <>
      <Seo
        title="Terms & Conditions | Kundaroma"
        description="Kundaroma Terms and Conditions — Last Updated: April 2026."
        path="/terms"
        image={SEO_DEFAULTS.defaultOgImage}
      />

      <article className="min-h-screen bg-[#F6F1E7] px-6 pb-24 pt-36 text-[#050B14] dark:bg-[#050B14] dark:text-[#F6F1E7] sm:px-12">
        <div className="mx-auto max-w-4xl">
          <button
            type="button"
            onClick={(e) => navigate('/', { event: e })}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#0E3A47] hover:text-[#AD772E] dark:text-[#A3C4C7] dark:hover:text-[#D9A55B]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back
          </button>

          <SplitReveal as="h1" className="font-editorial fluid-h1 mt-6">
            Terms &amp; Conditions
          </SplitReveal>
          <p className="mt-2 text-xs uppercase tracking-[0.25em] text-[#AD772E] dark:text-[#D9A55B]">
            Last Updated: April 2026
          </p>

          <div className="mt-12 divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10">
            {TERMS_SECTIONS.map((sec) => (
              <section key={sec.num} className="grid gap-4 py-8 sm:grid-cols-12">
                <span className="font-editorial text-2xl text-[#AD772E] dark:text-[#D9A55B] sm:col-span-2">
                  {sec.num}
                </span>
                <div className="sm:col-span-10">
                  <h2 className="font-editorial text-2xl">{sec.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed opacity-80">{sec.body}</p>
                </div>
              </section>
            ))}
          </div>
        </div>
      </article>
    </>
  );
};

export default TermsPage;
