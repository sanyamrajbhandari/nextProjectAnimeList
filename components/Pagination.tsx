"use client";

import { useRouter, useSearchParams } from "next/navigation";

type Props = {
  page: number;
  hasNext: boolean; // AniList tells us if there is another page
};

export default function Pagination({ page, hasNext }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();

  function goToPage(newPage: number) {
    // Copy the current filters, then change only the page number
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(newPage));
    router.push(`/?${params.toString()}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const buttonClass =
    "rounded-md border border-line px-4 py-2 text-sm transition hover:border-brand hover:text-brand disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-line disabled:hover:text-inherit";

  return (
    <div className="mt-8 flex items-center justify-center gap-4">
      <button onClick={() => goToPage(page - 1)} disabled={page <= 1} className={buttonClass}>
        « Previous
      </button>
      <span className="text-sm text-muted">Page {page}</span>
      <button onClick={() => goToPage(page + 1)} disabled={!hasNext} className={buttonClass}>
        Next »
      </button>
    </div>
  );
}
