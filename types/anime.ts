export type AnimeSummary ={
    id: number;
    title:{romaji: string; english: string | null};
    coverImage: {large: string};
    averageScore: number | null;
    episodes: number | null;
    format: string | null;
    status: string | null;
    seasonYear: number | null;
    geners: string[];
}

export type PageInfo = {
    currentPage: number;
    hasNextPage: boolean;
}

// What the search gives back:

export type SearchResult = {
    pageInfo: PageInfo;
    media: AnimeSummary[]
}

export type SearchFilters = {
    search: string;
    genre: string;
    status: string;
    format: string;
    sort: string;
    page: number;
}