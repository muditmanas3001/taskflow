import { create } from 'zustand';
import { User } from '../../domain/entities/User';
import { authUseCases } from '../../di/container';

interface AuthState {
  user: User | null;
  initializing: boolean; // true until Firebase tells us if someone is signed in
  busy: boolean;
  error: string | null;
  init: () => () => void;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, confirm: string) => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set) => {
  const run = async (action: () => Promise<void>) => {
    set({ busy: true, error: null });
    try {
      await action();
    } catch (e: any) {
      set({ error: e?.message ?? 'Something went wrong.' });
    } finally {
      set({ busy: false });
    }
  };

  return {
    user: null,
    initializing: true,
    busy: false,
    error: null,
    init: () => authUseCases.watch((user) => set({ user, initializing: false })),
    login: (email, password) => run(() => authUseCases.login(email, password)),
    register: (name, email, password, confirm) => run(() => authUseCases.register(name, email, password, confirm)),
    logout: () => run(() => authUseCases.logout()),
    clearError: () => set({ error: null }),
  };
});
