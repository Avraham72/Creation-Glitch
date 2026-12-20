import { createContext, ReactNode, useCallback, useContext, useState } from 'react';

// Favorites are kept in this browser only (no accounts, no server). Same key as the phone app.
const KEY = 'favorites-v1';

type Favorites = { ids: string[]; isFavorite: (id: string) => boolean; toggle: (id: string) => void };

const Ctx = createContext<Favorites>({ ids: [], isFavorite: () => false, toggle: () => {} });

function load(): string[] {
  try {
    const v = localStorage.getItem(KEY);
    const list = v ? JSON.parse(v) : [];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>(load);
  const toggle = useCallback((id: string) => {
    setIds((old) => {
      const next = old.includes(id) ? old.filter((x) => x !== id) : [id, ...old];
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        // private mode / full storage: keep it for this visit only
      }
      return next;
    });
  }, []);
  return <Ctx.Provider value={{ ids, isFavorite: (id) => ids.includes(id), toggle }}>{children}</Ctx.Provider>;
}

export const useFavorites = () => useContext(Ctx);
