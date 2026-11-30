"use client";

import { useRouter } from "next/navigation";
import { FORMAT_OPTIONS, GENRES, SORT_OPTIONS, STATUS_OPTIONS } from "@/lib/constants";
import type { SearchFilters } from "@/types/anime";

const fieldClass =
  "mt-1 w-full rounded-md border border-line bg-surface-2 px-3 py-2 text-sm text-white outline-none focus:border-brand";

type SelectProps = {
  label: string;
  name: string;
  value: string; // the currently applied value
  options: readonly { value: string; label: string }[];
  allLabel?: string; // text for the "no filter" option; leave out for no such option
};

// A labelled dropdown. Uncontrolled: it starts at `value` and the browser keeps track after that.
function Select({ label, name, value, options, allLabel }: SelectProps) {
  return (
    <label className="block text-xs text-muted">
      {label}
      <select name={name} defaultValue={value} className={fieldClass}>
        {allLabel && <option value="">{allLabel}</option>}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export default function FilterPanel({ filters }: { filters: SearchFilters }) {
  const router = useRouter();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); // stop the browser from reloading the page

    // FormData reads every input that has a "name" attribute
    const formData = new FormData(event.currentTarget);
    const params = new URLSearchParams();
    for (const [key, value] of formData.entries()) {
      // Only keep filters the user actually filled in, so the URL stays short
      if (typeof value === "string" && value.trim() !== "") params.set(key, value.trim());
    }

    // The URL is our state. BrowseView reads it and fetches new results.
    // We don't copy "page", so every new search starts on page 1.
    const query = params.toString();
    router.push(query ? `/?${query}` : "/");
  }

  return (
    <aside className="order-first self-start rounded-lg border border-line bg-surface p-4 lg:sticky lg:top-20 lg:order-none">
      <h2 className="mb-4 border-l-2 border-brand pl-3 text-sm font-semibold">Advanced search</h2>

      <form onSubmit={handleSubmit} className="space-y-3">
        <label className="block text-xs text-muted">
          Search
          <input
            name="search"
            defaultValue={filters.search}
            placeholder="Search anime..."
            className={fieldClass}
          />
        </label>

        <Select label="Genre" name="genre" value={filters.genre} options={GENRES.map((g) => ({ value: g, label: g }))} allLabel="Any genre" />
        <Select label="Status" name="status" value={filters.status} options={STATUS_OPTIONS} allLabel="Any status" />
        <Select label="Type" name="format" value={filters.format} options={FORMAT_OPTIONS} allLabel="Any type" />
        <Select label="Sort by" name="sort" value={filters.sort} options={SORT_OPTIONS} />

        <button
          type="submit"
          className="w-full rounded-md bg-brand py-2 text-sm font-semibold text-black transition hover:brightness-110"
        >
          Filter search
        </button>
        <button
          type="button"
          onClick={() => router.push("/")}
          className="w-full rounded-md border border-line py-2 text-sm text-muted transition hover:text-white"
        >
          Reset
        </button>
      </form>
    </aside>
  );
}
