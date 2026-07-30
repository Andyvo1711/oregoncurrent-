import Link from "next/link";
import { getCategory } from "@/lib/categories";
import type { CategorySlug } from "@/types/article";

interface CategoryLabelProps {
  category: CategorySlug;
  asLink?: boolean;
  tone?: "clay" | "forest" | "cream";
  className?: string;
}

export function CategoryLabel({ category, asLink = true, tone = "clay", className = "" }: CategoryLabelProps) {
  const config = getCategory(category);
  if (!config) return null;

  const toneClass =
    tone === "forest" ? "text-forest" : tone === "cream" ? "text-surface" : "text-clay";

  const classes = `text-xs font-semibold uppercase tracking-widest ${toneClass} ${className}`;

  if (!asLink) {
    return <span className={classes}>{config.label}</span>;
  }

  return (
    <Link href={`/category/${config.slug}`} className={`${classes} hover:underline underline-offset-4`}>
      {config.label}
    </Link>
  );
}
