import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticlesByCategory } from "@/lib/articles";
import { CATEGORIES, getCategory } from "@/lib/categories";
import { buildCategoryMetadata } from "@/lib/metadata";
import { SafeImage } from "@/components/SafeImage";
import { CategoryLabel } from "@/components/CategoryLabel";
import { ArticleCard } from "@/components/ArticleCard";
import { LoadMoreArticles } from "@/components/LoadMoreArticles";
import { formatShortDate } from "@/lib/dates";
import type { ArticleMeta, CategorySlug } from "@/types/article";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export function generateStaticParams() {
  return CATEGORIES.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return buildCategoryMetadata(category.label, category.description, category.slug);
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const articles = getArticlesByCategory(category.slug);
  const isDark = category.slug === "environment";

  if (articles.length === 0) {
    return (
      <div className={isDark ? "bg-forest text-surface" : ""}>
        <CategoryHeader category={category} dark={isDark} />
        <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-10">
          <p className="text-text-secondary">No stories have been published in this category yet.</p>
        </div>
      </div>
    );
  }

  const [featured, ...rest] = articles;

  return (
    <div>
      <CategoryHeader category={category} dark={isDark} />
      <div className="mx-auto max-w-[1400px] px-6 py-14 md:px-10">
        <CategoryBody categorySlug={category.slug} featured={featured} rest={rest} />
      </div>
    </div>
  );
}

function CategoryHeader({
  category,
  dark,
}: {
  category: { label: string; description: string; slug: string };
  dark: boolean;
}) {
  if (dark) {
    return (
      <div className="bg-forest text-surface">
        <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-10 md:py-20">
          <span className="text-xs font-semibold uppercase tracking-widest text-clay">Section</span>
          <h1 className="mt-3 font-headline text-4xl text-surface md:text-5xl">{category.label}</h1>
          <p className="mt-4 max-w-2xl text-sm text-surface/75 md:text-base">{category.description}</p>
          <Link
            href="/search"
            className="mt-6 inline-block text-sm text-surface/75 underline underline-offset-4 hover:text-clay"
          >
            Search all stories
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1400px] border-b border-border px-6 pb-8 pt-14 md:px-10">
      <span className="text-xs font-semibold uppercase tracking-widest text-clay">Section</span>
      <h1 className="mt-3 font-headline text-3xl text-forest-dark md:text-4xl">{category.label}</h1>
      <p className="mt-3 max-w-2xl text-sm text-text-secondary md:text-base">{category.description}</p>
      <Link
        href="/search"
        className="mt-4 inline-block text-sm text-text-secondary underline underline-offset-4 hover:text-clay"
      >
        Search all stories
      </Link>
    </div>
  );
}

function CategoryBody({
  categorySlug,
  featured,
  rest,
}: {
  categorySlug: CategorySlug;
  featured: ArticleMeta;
  rest: ArticleMeta[];
}) {
  if (categorySlug === "opinion") {
    return (
      <div>
        <FeaturedMinimal article={featured} />
        <div className="mt-4 flex flex-col divide-y divide-border border-t border-border">
          {rest.map((article) => (
            <Link key={article.slug} href={`/article/${article.slug}`} className="group flex items-center justify-between gap-4 py-5">
              <span className="font-headline text-lg text-text-primary group-hover:text-forest md:text-xl">
                {article.title}
              </span>
              <span className="shrink-0 text-xs text-text-secondary">{formatShortDate(article.date)}</span>
            </Link>
          ))}
        </div>
      </div>
    );
  }

  if (categorySlug === "travel") {
    return (
      <div>
        <FeaturedPanoramic article={featured} />
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {rest.slice(0, 6).map((article) => (
            <ArticleCard key={article.slug} article={article} aspect="4/3" />
          ))}
        </div>
        <div className="mt-8">
          <LoadMoreArticles articles={rest.slice(6)} pageSize={6} />
        </div>
      </div>
    );
  }

  if (categorySlug === "beauty-wellness") {
    return (
      <div>
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div className="relative aspect-[4/3] w-full overflow-hidden">
            <SafeImage src={featured.image} position={featured.imagePosition} alt={featured.title} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" priority />
          </div>
          <div>
            <CategoryLabel category={featured.category} asLink={false} />
            <Link href={`/article/${featured.slug}`} className="group block">
              <h2 className="mt-2 font-headline text-2xl leading-tight text-text-primary group-hover:text-forest md:text-3xl">
                {featured.title}
              </h2>
            </Link>
            {featured.excerpt ? <p className="mt-3 text-text-secondary">{featured.excerpt}</p> : null}
          </div>
        </div>
        <div className="mt-10 divide-y divide-border border-t border-border">
          {rest.map((article) => (
            <Link key={article.slug} href={`/article/${article.slug}`} className="group flex items-center justify-between gap-4 py-4">
              <span className="text-base text-text-primary group-hover:text-forest md:text-lg">{article.title}</span>
              <span className="shrink-0 text-xs text-text-secondary">{formatShortDate(article.date)}</span>
            </Link>
          ))}
        </div>
      </div>
    );
  }

  if (categorySlug === "food" || categorySlug === "lifestyle") {
    return (
      <div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {[featured, ...rest.slice(0, 5)].map((article) => (
            <ArticleCard key={article.slug} article={article} aspect={categorySlug === "food" ? "4/3" : "1/1"} />
          ))}
        </div>
        <div className="mt-8">
          <LoadMoreArticles
            articles={rest.slice(5)}
            pageSize={6}
            aspect={categorySlug === "food" ? "4/3" : "1/1"}
          />
        </div>
      </div>
    );
  }

  if (categorySlug === "business") {
    return (
      <div>
        <FeaturedTypography article={featured} />
        <div className="mt-8 flex flex-col divide-y divide-border border-t border-border">
          {rest.map((article) => (
            <Link key={article.slug} href={`/article/${article.slug}`} className="group flex flex-col gap-1.5 py-6">
              <CategoryLabel category={article.category} asLink={false} />
              <span className="font-headline text-xl text-text-primary group-hover:text-forest md:text-2xl">
                {article.title}
              </span>
              {article.excerpt ? <span className="text-sm text-text-secondary">{article.excerpt}</span> : null}
              <span className="text-xs text-text-secondary">{formatShortDate(article.date)}</span>
            </Link>
          ))}
        </div>
      </div>
    );
  }

  // oregon, politics, sports — split feature + list
  return (
    <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
      <FeaturedStandard article={featured} />
      <LoadMoreArticles articles={rest} pageSize={6} columns="grid-cols-1" />
    </div>
  );
}

function FeaturedStandard({ article }: { article: ArticleMeta }) {
  return (
    <Link href={`/article/${article.slug}`} className="group block">
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <SafeImage
          src={article.image} position={article.imagePosition}
          alt={article.title}
          fill
          priority
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="mt-4 flex flex-col gap-2">
        <CategoryLabel category={article.category} asLink={false} />
        <h2 className="font-headline text-2xl leading-snug text-text-primary group-hover:text-forest md:text-3xl">
          {article.title}
        </h2>
        {article.excerpt ? <p className="text-sm text-text-secondary md:text-base">{article.excerpt}</p> : null}
        <span className="text-xs text-text-secondary">{formatShortDate(article.date)}</span>
      </div>
    </Link>
  );
}

function FeaturedPanoramic({ article }: { article: ArticleMeta }) {
  return (
    <Link href={`/article/${article.slug}`} className="group block">
      <div className="relative aspect-[21/9] w-full overflow-hidden">
        <SafeImage
          src={article.image} position={article.imagePosition}
          alt={article.title}
          fill
          priority
          sizes="100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="mt-5 max-w-2xl">
        <CategoryLabel category={article.category} asLink={false} />
        <h2 className="mt-2 font-headline text-2xl leading-tight text-text-primary md:text-4xl">
          {article.title}
        </h2>
      </div>
    </Link>
  );
}

function FeaturedMinimal({ article }: { article: ArticleMeta }) {
  return (
    <Link href={`/article/${article.slug}`} className="group mb-10 block max-w-3xl border-b border-border pb-8">
      <span className="text-xs font-semibold uppercase tracking-widest text-clay">Editorial</span>
      <h2 className="mt-3 font-headline text-3xl leading-tight text-text-primary group-hover:text-forest md:text-4xl">
        {article.title}
      </h2>
      {article.excerpt ? (
        <p className="mt-4 text-base text-text-secondary md:text-lg">{article.excerpt}</p>
      ) : null}
      <div className="mt-4 flex items-center gap-3 text-sm text-text-secondary">
        <span>{article.author}</span>
        <span aria-hidden="true">&middot;</span>
        <span>{formatShortDate(article.date)}</span>
      </div>
    </Link>
  );
}

function FeaturedTypography({ article }: { article: ArticleMeta }) {
  return (
    <Link href={`/article/${article.slug}`} className="group block max-w-3xl">
      <CategoryLabel category={article.category} asLink={false} />
      <h2 className="mt-3 font-headline text-3xl leading-tight text-text-primary group-hover:text-forest md:text-4xl">
        {article.title}
      </h2>
      {article.excerpt ? (
        <p className="mt-4 text-base leading-relaxed text-text-secondary md:text-lg">{article.excerpt}</p>
      ) : null}
      <span className="mt-4 block text-xs text-text-secondary">{formatShortDate(article.date)}</span>
    </Link>
  );
}
