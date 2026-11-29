export function getTitle(anime:{title:{romaji: string, english:string | null}}): string{
    return anime.title.english ?? anime.title.romaji
}

export function animeMeta(anime:{seasonYear: number | null; episodes: number | null}):string{
    const year = anime.seasonYear ?? "TBA";
    const episodes = anime.episodes ? `${anime.episodes} eps`: "? eps";
    return `${year} . ${episodes}`
}