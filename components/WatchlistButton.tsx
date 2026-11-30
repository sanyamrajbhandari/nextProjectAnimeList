"use client";

import { useWatchlist, WATCH_STATUSES, type WatchStatus } from "@/lib/watchlist";

type Props = { id: number; title: string; cover: string };

export default function WatchlistButton({ id, title, cover }: Props) {
  const { ready, getItem, add, setStatus, remove } = useWatchlist();

  // Until localStorage is read we don't know if it's saved, so show a placeholder
  if (!ready) return <div className="h-10 w-48 animate-pulse rounded-md bg-surface-2" />;

  const item = getItem(id);

  // Not saved yet: one green button
  if (!item) {
    return (
      <button
        onClick={() => add({ id, title, cover })}
        className="rounded-md bg-brand px-4 py-2 text-sm font-semibold text-black transition hover:brightness-110"
      >
        + Add to watchlist
      </button>
    );
  }

  // Already saved: change its status or remove it
  return (
    <div className="flex items-center gap-2">
      <select
        value={item.status}
        onChange={(event) => setStatus(id, event.target.value as WatchStatus)}
        className="rounded-md border border-brand bg-surface-2 px-3 py-2 text-sm text-white outline-none"
      >
        {WATCH_STATUSES.map((status) => (
          <option key={status.value} value={status.value}>
            {status.label}
          </option>
        ))}
      </select>
      <button
        onClick={() => remove(id)}
        className="rounded-md border border-line px-3 py-2 text-sm text-muted transition hover:border-red-500 hover:text-red-400"
      >
        Remove
      </button>
    </div>
  );
}
