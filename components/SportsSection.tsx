import Link from "next/link";
import { SafeImage } from "@/components/SafeImage";
import { CategoryLabel } from "@/components/CategoryLabel";
import { formatShortDate } from "@/lib/dates";
import type { ArticleMeta } from "@/types/article";

interface SportsSectionProps {
  articles: ArticleMeta[];
}

const SAMPLE_SCORES = [
  { home: "Timbers", homeScore: 2, away: "Sounders", awayScore: 1, note: "Final" },
  { home: "Ducks", homeScore: 24, away: "Beavers", awayScore: 17, note: "Final" },
  { home: "Trail Blazers", homeScore: 108, away: "Jazz", awayScore: 101, note: "Final" },
  { home: "Volcanoes", homeScore: 5, away: "Emeralds", awayScore: 3, note: "Final" },
];

export function SportsSection({ articles }: SportsSectionProps) {
  if (articles.length === 0) return null;

  const [lead, ...rest] = articles;
  const supporting = rest.slice(0, 2);

  return (
    <section className="border-b border-border bg-surface">
      <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-10 md:py-20">
        <h2 className="font-headline text-2xl text-forest-dark md:text-3xl">Sports</h2>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <Link href={`/article/${lead.slug}`} className="group block">
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <SafeImage
                  src={lead.image} position={lead.imagePosition}
                  alt={lead.title}
                  fill
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="mt-4">
                <CategoryLabel category={lead.category} asLink={false} />
                <h3 className="mt-2 font-headline text-2xl leading-snug text-text-primary group-hover:text-forest md:text-3xl">
                  {lead.title}
                </h3>
                {lead.excerpt ? (
                  <p className="mt-2 text-sm text-text-secondary md:text-base">{lead.excerpt}</p>
                ) : null}
                <span className="mt-3 block text-xs text-text-secondary">
                  {formatShortDate(lead.date)}
                </span>
              </div>
            </Link>

            {supporting.length > 0 ? (
              <div className="mt-10 grid gap-6 border-t border-border pt-8 sm:grid-cols-2">
                {supporting.map((article) => (
                  <Link key={article.slug} href={`/article/${article.slug}`} className="group block">
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <SafeImage
                        src={article.image} position={article.imagePosition}
                        alt={article.title}
                        fill
                        sizes="(min-width: 640px) 30vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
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

          <div className="border border-border bg-background p-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-clay">
              Scoreboard
            </span>
            <ul className="mt-5 flex flex-col divide-y divide-border">
              {SAMPLE_SCORES.map((game) => (
                <li key={`${game.home}-${game.away}`} className="flex items-center justify-between py-3">
                  <div className="text-sm text-text-primary">
                    <p>{game.home}</p>
                    <p className="mt-1">{game.away}</p>
                  </div>
                  <div className="text-right text-sm font-semibold text-text-primary">
                    <p>{game.homeScore}</p>
                    <p className="mt-1">{game.awayScore}</p>
                  </div>
                  <span className="ml-4 shrink-0 text-xs uppercase tracking-widest text-text-secondary">
                    {game.note}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
