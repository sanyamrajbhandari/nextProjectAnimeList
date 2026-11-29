import Link from "next/link";
import React from "react";

type Props = {
  id: number;
  title: string;
  cover: string;
  meta?: string;
  score?: number | null;
  children?: React.ReactNode; // optional extras
};

function AnimeCard({ id, title, cover, meta, score, children }: Props) {
  return (
    <div>
      <Link href={`/anime/${id}`} className="block">
        <div>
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

export default AnimeCard;
