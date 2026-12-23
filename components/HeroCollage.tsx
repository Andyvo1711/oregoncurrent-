import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SafeImage } from "@/components/SafeImage";
import { CategoryLabel } from "@/components/CategoryLabel";
import { formatArticleDate } from "@/lib/dates";
import type { ArticleMeta } from "@/types/article";

interface HeroCollageProps {
  main: ArticleMeta;
  secondary?: ArticleMeta;
  supporting?: ArticleMeta;
}

export function HeroCollage({ main, secondary, supporting }: HeroCollageProps) {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-[1400px] px-6 pt-10 md:px-10 md:pt-14">
        <div className="grid gap-5 md:grid-cols-12 md:gap-6">
          <Link
            href={`/article/${main.slug}`}
            className="group relative block aspect-[4/3] overflow-hidden md:col-span-7 md:aspect-auto md:row-span-2"
          >
            <SafeImage
              src={main.image} position={main.imagePosition}
              alt={main.title}
              fill
              priority
              sizes="(min-width: 768px) 60vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </Link>

          {secondary ? (
            <Link
              href={`/article/${secondary.slug}`}
              className="group flex flex-col justify-center gap-3 border-t border-border pt-5 md:col-span-5 md:border-t-0 md:pt-0"
            >
              <CategoryLabel category={secondary.category} asLink={false} />
              <h3 className="font-headline text-xl leading-snug text-text-primary group-hover:text-forest md:text-2xl">
                {secondary.title}
              </h3>
              {secondary.excerpt ? (
                <p className="line-clamp-3 text-sm text-text-secondary">{secondary.excerpt}</p>
              ) : null}
              <span className="text-xs text-text-secondary">{formatArticleDate(secondary.date)}</span>
            </Link>
          ) : (
            <div className="hidden md:col-span-5 md:block" />
          )}

          {supporting ? (
            <Link
              href={`/article/${supporting.slug}`}
              className="group relative block aspect-video overflow-hidden md:col-span-5"
            >
              <SafeImage
                src={supporting.image} position={supporting.imagePosition}
                alt={supporting.title}
                fill
                sizes="(min-width: 768px) 35vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-forest-dark/80 px-4 py-3">
                <p className="line-clamp-2 text-sm font-medium text-surface">{supporting.title}</p>
              </div>
            </Link>
          ) : (
            <div className="hidden md:col-span-5 md:block" />
          )}
        </div>

        <div className="mt-8 max-w-3xl border-t border-border pt-8 pb-10 md:mt-10 md:pb-14">
          <CategoryLabel category={main.category} />
          <h1 className="mt-3 font-headline text-3xl leading-[1.1] text-text-primary md:text-5xl">
            {main.title}
          </h1>
          {main.excerpt ? (
            <p className="mt-4 text-base leading-relaxed text-text-secondary md:text-lg">
              {main.excerpt}
            </p>
          ) : null}
          <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-text-secondary">
            <span>{formatArticleDate(main.date)}</span>
            <Link
              href={`/article/${main.slug}`}
              className="inline-flex items-center gap-1.5 font-semibold text-clay hover:underline underline-offset-4"
            >
              Read the Story
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
