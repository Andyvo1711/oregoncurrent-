import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SafeImage } from "@/components/SafeImage";
import { CategoryLabel } from "@/components/CategoryLabel";
import { formatShortDate } from "@/lib/dates";
import type { ArticleMeta } from "@/types/article";

interface BeautyWellnessSectionProps {
  articles: ArticleMeta[];
}

export function BeautyWellnessSection({ articles }: BeautyWellnessSectionProps) {
  if (articles.length === 0) return null;

  const [featured, ...rest] = articles;
  const supporting = rest.slice(0, 4);

  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-10 md:py-20">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-headline text-2xl text-forest-dark md:text-3xl">Beauty &amp; Wellness</h2>
          <Link
            href="/category/beauty-wellness"
            className="hidden items-center gap-1 text-xs font-semibold uppercase tracking-widest text-clay hover:underline md:inline-flex"
          >
            All Coverage
            <ArrowRight size={13} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-2 md:items-center md:gap-12">
          <Link href={`/article/${featured.slug}`} className="group relative block aspect-[4/3] overflow-hidden">
            <SafeImage
              src={featured.image} position={featured.imagePosition}
              alt={featured.title}
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </Link>
          <div>
            <CategoryLabel category={featured.category} asLink={false} />
            <Link href={`/article/${featured.slug}`} className="group block">
              <h3 className="mt-3 font-headline text-2xl leading-tight text-text-primary group-hover:text-forest md:text-3xl">
                {featured.title}
              </h3>
            </Link>
            {featured.excerpt ? (
              <p className="mt-4 text-base leading-relaxed text-text-secondary">{featured.excerpt}</p>
            ) : null}
            <span className="mt-4 block text-xs text-text-secondary">
              {formatShortDate(featured.date)}
            </span>
          </div>
        </div>

        {supporting.length > 0 ? (
          <div className="mt-12 divide-y divide-border border-t border-border">
            {supporting.map((article) => (
              <Link
                key={article.slug}
                href={`/article/${article.slug}`}
                className="group flex items-center justify-between gap-4 py-4"
              >
                <span className="text-base text-text-primary group-hover:text-forest md:text-lg">
                  {article.title}
                </span>
                <span className="hidden shrink-0 text-xs uppercase tracking-widest text-text-secondary sm:inline">
                  Beauty &amp; Wellness
                </span>
                <span className="shrink-0 text-xs text-text-secondary">
                  {formatShortDate(article.date)}
                </span>
              </Link>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
