import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useSmoothScroll } from '@/components/SmoothScroll';
import { useUIStore } from '@/store/useUIStore';

const RING_R = 20;
const RING_C = 2 * Math.PI * RING_R;

/**
 * Floating Back-to-Top button with live scroll progress ring, mounted across all pages.
 */
export const ScrollToTopButton: React.FC = () => {
  const { scrollToTop } = useSmoothScroll();
  const preloaderDone = useUIStore((s) => s.preloaderDone);
  const [visible, setVisible] = useState(false);
  const [ratio, setRatio] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setVisible(y > 320);
      setRatio(Math.min(1, Math.max(0, y / max)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!preloaderDone) return null;

  const dashOffset = RING_C * (1 - ratio);

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className={`fixed bottom-20 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[#050B14]/85 text-[#F6F1E7] shadow-xl backdrop-blur-md transition-all duration-300 hover:border-[#D9A55B] hover:text-[#D9A55B] sm:bottom-8 sm:right-8 ${
        visible ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <svg className="pointer-events-none absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 48 48">
        <circle
          cx="24"
          cy="24"
          r={RING_R}
          fill="none"
          stroke="rgba(217, 165, 91, 0.2)"
          strokeWidth="1.5"
        />
        <circle
          cx="24"
          cy="24"
          r={RING_R}
          fill="none"
          stroke="#D9A55B"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={RING_C}
          strokeDashoffset={dashOffset}
        />
      </svg>
      <ArrowUp className="relative z-10 h-4 w-4" />
    </button>
  );
};
