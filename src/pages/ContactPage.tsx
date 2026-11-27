import React, { useState } from 'react';
import { Clock, Mail, MapPin } from 'lucide-react';
import { BRAND_INFO } from '@/data/brand';
import { SEO_DEFAULTS, SITE_URL } from '@/lib/seo/siteConfig';
import { Seo } from '@/components/Seo';
import { orderService } from '@/services/orderService';
import { SplitReveal } from '@/components/SplitReveal';
import { Magnetic } from '@/components/Magnetic';

const ContactPage: React.FC = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback('');
    try {
      await orderService.submitContact(form);
      setFeedback('Thank you. Your message has been sent to our Kundaroma experts.');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setFeedback((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  const inputCls =
    'rounded-xl border border-black/15 bg-black/[0.03] px-4 py-3.5 text-sm outline-none focus:border-[#AD772E] dark:border-white/15 dark:bg-white/5 dark:focus:border-[#D9A55B]';

  return (
    <>
      <Seo
        title="Contact Us | Kundaroma"
        description={`${BRAND_INFO.helpText} Head Office in Udupi, Karnataka.`}
        path="/contact"
        image={SEO_DEFAULTS.defaultOgImage}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: 'Contact Kundaroma',
          url: `${SITE_URL}/contact`,
        }}
      />

      <section className="min-h-screen bg-[#F6F1E7] px-6 pb-24 pt-36 text-[#050B14] dark:bg-[#050B14] dark:text-[#F6F1E7] sm:px-12">
        <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.3em] text-[#AD772E] dark:text-[#D9A55B]">
              GET IN TOUCH
            </p>
            <SplitReveal as="h1" className="font-editorial fluid-h1 mt-4">
              Contact Us
            </SplitReveal>
            <p className="mt-4 text-base opacity-80">
              Visit one of our agency locations or contact us today.
            </p>

            <div className="mt-10 space-y-6 border-t border-black/10 pt-8 text-sm opacity-85 dark:border-white/10">
              <div className="flex gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#AD772E] dark:text-[#D9A55B]" />
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#0E3A47] dark:text-[#A3C4C7]">
                    Head Office
                  </p>
                  <p className="mt-1 leading-relaxed">{BRAND_INFO.address}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#AD772E] dark:text-[#D9A55B]" />
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#0E3A47] dark:text-[#A3C4C7]">
                    Email
                  </p>
                  <a href={`mailto:${BRAND_INFO.email}`} className="link-underline mt-1">
                    {BRAND_INFO.email}
                  </a>
                </div>
              </div>
              <div className="flex gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#AD772E] dark:text-[#D9A55B]" />
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#0E3A47] dark:text-[#A3C4C7]">
                    Hours
                  </p>
                  <p className="mt-1">{BRAND_INFO.hours}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[2.5rem] border border-black/10 bg-black/[0.03] p-8 dark:border-white/10 dark:bg-white/[0.03] sm:p-10">
              <p className="text-xs uppercase tracking-[0.26em] text-[#AD772E] dark:text-[#D9A55B]">
                LEAVE A MESSAGE
              </p>
              <h2 className="font-editorial mt-2 text-3xl">We love to hear from you</h2>

              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={inputCls}
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <input
                  type="text"
                  placeholder="Subject"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className={`w-full ${inputCls}`}
                />
                <textarea
                  required
                  rows={5}
                  placeholder="Your Message"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className={`w-full ${inputCls}`}
                />
                {feedback && <p className="text-xs text-[#0E3A47] dark:text-[#A3C4C7]">{feedback}</p>}
                <Magnetic>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="rounded-full bg-[#050B14] px-9 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#F6F1E7] dark:bg-[#D9A55B] dark:text-[#050B14]"
                  >
                    {submitting ? 'Sending...' : 'Submit'}
                  </button>
                </Magnetic>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactPage;
