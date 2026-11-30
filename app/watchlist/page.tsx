"use client";

import { useState } from "react";
import Link from "next/link";
import AnimeCard from "@/components/AnimeCard";
import WatchlistButton from "@/components/WatchlistButton";
import { useWatchlist, WATCH_STATUSES } from "@/lib/watchlist";

export default function WatchlistPage() {
  const { items, ready } = useWatchlist();
  // "all" or one of the statuses: planning, watching, completed
  const [tab, setTab] = useState<string>("all");

  const tabs = [{ value: "all", label: "All" }, ...WATCH_STATUSES];
  const visible = tab === "all" ? items : items.filter((item) => item.status === tab);

  // How many anime are in each tab, for the little numbers
  const countFor = (value: string) =>
    value === "all" ? items.length : items.filter((item) => item.status === value).length;

  if (!ready) return <p className="py-16 text-center text-muted">Loading your watchlist...</p>;

  return (
    <div>
      <h1 className="mb-4 border-l-2 border-brand pl-3 text-xl font-semibold">My watchlist</h1>

      <div className="mb-6 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.value}
            onClick={() => setTab(t.value)}
            className={`rounded-full px-4 py-1.5 text-sm transition ${
              tab === t.value ? "bg-brand font-semibold text-black" : "bg-surface-2 text-muted hover:text-white"
            }`}
          >
            {t.label} ({countFor(t.value)})
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="rounded-lg border border-line bg-surface py-16 text-center">
          <p className="text-muted">
            {items.length === 0 ? "Your watchlist is empty." : "Nothing in this tab yet."}
          </p>
          <Link href="/" className="mt-4 inline-block rounded-md bg-brand px-4 py-2 text-sm font-semibold text-black">
            Browse anime
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
          {visible.map((item) => (
            <AnimeCard key={item.id} id={item.id} title={item.title} cover={item.cover}>
              <div className="mt-2">
                <WatchlistButton id={item.id} title={item.title} cover={item.cover} />
              </div>
            </AnimeCard>
          ))}
        </div>
      )}
    </div>
  );
}
