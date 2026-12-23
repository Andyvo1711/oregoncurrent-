import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SafeImage } from "@/components/SafeImage";
import { formatShortDate } from "@/lib/dates";
import type { ArticleMeta } from "@/types/article";

interface EnvironmentFeatureProps {
  articles: ArticleMeta[];
}

export function EnvironmentFeature({ articles }: EnvironmentFeatureProps) {
  if (articles.length === 0) return null;

  const [feature, ...rest] = articles;
  const supporting = rest.slice(0, 3);

  return (
    <section className="bg-forest text-surface">
      <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-10 md:py-20">
        <span className="text-xs font-semibold uppercase tracking-widest text-clay">Environment</span>

        <div className="mt-6 grid gap-8 md:grid-cols-2 md:items-center md:gap-12">
          <Link href={`/article/${feature.slug}`} className="group relative block aspect-video overflow-hidden">
            <SafeImage
              src={feature.image} position={feature.imagePosition}
              alt={feature.title}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </Link>

          <div>
            <Link href={`/article/${feature.slug}`} className="group block">
              <h2 className="font-headline text-3xl leading-tight text-surface group-hover:text-clay md:text-4xl">
                {feature.title}
              </h2>
            </Link>
            {feature.excerpt ? (
              <p className="mt-4 text-base leading-relaxed text-surface/75 md:text-lg">
                {feature.excerpt}
              </p>
            ) : null}
            <div className="mt-6 flex items-center gap-4 text-sm text-surface/60">
              <span>{formatShortDate(feature.date)}</span>
              <Link
                href={`/article/${feature.slug}`}
                className="inline-flex items-center gap-1.5 font-semibold text-clay hover:underline underline-offset-4"
              >
                Read the Full Report
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {supporting.length > 0 ? (
          <div className="mt-14 grid gap-8 border-t border-surface/15 pt-10 sm:grid-cols-3">
            {supporting.map((article) => (
              <Link key={article.slug} href={`/article/${article.slug}`} className="group block">
                <span className="rule-clay" aria-hidden="true" />
                <h3 className="mt-4 font-headline text-lg leading-snug text-surface group-hover:text-clay">
                  {article.title}
                </h3>
                <span className="mt-3 block text-xs uppercase tracking-widest text-surface/50">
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
