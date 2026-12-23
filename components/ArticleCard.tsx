import Link from "next/link";
import { SafeImage } from "@/components/SafeImage";
import { CategoryLabel } from "@/components/CategoryLabel";
import { formatShortDate } from "@/lib/dates";
import type { ArticleMeta } from "@/types/article";

interface ArticleCardProps {
  article: ArticleMeta;
  aspect?: "16/9" | "4/3" | "1/1" | "3/4";
  showExcerpt?: boolean;
}

const ASPECT_CLASS: Record<NonNullable<ArticleCardProps["aspect"]>, string> = {
  "16/9": "aspect-video",
  "4/3": "aspect-[4/3]",
  "1/1": "aspect-square",
  "3/4": "aspect-[3/4]",
};

export function ArticleCard({ article, aspect = "4/3", showExcerpt = true }: ArticleCardProps) {
  return (
    <Link href={`/article/${article.slug}`} className="group block">
      <div className={`relative w-full overflow-hidden ${ASPECT_CLASS[aspect]}`}>
        <SafeImage
          src={article.image} position={article.imagePosition}
          alt={article.title}
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="mt-3 flex flex-col gap-1.5">
        <CategoryLabel category={article.category} asLink={false} />
        <h3 className="font-headline text-lg leading-snug text-text-primary group-hover:text-forest md:text-xl">
          {article.title}
        </h3>
        {showExcerpt && article.excerpt ? (
          <p className="line-clamp-2 text-sm text-text-secondary">{article.excerpt}</p>
        ) : null}
        <span className="text-xs text-text-secondary">{formatShortDate(article.date)}</span>
      </div>
    </Link>
  );
}
