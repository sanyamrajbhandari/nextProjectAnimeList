import Link from "next/link";

type Props = {
  id: number;
  title: string;
  cover: string;
  meta?: string; // the small grey line under the poster
  score?: number | null; // 0-100 from AniList
  children?: React.ReactNode; // optional extras under the card (used on the watchlist page)
};

export default function AnimeCard({ id, title, cover, meta, score, children }: Props) {
  return (
    <div className="group">
      <Link href={`/anime/${id}`} className="block">
        <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-surface-2">
          {/* A plain <img> keeps this demo simple. next/image is a good upgrade later. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={cover}
            alt={title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
          {score ? (
            <span className="absolute right-2 top-2 rounded bg-brand px-1.5 py-0.5 text-xs font-bold text-black">
              {(score / 10).toFixed(1)}
            </span>
          ) : null}
        </div>
        {meta && <p className="mt-2 text-xs text-muted">{meta}</p>}
        <h3 className="line-clamp-2 text-sm font-medium group-hover:text-brand">{title}</h3>
      </Link>
      {children}
    </div>
  );
}
