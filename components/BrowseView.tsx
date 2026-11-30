"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import AnimeCard from "@/components/AnimeCard";
import FilterPanel from "@/components/FilterPanel";
import Pagination from "@/components/Pagination";
import { searchAnime } from "@/lib/anilist";
import { DEFAULT_SORT } from "@/lib/constants";
import { animeMeta, getTitle } from "@/lib/format";
import type { SearchFilters } from "@/types/anime";

export default function BrowseView() {
  const searchParams = useSearchParams();

  // The URL is the single source of truth for the filters.
  // /?genre=Fantasy&status=FINISHED&page=2 -> these values
  const filters: SearchFilters = {
    search: searchParams.get("search") ?? "",
    genre: searchParams.get("genre") ?? "",
    status: searchParams.get("status") ?? "",
    format: searchParams.get("format") ?? "",
    sort: searchParams.get("sort") ?? DEFAULT_SORT,
    page: Math.max(1, Number(searchParams.get("page")) || 1),
  };

  const { data, isPending, isError, isPlaceholderData, refetch } = useQuery({
    // Same key = same cached data. A new filter = a new key = a new request.
    queryKey: ["anime", filters],
    queryFn: () => searchAnime(filters),
    // While the next page loads, keep showing the old one (dimmed) instead of flashing empty
    placeholderData: keepPreviousData,
  });

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_260px]">
      <section>
        <h1 className="mb-4 border-l-2 border-brand pl-3 text-xl font-semibold">Anime list</h1>

        {isError && (
          <div className="rounded-lg border border-line bg-surface p-6 text-center">
            <p className="text-sm text-muted">Couldn&apos;t reach AniList. Try again in a moment.</p>
            <button onClick={() => refetch()} className="mt-3 rounded-md bg-brand px-4 py-2 text-sm font-semibold text-black">
              Retry
            </button>
          </div>
        )}

        <div
          className={`grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 ${
            isPlaceholderData ? "opacity-50 transition-opacity" : ""
          }`}
        >
          {/* First load: grey placeholder cards */}
          {isPending &&
            Array.from({ length: 20 }).map((_, i) => (
              <div key={i} className="aspect-[2/3] animate-pulse rounded-lg bg-surface-2" />
            ))}

          {data?.media.map((anime) => (
            <AnimeCard
              key={anime.id}
              id={anime.id}
              title={getTitle(anime)}
              cover={anime.coverImage.large}
              meta={animeMeta(anime)}
              score={anime.averageScore}
            />
          ))}
        </div>

        {data && data.media.length === 0 && (
          <p className="py-16 text-center text-muted">No anime found. Try different filters.</p>
        )}

        {data && <Pagination page={filters.page} hasNext={data.pageInfo.hasNextPage} />}
      </section>

      {/* key = the URL: when the URL changes, the form resets to match it */}
      <FilterPanel key={searchParams.toString()} filters={filters} />
    </div>
  );
}
