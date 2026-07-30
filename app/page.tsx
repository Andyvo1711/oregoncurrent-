import {
  getAllArticles,
  getArticlesByCategory,
  getFeaturedArticles,
  getLatestArticles,
} from "@/lib/articles";
import { HeroCollage } from "@/components/HeroCollage";
import { OregonBrief } from "@/components/OregonBrief";
import { OregonGrid } from "@/components/OregonGrid";
import { EnvironmentFeature } from "@/components/EnvironmentFeature";
import { BusinessSection } from "@/components/BusinessSection";
import { LifestyleFoodSection } from "@/components/LifestyleFoodSection";
import { OregonJourneys } from "@/components/OregonJourneys";
import { BeautyWellnessSection } from "@/components/BeautyWellnessSection";
import { SportsSection } from "@/components/SportsSection";
import { OpinionSection } from "@/components/OpinionSection";
import { Newsletter } from "@/components/Newsletter";

export default function HomePage() {
  const allArticles = getAllArticles();
  const featured = getFeaturedArticles();

  const heroPool = featured.length >= 3 ? featured : allArticles;
  const [heroMain, heroSecondary, heroSupporting] = heroPool;

  if (!heroMain) {
    return (
      <div className="mx-auto max-w-[1400px] px-6 py-24 text-center text-text-secondary">
        No articles are available yet. Add Markdown files to content/articles to get started.
      </div>
    );
  }

  const heroSlugs = new Set([heroMain?.slug, heroSecondary?.slug, heroSupporting?.slug].filter(Boolean));
  const brief = getLatestArticles(14)
    .filter((article) => !heroSlugs.has(article.slug))
    .slice(0, 7);

  const oregonArticles = getArticlesByCategory("oregon");
  const environmentArticles = getArticlesByCategory("environment");
  const businessArticles = getArticlesByCategory("business");
  const lifestyleArticles = getArticlesByCategory("lifestyle");
  const foodArticles = getArticlesByCategory("food");
  const travelArticles = getArticlesByCategory("travel");
  const beautyWellnessArticles = getArticlesByCategory("beauty-wellness");
  const sportsArticles = getArticlesByCategory("sports");
  const opinionArticles = getArticlesByCategory("opinion").slice(0, 3);

  return (
    <>
      <HeroCollage main={heroMain} secondary={heroSecondary} supporting={heroSupporting} />
      <OregonBrief articles={brief} />
      <OregonGrid articles={oregonArticles} />
      <EnvironmentFeature articles={environmentArticles} />
      <BusinessSection articles={businessArticles} />
      <LifestyleFoodSection lifestyle={lifestyleArticles} food={foodArticles} />
      <OregonJourneys articles={travelArticles} />
      <BeautyWellnessSection articles={beautyWellnessArticles} />
      <SportsSection articles={sportsArticles} />
      <OpinionSection articles={opinionArticles} />
      <Newsletter />
    </>
  );
}
