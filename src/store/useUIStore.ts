import { create } from 'zustand';
import { detectTier, type TierProfile } from '@/lib/detectTier';
import type { TransitionVariant } from '@/lib/animations/transitionConfig';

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
  preloaderDone: boolean;
  menuOpen: boolean;
  searchOpen: boolean;
  isNavigating: boolean;
  transitionRequest: TransitionPayload | null;
  routeAnnouncement: string;
  confirmDialog: ConfirmDialogConfig | null;
  tierProfile: TierProfile;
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

export const useUIStore = create<UIState>((set) => ({
  preloaderDone: false,
  menuOpen: false,
  searchOpen: false,
  isNavigating: false,
  transitionRequest: null,
  routeAnnouncement: '',
  confirmDialog: null,
  tierProfile: detectTier(),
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
