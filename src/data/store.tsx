import { createContext, useContext, useMemo, type ReactNode } from 'react';

import * as auth from '@/data/auth';
import type { User } from '@/data/auth';
import { usePersistedState } from '@/hooks/use-persisted-state';

/**
 * GLOBAL APP STATE: React Context + persistence (AsyncStorage / localStorage on web).
 *
 * Infrastructure only: session + theme preference.
 * To add your project's state (cart, filters, drafts…):
 *   1. const [cart, setCart, hCart] = usePersistedState<CartItem[]>('cart', []);
 *      (or plain useState if it shouldn't survive reloads)
 *   2. add it + its actions to the AppState type and the `value` object
 *   3. include its hydration flag in `hydrated`
 * Components read it with `const { cart, addToCart } = useAppStore();`
 */
export type ThemeMode = 'system' | 'light' | 'dark';

type AppState = {
  /** false until persisted values are loaded: the root layout waits for it */
  hydrated: boolean;
  // ── auth ──
  user: User | null;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (data: { name: string; email: string; password: string }) => Promise<void>;
  signOut: () => void;
  updateProfile: (patch: { name?: string; phone?: string }) => Promise<void>;
  // ── preferences ──
  themeMode: ThemeMode;
  setThemeMode: (m: ThemeMode) => void;
  // ── ADD YOUR STATE HERE ──
};

const Ctx = createContext<AppState | null>(null);

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [user, setUser, hUser] = usePersistedState<User | null>('session', null);
  const [themeMode, setThemeMode, hTheme] = usePersistedState<ThemeMode>('themeMode', 'system');

  const value = useMemo<AppState>(
    () => ({
      hydrated: hUser && hTheme,
      user,
      signIn: async (email, password) => setUser(await auth.signIn(email, password)),
      signUp: async (data) => setUser(await auth.signUp(data)),
      signOut: () => setUser(null),
      updateProfile: async (patch) => {
        if (!user) return;
        setUser(await auth.updateUser(user.id, patch));
      },
      themeMode,
      setThemeMode,
    }),
    [hUser, hTheme, user, themeMode, setUser, setThemeMode],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAppStore() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useAppStore must be used inside AppStoreProvider');
  return ctx;
}
