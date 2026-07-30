# Oregon Current

**News, Life and the Oregon Way.**

An airy, nature-inspired editorial news website for the state of Oregon, built with Next.js App Router, TypeScript, and Tailwind CSS. Content is authored entirely in Markdown — no database, no CMS, no authentication.

## Tech Stack

- Next.js 16 (App Router, Turbopack)
- TypeScript
- Tailwind CSS v4
- Markdown content with `gray-matter` frontmatter
- `remark` / `remark-html` for article rendering
- `lucide-react` for icons

## Getting Started

Install dependencies and start the dev server:

```bash
npm install
npm run dev
```

The site runs at [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run build
npm start
```

`npm run build` performs a full static/SSG build with TypeScript type-checking and ESLint — it should complete with no errors.

### Lint

```bash
npm run lint
```

## Environment Variables

Set `NEXT_PUBLIC_SITE_URL` to your deployed site URL (used for canonical URLs, sitemap, robots.txt, and Open Graph tags):

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

If unset, the site safely falls back to `http://localhost:3000`.

## Content System

All articles live in `content/articles/` as individual Markdown files with YAML frontmatter:

```yaml
---
title: "Article Headline"
slug: "article-headline"
excerpt: "One or two sentence summary."
date: "2026-07-30"
author: "Oregon Current Staff"
category: "oregon"
image: "https://images.unsplash.com/photo-xxxxx"
featured: false
breaking: false
tags:
  - Oregon
  - Community
---

Article body in Markdown...
```

- `slug` must match the filename (without `.md`).
- `category` must be one of: `oregon`, `politics`, `business`, `environment`, `lifestyle`, `travel`, `beauty-wellness`, `food`, `sports`, `opinion`.
- `date` must be `YYYY-MM-DD`. Invalid or missing dates render as "Date unavailable" instead of crashing.
- Malformed articles (missing required fields, bad category, duplicate slug) are skipped with a console warning rather than breaking the build.

The site ships with 43 original sample articles distributed across all ten categories.

## Project Structure

```
app/                  Routes (App Router)
  api/search/         Search API endpoint
  article/[slug]/     Article pages
  category/[category]/  Category pages
  search/              Search results page
  about/, contact/, privacy/, terms/, editorial-standards/, corrections/
  sitemap.ts, robots.ts
components/           Shared UI components (homepage sections, header, footer, etc.)
content/articles/     Markdown article content
lib/                  Data access, search, dates, metadata utilities
types/                Shared TypeScript types
public/               Static assets, including the local placeholder image
```

## Design System

- Warm off-white backgrounds (`#f1f0ea` / `#faf9f5`), forest green as the primary brand color, clay orange used sparingly for labels, links, and small accents.
- `DM Serif Display` for headlines and editorial copy, `Manrope` for navigation, metadata, and body text.
- Every homepage section (Hero Collage, The Oregon Brief, Oregon, Environment, Business, Lifestyle & Food, Oregon Journeys, Beauty & Wellness, Sports, Opinion) uses its own distinct layout rather than a repeated card grid.

## Deployment

### Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Set the `NEXT_PUBLIC_SITE_URL` environment variable to your production domain.
4. Deploy — no additional configuration is required.

### Git

```bash
git init
git add .
git commit -m "Initial Oregon Current website"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```
