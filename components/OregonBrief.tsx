import Link from "next/link";
import { getCategory } from "@/lib/categories";
import { formatShortDate } from "@/lib/dates";
import type { ArticleMeta } from "@/types/article";

interface OregonBriefProps {
  articles: ArticleMeta[];
}

export function OregonBrief({ articles }: OregonBriefProps) {
  if (articles.length === 0) return null;

  return (
    <section className="border-b border-border bg-surface">
      <div className="mx-auto max-w-[1400px] px-6 py-14 md:px-10 md:py-16">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-headline text-2xl text-forest-dark md:text-3xl">The Oregon Brief</h2>
          <span className="hidden text-xs uppercase tracking-widest text-text-secondary md:inline">
            Latest Headlines
          </span>
        </div>

        <ol className="mt-8 divide-y divide-border border-y border-border">
          {articles.map((article, index) => {
            const category = getCategory(article.category);
            return (
              <li key={article.slug}>
                <Link
                  href={`/article/${article.slug}`}
                  className="group flex items-center gap-4 py-4 md:gap-6 md:py-5"
                >
                  <span className="font-headline text-lg text-clay md:text-xl">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 text-base text-text-primary group-hover:text-forest md:text-lg">
                    {article.title}
                  </span>
                  <span className="hidden shrink-0 text-xs uppercase tracking-widest text-text-secondary sm:inline">
                    {category?.label ?? article.category}
                  </span>
                  <span className="shrink-0 text-xs text-text-secondary">
                    {formatShortDate(article.date)}
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
