"use client";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { searchAnime } from "@/lib/anilist";
import AnimeCard from "./AnimeCard";
import { animeMeta, getTitle } from "@/lib/format";
import { FilterPanel } from "./FilterPanel";
import { useSearchParams } from "next/navigation";
import { SearchFilters } from "@/types/anime";
import { DEFAULT_SORT } from "@/lib/constants";
import Pagination from "./Pagination";

function BrowseView() {
  const searchParams = useSearchParams();

  const filters: SearchFilters = {
    search: searchParams.get("search") ?? "",
    genre: searchParams.get("genre") ?? "",
    status: searchParams.get("status") ?? "",
    format: searchParams.get("format") ?? "",
    sort: searchParams.get("sort") ?? DEFAULT_SORT,
    page: Math.max(1, Number(searchParams.get("page") || 1)),
  };
  const { data, isPending, isError, isPlaceholderData, refetch } = useQuery({
    queryKey: ["anime", filters],
    queryFn: () => searchAnime(filters),
    placeholderData: keepPreviousData,
  });
  return (
    <section>
      <div className="flex px-28 flex-col gap-44 mt-10 lg:flex-row-reverse">
        {/* Filter panel */}
        <div>
          <FilterPanel key={searchParams.toString()} filters={filters} />
        </div>

        <div>
          <h1 className="mb-4 border-l-2 border-brand pl-3 text-xl font-semibold">
            Anime List
          </h1>

          {isError && (
            <div
              className="rounded-lg border border-line bg-surface
             p-6 text-center"
            >
              <p className="text-m text-muted">
                Couldn't reach Anilist. Try again in a Moment
              </p>
              <button
                onClick={() => refetch()}
                className="mt-3 rounded-md bg-brand px-4 py-2 text-sm font-semibold text-black"
              >
                Retry
              </button>
            </div>
          )}

          <div
            className={`grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 ${isPlaceholderData ? "opacity-50 transition-opacity" : ""}`}
          >
            {isPending &&
              Array.from({ length: 20 }).map((_, i) => (
                <div
                  key={i}
                  className="aspec-[2/3] animate-pulse rounded-lg bg-surface-2"
                ></div>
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
        </div>
      </div>
      {data && (
          <Pagination page={filters.page} hasNext={data.pageInfo.hasNextPage} />
        )}
    </section>
  );
}

export default BrowseView;
