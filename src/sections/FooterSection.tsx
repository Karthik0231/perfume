import React, { useRef, useState } from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { gsap, useGSAP } from '@/lib/animations/gsapConfig';
import { BRAND_INFO } from '@/data/brand';
import { orderService } from '@/services/orderService';
import { useTransitionNavigate } from '@/hooks/useTransitionNavigate';
import { useAuthStore } from '@/store/useAuthStore';
import { useCartStore } from '@/store/useCartStore';
import { Magnetic } from '@/components/Magnetic';
import { Wordmark3D } from '@/components/Wordmark3D';
import { AsyncActionContent } from '@/components/transitions/BrandLoader';

export const FooterSection: React.FC = () => {
  const footerRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const navigate = useTransitionNavigate();
  const openAuth = useAuthStore((s) => s.openAuth);
  const openCart = useCartStore((s) => s.openCart);

  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [msg, setMsg] = useState('');

  useGSAP(
    () => {
      const wm = wordmarkRef.current;
      if (!wm) return;
      gsap.fromTo(
        wm,
        { yPercent: 25, opacity: 0.25 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: wm, start: 'top 95%', once: true },
        }
      );
    },
    { scope: footerRef }
  );

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      await orderService.subscribeNewsletter(email);
      setStatus('success');
      setMsg('Subscribed to Kundaroma updates.');
      setEmail('');
    } catch (err) {
      setStatus('error');
      setMsg((err as Error).message);
    }
  };

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden border-t border-black/10 bg-[#EFE6D6] px-6 pb-10 pt-20 text-[#050B14] dark:border-white/10 dark:bg-[#050B14] dark:text-[#F6F1E7] sm:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid items-end gap-8 border-b border-black/10 pb-14 dark:border-white/10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs uppercase tracking-[0.28em] text-[#AD772E] dark:text-[#D9A55B]">
              Newsletter
            </p>
            <h2 className="font-editorial fluid-h2 mt-2">{BRAND_INFO.newsletterTitle}</h2>
            <p className="mt-2 text-sm text-[#0E3A47] dark:text-[#A3C4C7]">
              {BRAND_INFO.newsletterSubtitle}
            </p>
          </div>

          <form onSubmit={handleSignup} className="lg:col-span-6">
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Newsletter email address"
                className="flex-1 rounded-full border border-black/15 bg-white/70 px-6 py-3.5 text-sm text-[#050B14] placeholder:text-[#050B14]/45 focus:border-[#AD772E] focus:outline-none dark:border-white/20 dark:bg-white/[0.04] dark:text-[#F6F1E7] dark:placeholder:text-white/40 dark:focus:border-[#D9A55B]"
              />
              <Magnetic>
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#050B14] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F6F1E7] dark:bg-[#D9A55B] dark:text-[#050B14]"
                >
                  <AsyncActionContent
                    state={status === 'loading' ? 'loading' : status === 'success' ? 'success' : 'idle'}
                    idleLabel="Sign Up"
                  />
                  {status === 'idle' && <ArrowRight className="h-3.5 w-3.5" />}
                </button>
              </Magnetic>
            </div>
            {msg && (
              <p
                className={`mt-2 text-xs ${
                  status === 'error'
                    ? 'text-red-700 dark:text-red-300'
                    : 'text-[#0E3A47] dark:text-[#A3C4C7]'
                }`}
              >
                {msg}
              </p>
            )}
          </form>
        </div>

        <div className="grid gap-10 py-14 text-sm sm:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.24em] text-[#AD772E] dark:text-[#D9A55B]">
              Contact
            </p>
            <p className="max-w-md leading-relaxed text-[#050B14]/80 dark:text-[#E9DCC6]/80">
              {BRAND_INFO.address}
            </p>
            <p>
              <a href={`mailto:${BRAND_INFO.email}`} className="link-underline">
                {BRAND_INFO.email}
              </a>
            </p>
            <p className="text-[#0E3A47] dark:text-[#A3C4C7]">Hours: {BRAND_INFO.hours}</p>
          </div>

          <div className="space-y-2.5 lg:col-span-2">
            <p className="text-xs uppercase tracking-[0.24em] text-[#AD772E] dark:text-[#D9A55B]">
              About
            </p>
            <ul className="space-y-2 text-[#050B14]/80 dark:text-[#E9DCC6]/80">
              <li>
                <button type="button" onClick={(e) => navigate('/about', { event: e })} className="link-underline">
                  About Us
                </button>
              </li>
              <li>
                <button type="button" onClick={(e) => navigate('/privacy', { event: e })} className="link-underline">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button type="button" onClick={(e) => navigate('/terms', { event: e })} className="link-underline">
                  Terms &amp; Conditions
                </button>
              </li>
              <li>
                <button type="button" onClick={(e) => navigate('/contact', { event: e })} className="link-underline">
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5 lg:col-span-2">
            <p className="text-xs uppercase tracking-[0.24em] text-[#AD772E] dark:text-[#D9A55B]">
              My Account
            </p>
            <ul className="space-y-2 text-[#050B14]/80 dark:text-[#E9DCC6]/80">
              <li>
                <button type="button" onClick={() => openAuth('login')} className="link-underline">
                  Sign In
                </button>
              </li>
              <li>
                <button type="button" onClick={openCart} className="link-underline">
                  View Cart
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={(e) => navigate('/track-order', { event: e })}
                  className="link-underline"
                >
                  Track My Order
                </button>
              </li>
              <li>
                <button type="button" onClick={(e) => navigate('/blog', { event: e })} className="link-underline">
                  Fragrance Blog
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3 lg:col-span-3">
            <p className="text-xs uppercase tracking-[0.24em] text-[#AD772E] dark:text-[#D9A55B]">
              Payments
            </p>
            <p className="text-[#050B14]/85 dark:text-[#E9DCC6]/85">{BRAND_INFO.paymentsText}</p>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#AD772E]/35 bg-[#DCE8EA]/70 px-4 py-2 text-xs text-[#050B14] dark:border-[#D9A55B]/35 dark:bg-[#0E3A47]/30 dark:text-[#E9DCC6]">
              <ShieldCheck className="h-4 w-4 text-[#AD772E] dark:text-[#D9A55B]" />
              <span>{BRAND_INFO.paymentsBadge}</span>
            </div>
          </div>
        </div>

        <div
          ref={wordmarkRef}
          className="flex flex-col items-center overflow-hidden border-t border-black/10 pt-10 text-center dark:border-white/10"
        >
          <img
            src={BRAND_INFO.logoFull}
            alt="Kundaroma by Sushmitha Saligrama"
            width={321}
            height={92}
            loading="lazy"
            decoding="async"
            className="logo-adaptive mb-6 h-12 w-auto object-contain opacity-90 sm:h-16"
          />
          <Wordmark3D variant="footer" />
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 text-xs text-[#0E3A47]/80 dark:text-[#A3C4C7]/70 sm:flex-row">
          <span>{BRAND_INFO.copyright}</span>
          <span>{BRAND_INFO.credit}</span>
        </div>
      </div>
    </footer>
  );
};
