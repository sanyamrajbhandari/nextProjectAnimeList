import { cache } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AnimeCard from "@/components/AnimeCard";
import WatchlistButton from "@/components/WatchlistButton";
import { getAnimeById } from "@/lib/anilist";
import { FORMAT_OPTIONS, STATUS_OPTIONS } from "@/lib/constants";
import { capitalize, cleanDescription, getTitle, labelFor } from "@/lib/format";

type Props = { params: Promise<{ id: string }> };

// This page is a SERVER component: it fetches on the server and sends finished HTML.
// cache() makes sure the page and generateMetadata share ONE request instead of two.
const loadAnime = cache(async (idParam: string) => {
  const id = Number(idParam);
  if (!Number.isInteger(id) || id <= 0) return null; // /anime/banana -> 404
  return getAnimeById(id);
});

// Sets the browser tab title, e.g. "Death Note | WatchNest"
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const anime = await loadAnime(id);
  return { title: anime ? getTitle(anime) : "Not found" };
}

export default async function AnimePage({ params }: Props) {
  const { id } = await params; // in Next.js 15+, params is a Promise
  const anime = await loadAnime(id);
  if (!anime) notFound();

  const title = getTitle(anime);
  const studio = anime.studios.nodes[0]?.name;

  // Only YouTube trailers can be embedded
  const trailerUrl =
    anime.trailer?.site === "youtube"
      ? `https://www.youtube-nocookie.com/embed/${anime.trailer.id}`
      : null;

  // Drop empty recommendations
  const recommendations = anime.recommendations.nodes.flatMap((node) =>
    node.mediaRecommendation ? [node.mediaRecommendation] : []
  );

  // The info table. Rows with no value are filtered out below.
  const info: [string, string | null][] = [
    ["Type", labelFor(FORMAT_OPTIONS, anime.format)],
    ["Status", labelFor(STATUS_OPTIONS, anime.status)],
    ["Episodes", anime.episodes ? String(anime.episodes) : null],
    ["Duration", anime.duration ? `${anime.duration} min per episode` : null],
    ["Season", anime.season && anime.seasonYear ? `${capitalize(anime.season)} ${anime.seasonYear}` : null],
    ["Studio", studio ?? null],
    ["Score", anime.averageScore ? `${(anime.averageScore / 10).toFixed(1)} / 10` : null],
  ];

  return (
    <div>
      {/* Breadcrumb */}
      <p className="mb-4 text-xs text-muted">
        <Link href="/" className="hover:text-brand">Home</Link> › <Link href="/" className="hover:text-brand">Anime list</Link> › {title}
      </p>

      {/* Banner image (not every anime has one) */}
      {anime.bannerImage && (
        <div
          className="h-40 rounded-lg bg-cover bg-center sm:h-56"
          style={{ backgroundImage: `url(${anime.bannerImage})` }}
        />
      )}

      <div className={`grid gap-6 md:grid-cols-[220px_1fr] ${anime.bannerImage ? "md:-mt-16 md:px-6" : "mt-2"}`}>
        {/* Poster */}
        <div className="relative z-10 w-44 overflow-hidden rounded-lg border border-line md:w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={anime.coverImage.extraLarge} alt={title} className="w-full" />
        </div>

        <div className="md:pt-20">
          <h1 className="text-2xl font-bold sm:text-3xl">{title}</h1>
          {anime.title.native && <p className="text-sm text-muted">{anime.title.native}</p>}

          {/* Each genre links back to the list, pre-filtered */}
          <div className="mt-3 flex flex-wrap gap-2">
            {anime.genres.map((genre) => (
              <Link
                key={genre}
                href={`/?genre=${encodeURIComponent(genre)}`}
                className="rounded-full bg-brand/15 px-3 py-1 text-xs text-brand transition hover:bg-brand/25"
              >
                {genre}
              </Link>
            ))}
          </div>

          <div className="mt-5">
            <WatchlistButton id={anime.id} title={title} cover={anime.coverImage.large} />
          </div>

          <p className="mt-5 max-w-3xl whitespace-pre-line text-sm leading-relaxed text-gray-300">
            {cleanDescription(anime.description)}
          </p>

          <dl className="mt-6 grid max-w-xl grid-cols-[110px_1fr] gap-y-2 text-sm">
            {info.map(([label, value]) =>
              value ? (
                <div key={label} className="contents">
                  <dt className="text-muted">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ) : null
            )}
          </dl>
        </div>
      </div>

      {/* Trailer */}
      {trailerUrl && (
        <section className="mt-10">
          <h2 className="mb-3 border-l-2 border-brand pl-3 text-lg font-semibold">Trailer</h2>
          <div className="aspect-video max-w-3xl overflow-hidden rounded-lg border border-line">
            <iframe
              src={trailerUrl}
              title={`${title} trailer`}
              className="h-full w-full"
              allow="accelerometer; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          </div>
        </section>
      )}

      {/* Recommendations */}
      {recommendations.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-3 border-l-2 border-brand pl-3 text-lg font-semibold">You might also like</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
            {recommendations.map((rec) => (
              <AnimeCard key={rec.id} id={rec.id} title={getTitle(rec)} cover={rec.coverImage.large} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
