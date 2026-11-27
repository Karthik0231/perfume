import type React from 'react';
import { useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { useUIStore } from '@/store/useUIStore';
import { useSmoothScroll } from '@/components/SmoothScroll';
import type { TransitionVariant } from '@/lib/animations/transitionConfig';

export interface NavigateOptions {
  event?: React.MouseEvent;
  variant?: TransitionVariant;
  productImage?: string;
  productEl?: HTMLElement | null;
}

/**
 * Context-aware navigation hook for "The Tide Pull" transition system:
 * - Same-route or #hash links -> smooth lenis scroll without transition
 * - Menu links -> full upward tide
 * - Regular link/button click -> click-origin circular ripple
 * - Product card click -> GSAP shared-element bottle flight
 */
export function useTransitionNavigate() {
  const location = useLocation();
  const { lenis, scrollToTop } = useSmoothScroll();
  const triggerTransition = useUIStore((s) => s.triggerTransition);
  const setMenuOpen = useUIStore((s) => s.setMenuOpen);
  const menuOpen = useUIStore((s) => s.menuOpen);

  return useCallback(
    (to: string, options?: NavigateOptions) => {
      const wasMenuOpen = menuOpen;
      setMenuOpen(false);

      // Hash anchor navigation
      if (to.startsWith('#')) {
        const el = document.querySelector<HTMLElement>(to);
        if (el) {
          if (lenis) lenis.scrollTo(el);
          else el.scrollIntoView({ behavior: 'smooth' });
        }
        return;
      }

      const normTo = to.replace(/\/+$/, '') || '/';
      const normCurr = location.pathname.replace(/\/+$/, '') || '/';
      if (normTo === normCurr) {
        scrollToTop();
        return;
      }

      const origin = options?.event
        ? { x: options.event.clientX, y: options.event.clientY }
        : null;

      let variant: TransitionVariant = options?.variant || (wasMenuOpen ? 'tide' : origin ? 'ripple' : 'tide');
      let productRect: { left: number; top: number; width: number; height: number } | null = null;

      if (
        (normTo.startsWith('/buy-now') || normTo.startsWith('/product')) &&
        options?.productEl &&
        options?.productImage
      ) {
        const rect = options.productEl.getBoundingClientRect();
        productRect = {
          left: rect.left,
          top: rect.top,
          width: rect.width,
          height: rect.height,
        };
        variant = 'product';
      }

      triggerTransition({
        to,
        variant,
        origin,
        productRect,
        productImage: options?.productImage || null,
      });
    },
    [lenis, location.pathname, menuOpen, scrollToTop, setMenuOpen, triggerTransition]
  );
}
