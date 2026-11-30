// The shape of one anime in a list of search results.
// These match the fields we ask AniList for in lib/anilist.ts.
export type AnimeSummary = {
  id: number;
  title: { romaji: string; english: string | null };
  coverImage: { large: string };
  averageScore: number | null; // 0-100
  episodes: number | null;
  format: string | null;
  status: string | null;
  seasonYear: number | null;
  genres: string[];
};

export type PageInfo = {
  currentPage: number;
  hasNextPage: boolean;
};

// What the search query gives back: one page of anime plus paging info
export type SearchResult = {
  pageInfo: PageInfo;
  media: AnimeSummary[];
};

// Everything the user can filter by. An empty string means "no filter".
export type SearchFilters = {
  search: string;
  genre: string;
  status: string;
  format: string;
  sort: string;
  page: number;
};

// A small anime, used in the "You might also like" row
export type RecommendedAnime = Pick<AnimeSummary, "id" | "title" | "coverImage">;

// The full anime shown on the details page
export type AnimeDetails = {
  id: number;
  title: { romaji: string; english: string | null; native: string | null };
  description: string | null;
  coverImage: { extraLarge: string; large: string };
  bannerImage: string | null;
  genres: string[];
  averageScore: number | null;
  episodes: number | null;
  duration: number | null; // minutes per episode
  format: string | null;
  status: string | null;
  season: string | null;
  seasonYear: number | null;
  studios: { nodes: { name: string }[] };
  trailer: { id: string; site: string } | null;
  recommendations: {
    nodes: { mediaRecommendation: RecommendedAnime | null }[];
  };
};
