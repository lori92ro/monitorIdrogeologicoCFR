import { create } from 'zustand';

const STORAGE_KEY = 'monitor-idro-favorites';

function loadFavorites(): Set<string> {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? new Set(JSON.parse(stored)) : new Set();
  } catch {
    return new Set();
  }
}

function saveFavorites(favorites: Set<string>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...favorites]));
}

interface FavoritesState {
  favorites: Set<string>;
  isFavorite: (stationId: string) => boolean;
  toggleFavorite: (stationId: string) => void;
  removeFavorite: (stationId: string) => void;
}

export const useFavorites = create<FavoritesState>((set, get) => ({
  favorites: loadFavorites(),
  isFavorite: (stationId: string) => get().favorites.has(stationId),
  toggleFavorite: (stationId: string) => {
    const current = new Set(get().favorites);
    if (current.has(stationId)) {
      current.delete(stationId);
    } else {
      current.add(stationId);
    }
    saveFavorites(current);
    set({ favorites: current });
  },
  removeFavorite: (stationId: string) => {
    const current = new Set(get().favorites);
    current.delete(stationId);
    saveFavorites(current);
    set({ favorites: current });
  },
}));
