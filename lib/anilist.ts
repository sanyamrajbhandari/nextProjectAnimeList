import type { SearchFilters, SearchResult } from "@/types/anime";

const ENDPOINT = "https://graphql.anilist.co";


async function request<T>(query: string, variables: Record<string, unknown>): Promise<T> {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ query, variables }),
  });

  // AniList answers 404 when an id doesn't exist
  if (res.status === 404) throw new Error("NOT_FOUND");
  if (!res.ok) throw new Error(`AniList request failed (${res.status})`);

  const json = await res.json();
  if (json.errors) throw new Error(json.errors[0]?.message ?? "AniList error");
  return json.data as T;
}


const SEARCH_QUERY = `
  query (
    $page: Int
    $perPage: Int
    $search: String
    $genre: String
    $status: MediaStatus
    $format: MediaFormat
    $sort: [MediaSort]
  ) {
    Page(page: $page, perPage: $perPage) {
      pageInfo { currentPage hasNextPage }
      media(
        type: ANIME
        isAdult: false
        search: $search
        genre: $genre
        status: $status
        format: $format
        sort: $sort
      ) {
        id
        title { romaji english }
        coverImage { large }
        averageScore
        episodes
        format
        status
        seasonYear
        genres
      }
    }
  }
`;

export async function searchAnime(filters: SearchFilters): Promise<SearchResult> {
  const data = await request<{ Page: SearchResult }>(SEARCH_QUERY, {
    page: filters.page,
    perPage: 20,
    search: filters.search || undefined,
    genre: filters.genre || undefined,
    status: filters.status || undefined,
    format: filters.format || undefined,
    sort: [filters.sort],
  });
  return data.Page;
}