import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useUIStore } from '@/store/useUIStore';
import { useSmoothScroll } from '@/components/SmoothScroll';
import { ScrollTrigger } from '@/lib/animations/gsapConfig';

/**
 * Coordinates GSAP curtain transition with React Router navigation and Lenis scroll reset.
 */
export function useTransitionNavigate() {
  const navigate = useNavigate();
  const location = useLocation();
  const { scrollToTop } = useSmoothScroll();
  const setNavigating = useUIStore((s) => s.setNavigating);
  const setMenuOpen = useUIStore((s) => s.setMenuOpen);
  const reducedMotion = useUIStore((s) => s.tierProfile.reducedMotion);

  return useCallback(
    (to: string) => {
      setMenuOpen(false);
      if (to === location.pathname) {
        scrollToTop();
        return;
      }

      setNavigating(true);
      const swapDelay = reducedMotion ? 180 : 480;

      window.setTimeout(() => {
        navigate(to);
        scrollToTop();
        requestAnimationFrame(() => {
          ScrollTrigger.refresh();
          window.setTimeout(() => {
            setNavigating(false);
          }, 90);
        });
      }, swapDelay);
    },
    [location.pathname, navigate, reducedMotion, scrollToTop, setMenuOpen, setNavigating]
  );
}
