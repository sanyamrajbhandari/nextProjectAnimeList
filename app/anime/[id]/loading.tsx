// Shown instantly while the details page waits for AniList.
export default function Loading() {
  return (
    <div className="animate-pulse">
      <div className="h-40 rounded-lg bg-surface-2 sm:h-56" />
      <div className="mt-6 grid gap-6 md:grid-cols-[220px_1fr]">
        <div className="aspect-[2/3] w-44 rounded-lg bg-surface-2 md:w-full" />
        <div className="space-y-3">
          <div className="h-8 w-2/3 rounded bg-surface-2" />
          <div className="h-4 w-1/3 rounded bg-surface-2" />
          <div className="h-24 rounded bg-surface-2" />
        </div>
      </div>
    </div>
  );
}
