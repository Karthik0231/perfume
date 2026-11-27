import { create } from 'zustand';
import { detectTier, type TierProfile } from '@/lib/detectTier';
import type { TransitionVariant } from '@/lib/animations/transitionConfig';

export type ThemeMode = 'dark' | 'light';

function readInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = localStorage.getItem('kundaroma-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {}
  return 'light';
}

function applyThemeToDocument(theme: ThemeMode) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.classList.remove('dark', 'light');
  root.classList.add(theme);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', theme === 'light' ? '#F6F1E7' : '#050B14');
  }
  try {
    localStorage.setItem('kundaroma-theme', theme);
  } catch {}
}

interface ConfirmDialogConfig {
  title?: string;
  message?: string;
  onConfirm: () => void;
}

export interface TransitionPayload {
  id: number;
  to: string;
  variant: TransitionVariant;
  origin?: { x: number; y: number } | null;
  productRect?: { left: number; top: number; width: number; height: number } | null;
  productImage?: string | null;
}

interface UIState {
  theme: ThemeMode;
  preloaderDone: boolean;
  menuOpen: boolean;
  searchOpen: boolean;
  isNavigating: boolean;
  transitionRequest: TransitionPayload | null;
  routeAnnouncement: string;
  confirmDialog: ConfirmDialogConfig | null;
  tierProfile: TierProfile;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  setPreloaderDone: (done: boolean) => void;
  setMenuOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setNavigating: (navigating: boolean) => void;
  triggerTransition: (payload: Omit<TransitionPayload, 'id'>) => void;
  clearTransition: () => void;
  setRouteAnnouncement: (msg: string) => void;
  openConfirm: (config: ConfirmDialogConfig) => void;
  closeConfirm: () => void;
  refreshTier: () => void;
}

let reqCounter = 1;
const initialTheme = readInitialTheme();
applyThemeToDocument(initialTheme);

export const useUIStore = create<UIState>((set) => ({
  theme: initialTheme,
  preloaderDone: false,
  menuOpen: false,
  searchOpen: false,
  isNavigating: false,
  transitionRequest: null,
  routeAnnouncement: '',
  confirmDialog: null,
  tierProfile: detectTier(),
  setTheme: (theme) => {
    applyThemeToDocument(theme);
    set({ theme });
  },
  toggleTheme: () =>
    set((s) => {
      const next: ThemeMode = s.theme === 'dark' ? 'light' : 'dark';
      applyThemeToDocument(next);
      return { theme: next };
    }),
  setPreloaderDone: (preloaderDone) => set({ preloaderDone }),
  setMenuOpen: (menuOpen) => set({ menuOpen }),
  setSearchOpen: (searchOpen) => set({ searchOpen }),
  setNavigating: (isNavigating) => set({ isNavigating }),
  triggerTransition: (payload) =>
    set({
      isNavigating: true,
      transitionRequest: { ...payload, id: ++reqCounter },
    }),
  clearTransition: () => set({ isNavigating: false, transitionRequest: null }),
  setRouteAnnouncement: (routeAnnouncement) => set({ routeAnnouncement }),
  openConfirm: (confirmDialog) => set({ confirmDialog }),
  closeConfirm: () => set({ confirmDialog: null }),
  refreshTier: () => set({ tierProfile: detectTier() }),
}));
