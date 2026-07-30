import { ArticleCard } from "@/components/ArticleCard";
import type { ArticleMeta } from "@/types/article";

interface RelatedArticlesProps {
  articles: ArticleMeta[];
}

export function RelatedArticles({ articles }: RelatedArticlesProps) {
  if (articles.length === 0) return null;

  return (
    <div className="border-t border-border pt-10">
      <div className="flex items-center gap-3">
        <span className="rule-clay" aria-hidden="true" />
        <h2 className="text-xs font-semibold uppercase tracking-widest text-text-secondary">
          Related Stories
        </h2>
      </div>
      <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} aspect="4/3" showExcerpt={false} />
        ))}
      </div>
    </div>
  );
}
