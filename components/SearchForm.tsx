"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";

interface SearchFormProps {
  initialQuery?: string;
}

export function SearchForm({ initialQuery = "" }: SearchFormProps) {
  const [query, setQuery] = useState(initialQuery);
  const router = useRouter();

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const trimmed = query.trim();
    router.push(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : "/search");
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-3 border-b-2 border-forest pb-3">
      <Search size={20} className="shrink-0 text-forest" aria-hidden="true" />
      <label htmlFor="search-page-input" className="sr-only">
        Search articles
      </label>
      <input
        id="search-page-input"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search by title, topic, or tag"
        className="w-full bg-transparent text-lg text-text-primary placeholder:text-text-secondary focus:outline-none"
      />
      <button
        type="submit"
        className="shrink-0 bg-forest px-4 py-2 text-sm font-semibold text-surface transition-colors hover:bg-forest-dark"
      >
        Search
      </button>
    </form>
  );
}
