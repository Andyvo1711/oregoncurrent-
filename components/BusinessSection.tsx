import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";
import { CategoryLabel } from "@/components/CategoryLabel";
import { formatShortDate } from "@/lib/dates";
import type { ArticleMeta } from "@/types/article";

interface BusinessSectionProps {
  articles: ArticleMeta[];
}

export function BusinessSection({ articles }: BusinessSectionProps) {
  if (articles.length === 0) return null;

  const [headline, reportA, reportB, panel] = articles;

  return (
    <section className="border-b border-border bg-surface">
      <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-10 md:py-20">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-headline text-2xl text-forest-dark md:text-3xl">Business</h2>
          <Link
            href="/category/business"
            className="hidden items-center gap-1 text-xs font-semibold uppercase tracking-widest text-clay hover:underline md:inline-flex"
          >
            All Business Coverage
            <ArrowRight size={13} aria-hidden="true" />
          </Link>
        </div>

        {headline ? (
          <Link href={`/article/${headline.slug}`} className="group mt-8 block max-w-3xl">
            <CategoryLabel category={headline.category} asLink={false} />
            <h3 className="mt-3 font-headline text-3xl leading-tight text-text-primary group-hover:text-forest md:text-4xl">
              {headline.title}
            </h3>
            {headline.excerpt ? (
              <p className="mt-4 text-base leading-relaxed text-text-secondary md:text-lg">
                {headline.excerpt}
              </p>
            ) : null}
            <span className="mt-4 block text-xs text-text-secondary">
              {formatShortDate(headline.date)}
            </span>
          </Link>
        ) : null}

        <div className="mt-10 grid gap-10 border-t border-border pt-10 md:grid-cols-2">
          {[reportA, reportB].map((article) =>
            article ? (
              <Link key={article.slug} href={`/article/${article.slug}`} className="group block">
                <CategoryLabel category={article.category} asLink={false} />
                <h4 className="mt-2 font-headline text-xl leading-snug text-text-primary group-hover:text-forest">
                  {article.title}
                </h4>
                {article.excerpt ? (
                  <p className="mt-2 line-clamp-2 text-sm text-text-secondary">{article.excerpt}</p>
                ) : null}
                <span className="mt-3 block text-xs text-text-secondary">
                  {formatShortDate(article.date)}
                </span>
              </Link>
            ) : null
          )}
        </div>

        <div className="mt-10 grid gap-6 border-t border-border pt-10 md:grid-cols-[1.4fr_1fr]">
          {panel ? (
            <Link
              href={`/article/${panel.slug}`}
              className="group block border border-border p-6 md:p-8"
            >
              <Quote size={20} className="text-clay" aria-hidden="true" />
              <p className="mt-4 font-headline text-xl leading-snug text-text-primary group-hover:text-forest md:text-2xl">
                {panel.title}
              </p>
              {panel.excerpt ? (
                <p className="mt-3 text-sm leading-relaxed text-text-secondary">{panel.excerpt}</p>
              ) : null}
              <span className="mt-4 block text-xs uppercase tracking-widest text-text-secondary">
                Analysis &middot; {formatShortDate(panel.date)}
              </span>
            </Link>
          ) : null}

          <div className="border border-border bg-surface-muted p-6 md:p-8">
            <span className="text-xs font-semibold uppercase tracking-widest text-clay">
              Economy Note
            </span>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary">
              Oregon&apos;s statewide unemployment rate held near{" "}
              <span className="font-semibold text-text-primary">4.1%</span> this quarter, as hiring
              in health care and outdoor recreation offset softer manufacturing numbers.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
