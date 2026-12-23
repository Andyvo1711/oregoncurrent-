import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SafeImage } from "@/components/SafeImage";
import { formatShortDate } from "@/lib/dates";
import type { ArticleMeta } from "@/types/article";

interface OregonJourneysProps {
  articles: ArticleMeta[];
}

export function OregonJourneys({ articles }: OregonJourneysProps) {
  if (articles.length === 0) return null;

  const [featured, ...rest] = articles;
  const smaller = rest.slice(0, 3);

  return (
    <section className="border-b border-border bg-surface">
      <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-10 md:py-20">
        <span className="text-xs font-semibold uppercase tracking-widest text-clay">Travel</span>
        <h2 className="mt-2 font-headline text-2xl text-forest-dark md:text-3xl">Oregon Journeys</h2>

        <Link href={`/article/${featured.slug}`} className="group mt-8 block">
          <div className="relative aspect-[21/9] w-full overflow-hidden">
            <SafeImage
              src={featured.image} position={featured.imagePosition}
              alt={featured.title}
              fill
              sizes="100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span className="absolute left-0 top-0 bg-forest-dark px-4 py-2 font-headline text-2xl text-surface">
              01
            </span>
          </div>
          <div className="mt-5 max-w-2xl">
            <h3 className="font-headline text-2xl leading-tight text-text-primary group-hover:text-forest md:text-3xl">
              {featured.title}
            </h3>
            {featured.excerpt ? (
              <p className="mt-3 text-base leading-relaxed text-text-secondary">{featured.excerpt}</p>
            ) : null}
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-clay hover:underline underline-offset-4">
              Explore the Guide
              <ArrowRight size={15} aria-hidden="true" />
            </span>
          </div>
        </Link>

        {smaller.length > 0 ? (
          <div className="mt-14 grid gap-8 border-t border-border pt-10 sm:grid-cols-3">
            {smaller.map((article, index) => (
              <Link key={article.slug} href={`/article/${article.slug}`} className="group block">
                <div className="flex items-center gap-3">
                  <span className="font-headline text-lg text-clay">
                    {String(index + 2).padStart(2, "0")}
                  </span>
                  <div className="relative aspect-[4/3] w-16 shrink-0 overflow-hidden">
                    <SafeImage src={article.image} position={article.imagePosition} alt={article.title} fill sizes="64px" className="object-cover" />
                  </div>
                </div>
                <h4 className="mt-3 font-headline text-lg leading-snug text-text-primary group-hover:text-forest">
                  {article.title}
                </h4>
                <span className="mt-2 block text-xs text-text-secondary">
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
