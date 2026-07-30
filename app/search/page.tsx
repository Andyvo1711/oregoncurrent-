import type { Metadata } from "next";
import { Search } from "lucide-react";
import { searchArticles } from "@/lib/search";
import { SearchResultRow } from "@/components/SearchResultRow";
import { SearchForm } from "@/components/SearchForm";
import { SITE_NAME } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Search",
  description: `Search news, culture, environment, travel, food, and community stories on ${SITE_NAME}.`,
  alternates: { canonical: "/search" },
};

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q } = await searchParams;
  const query = typeof q === "string" ? q : "";
  const results = query ? searchArticles(query) : [];

  return (
    <div className="mx-auto max-w-3xl px-6 py-14 md:px-0">
      <span className="text-xs font-semibold uppercase tracking-widest text-clay">Search</span>
      <h1 className="mt-3 font-headline text-3xl text-forest-dark md:text-4xl">
        Search Oregon Current
      </h1>

      <div className="mt-8">
        <SearchForm initialQuery={query} />
      </div>

      <div className="mt-10">
        {!query ? (
          <p className="flex items-center gap-2 text-sm text-text-secondary">
            <Search size={15} aria-hidden="true" />
            Enter a keyword to search articles by title, topic, or tag.
          </p>
        ) : results.length === 0 ? (
          <p className="text-sm text-text-secondary">
            No stories matched &ldquo;{query}&rdquo;. Try a different search term.
          </p>
        ) : (
          <>
            <p className="mb-2 text-xs uppercase tracking-widest text-text-secondary">
              {results.length} {results.length === 1 ? "result" : "results"} for &ldquo;{query}&rdquo;
            </p>
            <div className="flex flex-col">
              {results.map((article) => (
                <SearchResultRow key={article.slug} article={article} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
