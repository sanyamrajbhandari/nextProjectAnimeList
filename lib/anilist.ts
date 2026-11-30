import type { AnimeDetails, SearchFilters, SearchResult } from "@/types/anime";

// AniList is a free anime database. It uses GraphQL: we send ONE POST request
// that lists exactly the fields we want, and we get back only those fields.
// No API key needed.
const ENDPOINT = "https://graphql.anilist.co";

// One small helper that every query goes through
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

// ---------- Search (used by the browse page) ----------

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
    // "" || undefined -> undefined. JSON.stringify drops undefined values,
    // so AniList never sees an empty filter and just ignores it.
    search: filters.search || undefined,
    genre: filters.genre || undefined,
    status: filters.status || undefined,
    format: filters.format || undefined,
    sort: [filters.sort],
  });
  return data.Page;
}

// ---------- One anime (used by the details page) ----------

const DETAILS_QUERY = `
  query ($id: Int) {
    Media(id: $id, type: ANIME) {
      id
      title { romaji english native }
      description(asHtml: false)
      coverImage { extraLarge large }
      bannerImage
      genres
      averageScore
      episodes
      duration
      format
      status
      season
      seasonYear
      studios(isMain: true) { nodes { name } }
      trailer { id site }
      recommendations(perPage: 6, sort: RATING_DESC) {
        nodes {
          mediaRecommendation {
            id
            title { romaji english }
            coverImage { large }
          }
        }
      }
    }
  }
`;

// Returns null when the anime doesn't exist, so the page can show a 404
export async function getAnimeById(id: number): Promise<AnimeDetails | null> {
  try {
    const data = await request<{ Media: AnimeDetails }>(DETAILS_QUERY, { id });
    return data.Media;
  } catch (error) {
    if (error instanceof Error && error.message === "NOT_FOUND") return null;
    throw error;
  }
}
