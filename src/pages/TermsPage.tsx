import React from 'react';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft } from 'lucide-react';
import { TERMS_SECTIONS } from '@/data/brand';
import { useTransitionNavigate } from '@/hooks/useTransitionNavigate';
import { SplitReveal } from '@/components/SplitReveal';

const TermsPage: React.FC = () => {
  const navigate = useTransitionNavigate();

  return (
    <>
      <Helmet>
        <title>Terms &amp; Conditions | Kundaroma</title>
        <meta name="description" content="Kundaroma Terms and Conditions — Last Updated: April 2026." />
      </Helmet>

      <article className="min-h-screen bg-[#050B14] px-6 pb-24 pt-36 text-[#F6F1E7] sm:px-12">
        <div className="mx-auto max-w-4xl">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#A3C4C7] hover:text-[#D9A55B]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back
          </button>

          <SplitReveal as="h1" className="font-editorial fluid-h1 mt-6">
            Terms &amp; Conditions
          </SplitReveal>
          <p className="mt-2 text-xs uppercase tracking-[0.25em] text-[#D9A55B]">
            Last Updated: April 2026
          </p>

          <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
            {TERMS_SECTIONS.map((sec) => (
              <section key={sec.num} className="grid gap-4 py-8 sm:grid-cols-12">
                <span className="font-editorial text-2xl text-[#D9A55B] sm:col-span-2">
                  {sec.num}
                </span>
                <div className="sm:col-span-10">
                  <h2 className="font-editorial text-2xl text-[#F6F1E7]">{sec.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#E9DCC6]/80">{sec.body}</p>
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
