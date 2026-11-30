"use client";

import { createContext, useContext, useEffect, useState } from "react";

export const WATCH_STATUSES = [
  { value: "planning", label: "Plan to watch" },
  { value: "watching", label: "Watching" },
  { value: "completed", label: "Completed" },
] as const;

export type WatchStatus = (typeof WATCH_STATUSES)[number]["value"];

export type WatchlistItem = {
  id: number;
  title: string;
  cover: string;
  status: WatchStatus;
  addedAt: number;
};

type WatchlistContextValue = {
  items: WatchlistItem[];
  ready: boolean; // false until we've read localStorage
  getItem: (id: number) => WatchlistItem | undefined;
  add: (anime: { id: number; title: string; cover: string }) => void;
  setStatus: (id: number, status: WatchStatus) => void;
  remove: (id: number) => void;
};

const STORAGE_KEY = "watchnest:watchlist";

// A context is a "shared box" any component can read from, without passing props down
const WatchlistContext = createContext<WatchlistContextValue | null>(null);

export function WatchlistProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<WatchlistItem[]>([]);
  const [ready, setReady] = useState(false);

  // Load the saved list once, after the first render.
  // (localStorage only exists in the browser, not while Next.js renders on the server.)
  /* eslint-disable react-hooks/set-state-in-effect -- reading localStorage on mount is exactly what this effect is for */
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setItems(JSON.parse(saved));
    } catch {
      // Broken saved data? Just start with an empty list.
    }
    setReady(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  // Save on every change. We wait for `ready` so we never overwrite
  // the saved list with the empty starting list.
  useEffect(() => {
    if (ready) localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, ready]);

  const value: WatchlistContextValue = {
    items,
    ready,
    getItem: (id) => items.find((item) => item.id === id),
    add: (anime) =>
      setItems((prev) =>
        prev.some((item) => item.id === anime.id)
          ? prev // already saved, do nothing
          : [{ ...anime, status: "planning", addedAt: Date.now() }, ...prev]
      ),
    setStatus: (id, status) =>
      setItems((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item))),
    remove: (id) => setItems((prev) => prev.filter((item) => item.id !== id)),
  };

  return <WatchlistContext.Provider value={value}>{children}</WatchlistContext.Provider>;
}

export function useWatchlist() {
  const context = useContext(WatchlistContext);
  if (!context) throw new Error("useWatchlist must be used inside <WatchlistProvider>");
  return context;
}
