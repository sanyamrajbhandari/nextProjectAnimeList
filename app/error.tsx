"use client";

// Shown if something throws while rendering a page, e.g. AniList is down.
// Next.js gives us a reset() function that tries rendering again.
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="py-24 text-center">
      <h1 className="text-2xl font-bold">Something went wrong</h1>
      <p className="mt-2 text-muted">AniList might be busy. Give it a moment and try again.</p>
      <button onClick={reset} className="mt-6 rounded-md bg-brand px-4 py-2 text-sm font-semibold text-black">
        Try again
      </button>
    </div>
  );
}
