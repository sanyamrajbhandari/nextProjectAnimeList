// Options for the filter panel. "value" is what AniList understands,
// "label" is what we show on screen.

export const GENRES = [
  "Action",
  "Adventure",
  "Comedy",
  "Drama",
  "Fantasy",
  "Horror",
  "Mahou Shoujo",
  "Mecha",
  "Music",
  "Mystery",
  "Psychological",
  "Romance",
  "Sci-Fi",
  "Slice of Life",
  "Sports",
  "Supernatural",
  "Thriller",
];

export const STATUS_OPTIONS = [
  { value: "FINISHED", label: "Finished" },
  { value: "RELEASING", label: "Airing now" },
  { value: "NOT_YET_RELEASED", label: "Upcoming" },
];

export const FORMAT_OPTIONS = [
  { value: "TV", label: "TV series" },
  { value: "MOVIE", label: "Movie" },
  { value: "OVA", label: "OVA" },
  { value: "ONA", label: "ONA (web)" },
  { value: "SPECIAL", label: "Special" },
];

export const SORT_OPTIONS = [
  { value: "POPULARITY_DESC", label: "Most popular" },
  { value: "TRENDING_DESC", label: "Trending" },
  { value: "SCORE_DESC", label: "Top rated" },
  { value: "TITLE_ROMAJI", label: "Title A-Z" },
];

export const DEFAULT_SORT = "POPULARITY_DESC";
