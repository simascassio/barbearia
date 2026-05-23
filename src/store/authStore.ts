// src/store/authStore.ts
import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface User {
  id:     string;
  name:   string;
  phone:  string;
  email?: string;
  avatar?: string;
}

interface AuthState {
  isAuthenticated: boolean;
  user:            User | null;
  token:           string | null;

  // Actions
  login:  (user: User, token: string) => Promise<void>;
  logout: () => Promise<void>;
  hydrate: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  user:  null,
  token: null,

  login: async (user, token) => {
    await AsyncStorage.setItem('@bj:user',  JSON.stringify(user));
    await AsyncStorage.setItem('@bj:token', token);
    set({ isAuthenticated: true, user, token });
  },

  logout: async () => {
    await AsyncStorage.multiRemove(['@bj:user', '@bj:token']);
    set({ isAuthenticated: false, user: null, token: null });
  },

  hydrate: async () => {
    try {
      const [userRaw, token] = await AsyncStorage.multiGet(['@bj:user', '@bj:token']);
      const user  = userRaw[1] ? JSON.parse(userRaw[1]) : null;
      const tk    = token[1] ?? null;
      if (user && tk) {
        set({ isAuthenticated: true, user, token: tk });
      }
    } catch {
      // sessão inválida — ignora
    }
  },
}));
