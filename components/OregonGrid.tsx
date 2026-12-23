import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SafeImage } from "@/components/SafeImage";
import { CategoryLabel } from "@/components/CategoryLabel";
import { formatShortDate } from "@/lib/dates";
import type { ArticleMeta } from "@/types/article";

interface OregonGridProps {
  articles: ArticleMeta[];
}

export function OregonGrid({ articles }: OregonGridProps) {
  if (articles.length === 0) return null;

  const [large, tall, medium, smallA, smallB] = articles;

  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-[1400px] px-6 py-14 md:px-10 md:py-16">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-headline text-2xl text-forest-dark md:text-3xl">Oregon</h2>
          <Link
            href="/category/oregon"
            className="hidden items-center gap-1 text-xs font-semibold uppercase tracking-widest text-clay hover:underline md:inline-flex"
          >
            All Oregon Stories
            <ArrowRight size={13} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 flex flex-col gap-8 md:grid md:grid-cols-12 md:items-stretch md:gap-6">
          {large ? (
            <Link href={`/article/${large.slug}`} className="group block md:col-span-5">
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <SafeImage
                  src={large.image} position={large.imagePosition}
                  alt={large.title}
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="mt-4 flex flex-col gap-2">
                <CategoryLabel category={large.category} asLink={false} />
                <h3 className="font-headline text-2xl leading-snug text-text-primary group-hover:text-forest">
                  {large.title}
                </h3>
                {large.excerpt ? (
                  <p className="line-clamp-2 text-sm text-text-secondary">{large.excerpt}</p>
                ) : null}
                <span className="text-xs text-text-secondary">{formatShortDate(large.date)}</span>
              </div>
            </Link>
          ) : null}

          {tall ? (
            <Link
              href={`/article/${tall.slug}`}
              className="group flex flex-col justify-between border-t border-border pt-6 md:col-span-3 md:border-t-0 md:border-l md:pl-6 md:pt-0"
            >
              <div className="flex flex-col gap-3">
                <CategoryLabel category={tall.category} asLink={false} />
                <h3 className="font-headline text-2xl leading-tight text-text-primary group-hover:text-forest">
                  {tall.title}
                </h3>
                {tall.excerpt ? (
                  <p className="text-sm leading-relaxed text-text-secondary">{tall.excerpt}</p>
                ) : null}
              </div>
              <span className="mt-6 text-xs text-text-secondary">{formatShortDate(tall.date)}</span>
            </Link>
          ) : null}

          <div className="flex flex-col gap-6 md:col-span-4">
            {medium ? (
              <Link href={`/article/${medium.slug}`} className="group flex gap-4">
                <div className="relative aspect-[4/3] w-2/5 shrink-0 overflow-hidden">
                  <SafeImage
                    src={medium.image} position={medium.imagePosition}
                    alt={medium.title}
                    fill
                    sizes="220px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <CategoryLabel category={medium.category} asLink={false} />
                  <h3 className="font-headline text-lg leading-snug text-text-primary group-hover:text-forest">
                    {medium.title}
                  </h3>
                  <span className="text-xs text-text-secondary">{formatShortDate(medium.date)}</span>
                </div>
              </Link>
            ) : null}

            <div className="grid grid-cols-2 gap-4 border-t border-border pt-6">
              {[smallA, smallB].map((item) =>
                item ? (
                  <Link key={item.slug} href={`/article/${item.slug}`} className="group block">
                    <CategoryLabel category={item.category} asLink={false} />
                    <h4 className="mt-2 font-headline text-base leading-snug text-text-primary group-hover:text-forest">
                      {item.title}
                    </h4>
                    <span className="mt-2 block text-xs text-text-secondary">
                      {formatShortDate(item.date)}
                    </span>
                  </Link>
                ) : null
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
