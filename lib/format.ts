// Small helpers that turn API data into text we can show.

// Prefer the English title, fall back to the romaji one
export function getTitle(anime: { title: { romaji: string; english: string | null } }): string {
  return anime.title.english ?? anime.title.romaji;
}

// The grey line under a poster, e.g. "2013 · 25 eps"
export function animeMeta(anime: { seasonYear: number | null; episodes: number | null }): string {
  const year = anime.seasonYear ?? "TBA";
  const episodes = anime.episodes ? `${anime.episodes} eps` : "? eps";
  return `${year} · ${episodes}`;
}

// Find the label for a value, e.g. labelFor(STATUS_OPTIONS, "FINISHED") -> "Finished"
export function labelFor(
  options: readonly { value: string; label: string }[],
  value: string | null
): string | null {
  if (!value) return null;
  return options.find((option) => option.value === value)?.label ?? value;
}

// "FALL" -> "Fall"
export function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
}

// AniList descriptions can contain <br> tags and other HTML. We only want plain text.
export function cleanDescription(text: string | null): string {
  if (!text) return "No description yet.";
  return text
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .trim();
}
