import Link from "next/link";

// Shown when we call notFound() or visit a URL that doesn't exist
export default function NotFound() {
  return (
    <div className="py-24 text-center">
      <h1 className="text-3xl font-bold">
        404 <span className="text-brand">· Not found</span>
      </h1>
      <p className="mt-2 text-muted">We couldn&apos;t find that page.</p>
      <Link href="/" className="mt-6 inline-block rounded-md bg-brand px-4 py-2 text-sm font-semibold text-black">
        Back to browse
      </Link>
    </div>
  );
}
