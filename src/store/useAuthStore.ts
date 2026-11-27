import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface UserProfile {
  name: string;
  email: string;
}

export type AuthView =
  | 'login'
  | 'register'
  | 'register-verify'
  | 'forgot'
  | 'forgot-verify'
  | 'forgot-reset';

interface AuthState {
  user: UserProfile | null;
  isOpen: boolean;
  view: AuthView;
  pendingEmail: string;
  openAuth: (view?: AuthView) => void;
  closeAuth: () => void;
  setView: (view: AuthView) => void;
  setPendingEmail: (email: string) => void;
  setUser: (user: UserProfile | null) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isOpen: false,
      view: 'login',
      pendingEmail: '',
      openAuth: (view = 'login') => set({ isOpen: true, view }),
      closeAuth: () => set({ isOpen: false }),
      setView: (view) => set({ view }),
      setPendingEmail: (pendingEmail) => set({ pendingEmail }),
      setUser: (user) => set({ user, isOpen: false }),
      logout: () => set({ user: null }),
    }),
    {
      name: 'kundaroma-auth',
      partialize: (state) => ({ user: state.user }),
    }
  )
);
