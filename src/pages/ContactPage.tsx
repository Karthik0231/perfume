import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Clock, Mail, MapPin } from 'lucide-react';
import { BRAND_INFO } from '@/data/brand';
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

  return (
    <>
      <Helmet>
        <title>Contact Us | Kundaroma</title>
        <meta name="description" content={BRAND_INFO.helpText} />
      </Helmet>

      <section className="min-h-screen bg-[#050B14] px-6 pb-24 pt-36 text-[#F6F1E7] sm:px-12">
        <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.3em] text-[#D9A55B]">GET IN TOUCH</p>
            <SplitReveal as="h1" className="font-editorial fluid-h1 mt-4">
              Contact Us
            </SplitReveal>
            <p className="mt-4 text-base text-[#E9DCC6]/80">
              Visit one of our agency locations or contact us today.
            </p>

            <div className="mt-10 space-y-6 border-t border-white/10 pt-8 text-sm text-[#E9DCC6]/85">
              <div className="flex gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#D9A55B]" />
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#A3C4C7]">Head Office</p>
                  <p className="mt-1 leading-relaxed">{BRAND_INFO.address}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#D9A55B]" />
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#A3C4C7]">Email</p>
                  <a href={`mailto:${BRAND_INFO.email}`} className="link-underline mt-1">
                    {BRAND_INFO.email}
                  </a>
                </div>
              </div>
              <div className="flex gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#D9A55B]" />
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#A3C4C7]">Hours</p>
                  <p className="mt-1">{BRAND_INFO.hours}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[2.5rem] border border-white/10 bg-white/[0.03] p-8 sm:p-10">
              <p className="text-xs uppercase tracking-[0.26em] text-[#D9A55B]">LEAVE A MESSAGE</p>
              <h2 className="font-editorial mt-2 text-3xl">We love to hear from you</h2>

              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="rounded-xl border border-white/15 bg-white/5 px-4 py-3.5 text-sm outline-none focus:border-[#D9A55B]"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="rounded-xl border border-white/15 bg-white/5 px-4 py-3.5 text-sm outline-none focus:border-[#D9A55B]"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Subject"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3.5 text-sm outline-none focus:border-[#D9A55B]"
                />
                <textarea
                  required
                  rows={5}
                  placeholder="Your Message"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3.5 text-sm outline-none focus:border-[#D9A55B]"
                />
                {feedback && <p className="text-xs text-[#A3C4C7]">{feedback}</p>}
                <Magnetic>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="rounded-full bg-[#D9A55B] px-9 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#050B14]"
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
