import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface AppState {
  username: string | null;
  favorites: number[];
  login: (username: string) => void;
  logout: () => void;
  toggleFavorite: (movieId: number) => void;
  removeFavorite: (movieId: number) => void;
  clearFavorites: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      username: null,
      favorites: [],
      login: (username) => set({ username }),
      logout: () => set({ username: null }),
      toggleFavorite: (movieId) =>
        set((state) => ({
          favorites: state.favorites.includes(movieId)
            ? state.favorites.filter((id) => id !== movieId)
            : [...state.favorites, movieId],
        })),
      removeFavorite: (movieId) =>
        set((state) => ({
          favorites: state.favorites.filter((id) => id !== movieId),
        })),
      clearFavorites: () => set({ favorites: [] }),
    }),
    {
      name: 'cinema-app-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        username: state.username,
        favorites: state.favorites,
      }),
    },
  ),
);
