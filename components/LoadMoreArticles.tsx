"use client";

import { useState } from "react";
import { ArticleCard } from "@/components/ArticleCard";
import type { ArticleMeta } from "@/types/article";

interface LoadMoreArticlesProps {
  articles: ArticleMeta[];
  pageSize?: number;
  aspect?: "16/9" | "4/3" | "1/1" | "3/4";
  columns?: string;
}

export function LoadMoreArticles({
  articles,
  pageSize = 6,
  aspect = "4/3",
  columns = "sm:grid-cols-2 lg:grid-cols-3",
}: LoadMoreArticlesProps) {
  const [visible, setVisible] = useState(pageSize);

  if (articles.length === 0) {
    return <p className="text-sm text-text-secondary">No additional stories yet.</p>;
  }

  const shown = articles.slice(0, visible);
  const hasMore = visible < articles.length;

  return (
    <div>
      <div className={`grid gap-8 ${columns}`}>
        {shown.map((article) => (
          <ArticleCard key={article.slug} article={article} aspect={aspect} />
        ))}
      </div>
      {hasMore ? (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setVisible((current) => current + pageSize)}
            className="border border-forest px-6 py-3 text-sm font-semibold text-forest transition-colors hover:bg-forest hover:text-surface"
          >
            Load More
          </button>
        </div>
      ) : null}
    </div>
  );
}
