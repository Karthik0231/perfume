import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Search, ShoppingBag, User, X } from 'lucide-react';
import { gsap, useGSAP } from '@/lib/animations/gsapConfig';
import { BRAND_INFO, KADAL_PRODUCT } from '@/data/brand';
import { useCartStore } from '@/store/useCartStore';
import { useAuthStore } from '@/store/useAuthStore';
import { useUIStore } from '@/store/useUIStore';
import { useTransitionNavigate } from '@/hooks/useTransitionNavigate';
import { Magnetic } from '@/components/Magnetic';

const PRIMARY_NAV = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Products', to: '/shop' },
  { label: 'Journal', to: '/blog' },
  { label: 'Contact', to: '/contact' },
];

const OVERLAY_LINKS = [
  { label: 'Home', sub: 'Soul of the Coast', to: '/' },
  { label: 'Products', sub: 'Coastal Perfumes & Attars', to: '/shop' },
  { label: 'Kadal', sub: 'Eau De Perfum · 50ml', to: '/buy-now/kadal' },
  { label: 'About Us', sub: 'Sushmitha Saligrama', to: '/about' },
  { label: 'Journal', sub: 'Fragrance Stories & Tips', to: '/blog' },
  { label: 'Track Order', sub: 'Dispatch Status', to: '/track-order' },
  { label: 'Contact Us', sub: 'Udupi Atelier', to: '/contact' },
];

export const Navbar: React.FC = () => {
  const navRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastY = useRef(0);

  const location = useLocation();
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
      setScrolled(y > 32);
      if (y > 140 && y > lastY.current + 6) {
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
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.55, ease: 'power4.inOut' }
        );
        gsap.fromTo(
          items,
          { y: 34, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.05, duration: 0.5, delay: 0.15, ease: 'power3.out' }
        );
      } else {
        gsap.to(overlay, {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 0.36,
          ease: 'power3.inOut',
          onComplete: () => {
            gsap.set(overlay, { display: 'none', pointerEvents: 'none' });
          },
        });
      }
    },
    { dependencies: [menuOpen] }
  );

  const currentPath = location.pathname.replace(/\/+$/, '') || '/';

  return (
    <>
      <header
        ref={navRef}
        className={`fixed left-0 right-0 top-0 z-50 px-3 py-2.5 transition-transform duration-500 sm:px-8 sm:py-3.5 ${
          hidden || !preloaderDone ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl border px-3.5 py-2 transition-all duration-500 sm:px-6 ${
            scrolled
              ? 'border-[#D9A55B]/25 bg-[#050B14]/88 shadow-[0_14px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl'
              : 'border-white/10 bg-[#050B14]/55 backdrop-blur-md'
          }`}
        >
          {/* Left: Real Brand Logo + Subtle Hairline Divider + Desktop Nav */}
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={(e) => navigate('/', { event: e })}
              aria-label="Kundaroma Home"
              className="flex min-h-[44px] items-center focus:outline-none"
            >
              <img
                src={BRAND_INFO.logoFull}
                alt="Kundaroma by Sushmitha Saligrama"
                width={321}
                height={92}
                className="h-8 w-auto object-contain sm:h-10"
              />
            </button>

            <span aria-hidden="true" className="hidden h-6 w-px bg-[#D9A55B]/25 lg:block" />

            <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex">
              {PRIMARY_NAV.map((item) => {
                const active = currentPath === item.to;
                return (
                  <button
                    key={item.to}
                    type="button"
                    onClick={(e) => navigate(item.to, { event: e })}
                    className={`group relative py-1 text-[11px] uppercase tracking-[0.22em] transition-colors ${
                      active ? 'text-[#D9A55B]' : 'text-[#E9DCC6]/75 hover:text-[#F6F1E7]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      className={`absolute bottom-0 left-1/2 h-[2px] -translate-x-1/2 rounded-full bg-[#D9A55B] transition-all duration-300 ${
                        active ? 'w-4 opacity-100' : 'w-0 opacity-0 group-hover:w-3 group-hover:opacity-70'
                      }`}
                    />
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Right: Kadal Scent Pill + Search + Sign In + Bag + Mobile-Only Drawer Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              onClick={(e) => navigate('/buy-now/kadal', { event: e })}
              className="hidden items-center gap-2 rounded-full border border-[#D9A55B]/30 bg-[#0E3A47]/45 px-3.5 py-2 text-[10px] uppercase tracking-[0.22em] text-[#E9DCC6] transition-colors hover:border-[#D9A55B] xl:inline-flex"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#D9A55B]" />
              <span>
                {KADAL_PRODUCT.name} · {KADAL_PRODUCT.currency} {KADAL_PRODUCT.price}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search perfumes, brands, notes and collections"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-transparent text-[#E9DCC6]/85 transition-colors hover:border-white/15 hover:bg-white/5 hover:text-[#F6F1E7]"
            >
              <Search className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => openAuth('login')}
              aria-label={user ? `Account: ${user.name}` : 'Login or Register'}
              className="flex h-11 items-center gap-2 rounded-xl border border-transparent px-2.5 text-[11px] uppercase tracking-[0.18em] text-[#E9DCC6]/85 transition-colors hover:border-white/15 hover:bg-white/5 hover:text-[#F6F1E7]"
            >
              <User className="h-4 w-4" />
              <span className="hidden md:inline">{user ? user.name.split(' ')[0] : 'Sign In'}</span>
            </button>

            <Magnetic>
              <button
                type="button"
                onClick={openCart}
                aria-label={`Open cart, ${totalCount} items`}
                className="relative flex h-11 items-center gap-2 rounded-xl border border-[#D9A55B]/35 bg-[#0E3A47]/65 px-3.5 text-xs uppercase tracking-[0.18em] text-[#F6F1E7] transition-colors hover:border-[#D9A55B]"
              >
                <ShoppingBag className="h-4 w-4 text-[#D9A55B]" />
                <span className="tabular-nums font-medium">{totalCount}</span>
              </button>
            </Magnetic>

            {/* Mobile-only menu trigger (hidden on lg desktop) */}
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Close menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="group flex h-11 items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 text-[11px] uppercase tracking-[0.2em] text-[#F6F1E7] transition-colors hover:border-[#D9A55B] lg:hidden"
            >
              <span className="flex flex-col gap-1.5">
                <span
                  className={`block h-[1.5px] w-5 bg-[#D9A55B] transition-transform duration-300 ${
                    menuOpen ? 'translate-y-[3.75px] rotate-45' : ''
                  }`}
                />
                <span
                  className={`block h-[1.5px] w-3.5 self-end bg-[#F6F1E7] transition-all duration-300 ${
                    menuOpen ? 'w-5 -translate-y-[3.75px] -rotate-45 bg-[#D9A55B]' : ''
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-screen Editorial Menu Overlay */}
      <div
        ref={overlayRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className="fixed inset-0 z-50 hidden flex-col justify-between bg-[#050B14]/98 px-6 py-7 backdrop-blur-2xl sm:px-14 sm:py-12 lg:hidden"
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

        <nav className="my-auto grid gap-1.5" aria-label="Mobile menu">
          {OVERLAY_LINKS.map((item, idx) => (
            <div key={item.to} className="overlay-link overflow-hidden">
              <button
                type="button"
                onClick={() => navigate(item.to, { variant: 'tide' })}
                className="group flex min-h-[50px] w-full items-baseline justify-between border-b border-white/[0.06] py-2 text-left"
              >
                <div className="flex items-baseline gap-4">
                  <span className="text-xs font-medium tabular-nums tracking-[0.22em] text-[#D9A55B]">
                    0{idx + 1}
                  </span>
                  <span className="font-editorial text-3xl font-light tracking-tight text-[#F6F1E7] transition-transform duration-500 group-hover:translate-x-2 group-hover:italic group-hover:text-[#D9A55B]">
                    {item.label}
                  </span>
                </div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#A3C4C7]/70">
                  {item.sub}
                </span>
              </button>
            </div>
          ))}
        </nav>

        <div className="flex flex-col justify-between gap-3 pt-4 text-xs text-[#E9DCC6]/70">
          <p>{BRAND_INFO.helpText}</p>
          <a href={`mailto:${BRAND_INFO.email}`} className="link-underline text-[#F6F1E7]">
            {BRAND_INFO.email}
          </a>
        </div>
      </div>
    </>
  );
};
