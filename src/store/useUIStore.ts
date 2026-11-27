import { create } from 'zustand';
import { detectTier, type TierProfile } from '@/lib/detectTier';

interface ConfirmDialogConfig {
  title?: string;
  message?: string;
  onConfirm: () => void;
}

interface UIState {
  preloaderDone: boolean;
  menuOpen: boolean;
  searchOpen: boolean;
  isNavigating: boolean;
  confirmDialog: ConfirmDialogConfig | null;
  tierProfile: TierProfile;
  setPreloaderDone: (done: boolean) => void;
  setMenuOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setNavigating: (navigating: boolean) => void;
  openConfirm: (config: ConfirmDialogConfig) => void;
  closeConfirm: () => void;
  refreshTier: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  preloaderDone: false,
  menuOpen: false,
  searchOpen: false,
  isNavigating: false,
  confirmDialog: null,
  tierProfile: detectTier(),
  setPreloaderDone: (preloaderDone) => set({ preloaderDone }),
  setMenuOpen: (menuOpen) => set({ menuOpen }),
  setSearchOpen: (searchOpen) => set({ searchOpen }),
  setNavigating: (isNavigating) => set({ isNavigating }),
  openConfirm: (confirmDialog) => set({ confirmDialog }),
  closeConfirm: () => set({ confirmDialog: null }),
  refreshTier: () => set({ tierProfile: detectTier() }),
}));
