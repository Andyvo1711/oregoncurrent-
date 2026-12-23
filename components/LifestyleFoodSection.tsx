import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SafeImage } from "@/components/SafeImage";
import { CategoryLabel } from "@/components/CategoryLabel";
import { formatShortDate } from "@/lib/dates";
import type { ArticleMeta } from "@/types/article";

interface LifestyleFoodSectionProps {
  lifestyle: ArticleMeta[];
  food: ArticleMeta[];
}

export function LifestyleFoodSection({ lifestyle, food }: LifestyleFoodSectionProps) {
  if (lifestyle.length === 0 && food.length === 0) return null;

  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-10 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 md:gap-0 md:divide-x md:divide-border">
          <div className="md:pr-12">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="font-headline text-2xl text-forest-dark md:text-3xl">Lifestyle</h2>
              <Link
                href="/category/lifestyle"
                className="hidden items-center gap-1 text-xs font-semibold uppercase tracking-widest text-clay hover:underline md:inline-flex"
              >
                More
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 flex flex-col gap-8">
              {lifestyle.slice(0, 3).map((article, index) => (
                <Link
                  key={article.slug}
                  href={`/article/${article.slug}`}
                  className={`group flex gap-5 ${index === 0 ? "flex-col" : ""}`}
                >
                  <div
                    className={`relative shrink-0 overflow-hidden ${
                      index === 0 ? "aspect-square w-full" : "aspect-square w-28"
                    }`}
                  >
                    <SafeImage
                      src={article.image} position={article.imagePosition}
                      alt={article.title}
                      fill
                      sizes={index === 0 ? "(min-width: 768px) 45vw, 100vw" : "112px"}
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <CategoryLabel category={article.category} asLink={false} />
                    <h3
                      className={`font-headline leading-snug text-text-primary group-hover:text-forest ${
                        index === 0 ? "text-2xl" : "text-lg"
                      }`}
                    >
                      {article.title}
                    </h3>
                    {index === 0 && article.excerpt ? (
                      <p className="text-sm text-text-secondary">{article.excerpt}</p>
                    ) : null}
                    <span className="text-xs text-text-secondary">{formatShortDate(article.date)}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="md:pl-12">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="font-headline text-2xl text-forest-dark md:text-3xl">Food</h2>
              <Link
                href="/category/food"
                className="hidden items-center gap-1 text-xs font-semibold uppercase tracking-widest text-clay hover:underline md:inline-flex"
              >
                More
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 flex flex-col gap-8">
              {food.slice(0, 3).map((article, index) => (
                <Link
                  key={article.slug}
                  href={`/article/${article.slug}`}
                  className={`group flex gap-5 ${index === 0 ? "flex-col" : ""}`}
                >
                  <div
                    className={`relative shrink-0 overflow-hidden ${
                      index === 0 ? "aspect-[4/3] w-full" : "aspect-[4/3] w-32"
                    }`}
                  >
                    <SafeImage
                      src={article.image} position={article.imagePosition}
                      alt={article.title}
                      fill
                      sizes={index === 0 ? "(min-width: 768px) 45vw, 100vw" : "128px"}
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <CategoryLabel category={article.category} asLink={false} />
                    <h3
                      className={`font-headline leading-snug text-text-primary group-hover:text-forest ${
                        index === 0 ? "text-2xl" : "text-lg"
                      }`}
                    >
                      {article.title}
                    </h3>
                    {index === 0 && article.excerpt ? (
                      <p className="text-sm text-text-secondary">{article.excerpt}</p>
                    ) : null}
                    <span className="text-xs text-text-secondary">{formatShortDate(article.date)}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
