import React, { useEffect, useRef, useState } from 'react';
import { Search, ShoppingBag, User, X } from 'lucide-react';
import { gsap, useGSAP } from '@/lib/animations/gsapConfig';
import { BRAND_INFO } from '@/data/brand';
import { useCartStore } from '@/store/useCartStore';
import { useAuthStore } from '@/store/useAuthStore';
import { useUIStore } from '@/store/useUIStore';
import { useTransitionNavigate } from '@/hooks/useTransitionNavigate';
import { Magnetic } from '@/components/Magnetic';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Products', to: '/shop' },
  { label: 'Kadal', to: '/buy-now/kadal' },
  { label: 'About Us', to: '/about' },
  { label: 'Fragrance Stories', to: '/blog' },
  { label: 'Track Order', to: '/track-order' },
  { label: 'Contact Us', to: '/contact' },
];

export const Navbar: React.FC = () => {
  const navRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  const navigate = useTransitionNavigate();
  const totalCount = useCartStore((s) => s.totalCount());
  const openCart = useCartStore((s) => s.openCart);
  const user = useAuthStore((s) => s.user);
  const openAuth = useAuthStore((s) => s.openAuth);
  const menuOpen = useUIStore((s) => s.menuOpen);
  const setMenuOpen = useUIStore((s) => s.setMenuOpen);
  const setSearchOpen = useUIStore((s) => s.setSearchOpen);
  const preloaderDone = useUIStore((s) => s.preloaderDone);

  useEffect(() => {
    const onScroll = () => {
      if (menuOpen) return;
      const y = window.scrollY;
      if (y > 120 && y > lastY.current + 6) {
        setHidden(true);
      } else if (y < lastY.current - 6 || y < 80) {
        setHidden(false);
      }
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [menuOpen]);

  useGSAP(
    () => {
      const overlay = overlayRef.current;
      if (!overlay) return;
      const items = overlay.querySelectorAll('.overlay-link');
      if (menuOpen) {
        gsap.set(overlay, { display: 'flex', pointerEvents: 'auto' });
        gsap.fromTo(
          overlay,
          { clipPath: 'inset(0% 0% 100% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.62, ease: 'power4.inOut' }
        );
        gsap.fromTo(
          items,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.055, duration: 0.6, delay: 0.2, ease: 'power3.out' }
        );
      } else {
        gsap.to(overlay, {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 0.42,
          ease: 'power3.inOut',
          onComplete: () => {
            gsap.set(overlay, { display: 'none', pointerEvents: 'none' });
          },
        });
      }
    },
    { dependencies: [menuOpen] }
  );

  return (
    <>
      <header
        ref={navRef}
        className={`fixed left-0 right-0 top-0 z-50 px-3 py-3 transition-transform duration-500 sm:px-8 sm:py-4 ${
          hidden || !preloaderDone ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        <div className="glass-ui mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 py-2 sm:px-7 sm:py-2.5">
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => navigate('/')}
              aria-label="Kundaroma Home"
              className="flex min-h-[44px] items-center text-left focus:outline-none"
            >
              <img
                src={BRAND_INFO.logoFull}
                alt="Kundaroma by Sushmitha Saligrama"
                width={321}
                height={92}
                className="h-8 w-auto object-contain sm:h-10"
              />
            </button>

            <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="link-underline text-xs uppercase tracking-[0.2em] text-[#E9DCC6]/80 hover:text-[#F6F1E7]"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => navigate('/about')}
                className="link-underline text-xs uppercase tracking-[0.2em] text-[#E9DCC6]/80 hover:text-[#F6F1E7]"
              >
                About Us
              </button>
              <button
                type="button"
                onClick={() => navigate('/shop')}
                className="link-underline text-xs uppercase tracking-[0.2em] text-[#E9DCC6]/80 hover:text-[#F6F1E7]"
              >
                Products
              </button>
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="link-underline text-xs uppercase tracking-[0.2em] text-[#E9DCC6]/80 hover:text-[#F6F1E7]"
              >
                Contact Us
              </button>
            </nav>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search perfumes, brands, notes and collections"
              className="flex h-11 w-11 items-center justify-center rounded-full text-[#E9DCC6]/85 transition-colors hover:bg-white/10 hover:text-[#F6F1E7]"
            >
              <Search className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => openAuth('login')}
              aria-label={user ? `Account: ${user.name}` : 'Login or Register'}
              className="flex h-11 items-center gap-2 rounded-full px-3 text-xs uppercase tracking-[0.16em] text-[#E9DCC6]/85 transition-colors hover:bg-white/10 hover:text-[#F6F1E7]"
            >
              <User className="h-4 w-4" />
              <span className="hidden sm:inline">{user ? user.name.split(' ')[0] : 'Sign In'}</span>
            </button>

            <Magnetic>
              <button
                type="button"
                onClick={openCart}
                aria-label={`Open cart, ${totalCount} items`}
                className="relative flex h-11 items-center gap-2 rounded-full border border-[#E9DCC6]/20 bg-[#0E3A47]/60 px-4 text-xs uppercase tracking-[0.16em] text-[#F6F1E7] transition-colors hover:border-[#D9A55B]/60"
              >
                <ShoppingBag className="h-4 w-4 text-[#D9A55B]" />
                <span className="tabular-nums">{totalCount}</span>
              </button>
            </Magnetic>

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Close menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="ml-0.5 flex h-11 items-center gap-2 rounded-full border border-[#E9DCC6]/20 px-4 text-xs uppercase tracking-[0.2em] text-[#F6F1E7] transition-colors hover:border-[#D9A55B]"
            >
              <span>{menuOpen ? 'Close' : 'Menu'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen mobile/desktop editorial menu overlay */}
      <div
        ref={overlayRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className="fixed inset-0 z-50 hidden flex-col justify-between bg-[#050B14]/98 px-6 py-7 backdrop-blur-2xl sm:px-14 sm:py-12"
      >
        <div className="flex items-center justify-between">
          <img
            src={BRAND_INFO.logoFull}
            alt={BRAND_INFO.name}
            width={321}
            height={92}
            className="h-9 w-auto object-contain sm:h-11"
          />
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation menu"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E9DCC6]/25 text-[#F6F1E7] transition-colors hover:border-[#D9A55B] hover:text-[#D9A55B]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="my-auto grid gap-2 sm:gap-4" aria-label="Full screen menu">
          {NAV_LINKS.map((item, idx) => (
            <div key={item.to} className="overlay-link overflow-hidden">
              <button
                type="button"
                onClick={() => navigate(item.to)}
                className="group flex min-h-[48px] items-baseline gap-4 text-left"
              >
                <span className="text-xs font-medium tabular-nums tracking-[0.22em] text-[#D9A55B]">
                  0{idx + 1}
                </span>
                <span className="font-editorial text-4xl font-light tracking-tight text-[#F6F1E7] transition-transform duration-500 group-hover:translate-x-3 group-hover:italic group-hover:text-[#D9A55B] sm:text-6xl">
                  {item.label}
                </span>
              </button>
            </div>
          ))}
        </nav>

        <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#E9DCC6]/70 sm:flex-row sm:items-center">
          <p>{BRAND_INFO.helpText}</p>
          <div className="flex flex-wrap gap-6">
            <a href={`mailto:${BRAND_INFO.email}`} className="link-underline text-[#F6F1E7]">
              {BRAND_INFO.email}
            </a>
            <span>{BRAND_INFO.hours}</span>
          </div>
        </div>
      </div>
    </>
  );
};
