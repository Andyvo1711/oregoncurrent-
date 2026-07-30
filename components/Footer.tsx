import Link from "next/link";
import { Facebook, Instagram, Twitter } from "lucide-react";
import { CATEGORIES } from "@/lib/categories";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/utils";

const INFO_LINKS = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Editorial Standards", href: "/editorial-standards" },
  { label: "Corrections", href: "/corrections" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Sitemap", href: "/sitemap.xml" },
];

export function Footer() {
  return (
    <footer className="bg-forest-dark text-surface">
      <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-10 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <span className="font-headline text-2xl tracking-[0.1em]">OREGON CURRENT</span>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-surface/70">{SITE_TAGLINE}</p>
            <div className="mt-8 flex items-center gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Oregon Current on Facebook"
                className="rounded-full border border-surface/25 p-2 text-surface/80 transition-colors hover:border-clay hover:text-clay"
              >
                <Facebook size={16} aria-hidden="true" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Oregon Current on Instagram"
                className="rounded-full border border-surface/25 p-2 text-surface/80 transition-colors hover:border-clay hover:text-clay"
              >
                <Instagram size={16} aria-hidden="true" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Oregon Current on Twitter"
                className="rounded-full border border-surface/25 p-2 text-surface/80 transition-colors hover:border-clay hover:text-clay"
              >
                <Twitter size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-clay">Sections</span>
            <ul className="mt-5 flex flex-col gap-3 text-sm text-surface/80">
              {CATEGORIES.map((category) => (
                <li key={category.slug}>
                  <Link href={`/category/${category.slug}`} className="transition-colors hover:text-clay">
                    {category.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-clay">Information</span>
            <ul className="mt-5 flex flex-col gap-3 text-sm text-surface/80">
              {INFO_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-clay">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-surface/15 pt-6 text-xs text-surface/60 md:flex-row md:items-center md:justify-between">
          <span>
            &copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </span>
          <span>An independent Oregon publication.</span>
        </div>
      </div>
    </footer>
  );
}
