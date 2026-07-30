"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Search } from "lucide-react";
import { CATEGORIES } from "@/lib/categories";
import { MobileMenu } from "@/components/MobileMenu";
import { SearchModal } from "@/components/SearchModal";

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto grid max-w-[1400px] grid-cols-[auto_1fr_auto] items-center gap-4 px-5 py-3 md:px-10 md:py-4">
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          className="flex items-center gap-2 rounded-full p-2 text-text-secondary transition-colors hover:text-clay"
        >
          <Menu size={20} aria-hidden="true" />
          <span className="hidden text-xs font-semibold uppercase tracking-widest sm:inline">Menu</span>
        </button>

        <Link href="/" className="justify-self-center text-center leading-none">
          <span className="hidden font-headline text-2xl tracking-[0.12em] text-forest md:block md:text-[1.7rem]">
            OREGON
            <br />
            CURRENT
          </span>
          <span className="font-headline text-xl tracking-[0.1em] text-forest md:hidden">
            OREGON CURRENT
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          aria-label="Open search"
          className="flex items-center justify-self-end gap-2 rounded-full p-2 text-text-secondary transition-colors hover:text-clay"
        >
          <span className="hidden text-xs font-semibold uppercase tracking-widest sm:inline">Search</span>
          <Search size={19} aria-hidden="true" />
        </button>
      </div>

      <nav
        aria-label="Primary"
        className="no-scrollbar mx-auto hidden max-w-[1400px] items-center justify-center gap-7 overflow-x-auto border-t border-border px-6 py-2.5 text-[13px] font-medium text-text-secondary md:flex md:px-10"
      >
        <Link
          href="/"
          className={`shrink-0 border-b-2 pb-1.5 pt-1 transition-colors ${
            pathname === "/" ? "border-clay text-text-primary" : "border-transparent hover:text-text-primary"
          }`}
        >
          Home
        </Link>
        {CATEGORIES.map((category) => {
          const href = `/category/${category.slug}`;
          const active = pathname === href;
          return (
            <Link
              key={category.slug}
              href={href}
              className={`shrink-0 border-b-2 pb-1.5 pt-1 transition-colors ${
                active ? "border-clay text-text-primary" : "border-transparent hover:text-text-primary"
              }`}
            >
              {category.label}
            </Link>
          );
        })}
      </nav>

      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
