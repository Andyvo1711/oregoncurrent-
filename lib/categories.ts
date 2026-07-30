import { CATEGORY_SLUGS, type CategorySlug } from "@/types/article";

export interface CategoryConfig {
  slug: CategorySlug;
  label: string;
  description: string;
}

export const CATEGORIES: CategoryConfig[] = [
  {
    slug: "oregon",
    label: "Oregon",
    description:
      "Reporting from Portland to the coast — local government, housing, education, and community life across the state.",
  },
  {
    slug: "politics",
    label: "Politics",
    description:
      "Statehouse coverage, elections, and policy decisions shaping Oregon from Salem and beyond.",
  },
  {
    slug: "business",
    label: "Business",
    description:
      "Oregon's economy — small business, technology, agriculture, and the people building it.",
  },
  {
    slug: "environment",
    label: "Environment",
    description:
      "Forests, rivers, wildfire, water, and the land management decisions defining Oregon's future.",
  },
  {
    slug: "lifestyle",
    label: "Lifestyle",
    description:
      "Home, family, arts, and the culture and community shaping everyday life in Oregon.",
  },
  {
    slug: "travel",
    label: "Travel",
    description:
      "Journal-style destination guides across the coast, mountains, high desert, and small towns.",
  },
  {
    slug: "beauty-wellness",
    label: "Beauty & Wellness",
    description:
      "Local salons, spas, and wellness businesses — plus the consumer standards Oregon readers expect.",
  },
  {
    slug: "food",
    label: "Food",
    description:
      "Restaurants, coffee, local producers, and the neighborhood dining scenes across Oregon.",
  },
  {
    slug: "sports",
    label: "Sports",
    description:
      "Professional, college, high school, and outdoor sports coverage from around the state.",
  },
  {
    slug: "opinion",
    label: "Opinion",
    description:
      "Editorials, commentary, and guest essays from Oregon writers and community voices.",
  },
];

export const CATEGORY_MAP: Record<CategorySlug, CategoryConfig> = CATEGORIES.reduce(
  (acc, category) => {
    acc[category.slug] = category;
    return acc;
  },
  {} as Record<CategorySlug, CategoryConfig>
);

export function getCategory(slug: string): CategoryConfig | undefined {
  return CATEGORY_MAP[slug as CategorySlug];
}

export function isValidCategory(value: unknown): value is CategorySlug {
  return typeof value === "string" && (CATEGORY_SLUGS as readonly string[]).includes(value);
}
