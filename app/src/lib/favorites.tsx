import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from 'react';

// Favorites are kept on the phone only (no accounts, no server).
const KEY = 'favorites-v1';

type Favorites = {
  ids: string[];
  isFavorite: (id: string) => boolean;
  toggle: (id: string) => void;
};

const Ctx = createContext<Favorites>({ ids: [], isFavorite: () => false, toggle: () => {} });

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((v) => v && setIds(JSON.parse(v)))
      .catch(() => {});
  }, []);

  const toggle = useCallback((id: string) => {
    setIds((old) => {
      const next = old.includes(id) ? old.filter((x) => x !== id) : [id, ...old];
      AsyncStorage.setItem(KEY, JSON.stringify(next)).catch(() => {});
      return next;
    });
  }, []);

  return (
    <Ctx.Provider value={{ ids, isFavorite: (id) => ids.includes(id), toggle }}>
      {children}
    </Ctx.Provider>
  );
}

export const useFavorites = () => useContext(Ctx);
