import Link from "next/link";
import { formatShortDate } from "@/lib/dates";
import { initials } from "@/lib/utils";
import type { ArticleMeta } from "@/types/article";

interface OpinionSectionProps {
  articles: ArticleMeta[];
}

export function OpinionSection({ articles }: OpinionSectionProps) {
  if (articles.length === 0) return null;

  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-10 md:py-20">
        <h2 className="font-headline text-2xl text-forest-dark md:text-3xl">Opinion</h2>

        <div className="mt-8 flex flex-col divide-y divide-border border-t border-border">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/article/${article.slug}`}
              className="group flex gap-5 py-8 first:pt-8"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest text-sm font-semibold text-surface">
                {initials(article.author)}
              </span>
              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold uppercase tracking-widest text-clay">
                  {article.tags[0] ?? "Editorial"}
                </span>
                <h3 className="font-headline text-2xl leading-snug text-text-primary group-hover:text-forest md:text-3xl">
                  {article.title}
                </h3>
                {article.excerpt ? (
                  <p className="max-w-2xl text-sm leading-relaxed text-text-secondary md:text-base">
                    {article.excerpt}
                  </p>
                ) : null}
                <span className="mt-1 text-xs text-text-secondary">
                  By {article.author} &middot; {formatShortDate(article.date)}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
