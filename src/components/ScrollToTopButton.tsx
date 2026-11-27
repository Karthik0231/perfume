import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useSmoothScroll } from '@/components/SmoothScroll';
import { useUIStore } from '@/store/useUIStore';

const RING_R = 20;
const RING_C = 2 * Math.PI * RING_R;

export const ScrollToTopButton: React.FC = () => {
  const { scrollToTop } = useSmoothScroll();
  const preloaderDone = useUIStore((s) => s.preloaderDone);
  const theme = useUIStore((s) => s.theme);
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
  const ringTrack = theme === 'light' ? 'rgba(173, 119, 46, 0.2)' : 'rgba(217, 165, 91, 0.2)';
  const ringGold = theme === 'light' ? '#AD772E' : '#D9A55B';

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className={`fixed bottom-20 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-black/15 bg-[#F6F1E7]/90 text-[#050B14] shadow-xl backdrop-blur-md transition-all duration-300 hover:border-[#AD772E] hover:text-[#AD772E] dark:border-white/15 dark:bg-[#050B14]/85 dark:text-[#F6F1E7] dark:hover:border-[#D9A55B] dark:hover:text-[#D9A55B] sm:bottom-8 sm:right-8 ${
        visible ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <svg className="pointer-events-none absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 48 48">
        <circle cx="24" cy="24" r={RING_R} fill="none" stroke={ringTrack} strokeWidth="1.5" />
        <circle
          cx="24"
          cy="24"
          r={RING_R}
          fill="none"
          stroke={ringGold}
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
