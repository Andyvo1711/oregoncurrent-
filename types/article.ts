export const CATEGORY_SLUGS = [
  "oregon",
  "politics",
  "business",
  "environment",
  "lifestyle",
  "travel",
  "beauty-wellness",
  "food",
  "sports",
  "opinion",
] as const;

export type CategorySlug = (typeof CATEGORY_SLUGS)[number];

export interface ArticleFrontmatter {
  title: string;
  slug: string;
  excerpt: string;
  category: CategorySlug;
  date: string;
  author: string;
  image: string;
  /** CSS object-position for cropped covers, e.g. "50% 20%". */
  imagePosition?: string;
  featured: boolean;
  breaking: boolean;
  tags: string[];
}

export interface ArticleMeta extends ArticleFrontmatter {
  filePath: string;
  readingTime: number;
}

export interface Article extends ArticleMeta {
  rawContent: string;
  contentHtml: string;
}
