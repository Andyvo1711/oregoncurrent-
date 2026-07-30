"use client";

import Link from "next/link";
import { useEffect } from "react";
import { X } from "lucide-react";
import { CATEGORIES } from "@/lib/categories";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-start">
      <button
        type="button"
        aria-label="Close menu"
        onClick={onClose}
        className="absolute inset-0 bg-forest-dark/40"
      />
      <div className="relative flex h-full w-full max-w-sm flex-col overflow-y-auto bg-surface p-6 shadow-xl">
        <div className="flex items-center justify-between">
          <span className="font-headline text-xl tracking-wide text-forest">OREGON CURRENT</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="rounded-full p-2 text-text-secondary hover:text-clay"
          >
            <X size={22} aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile" className="mt-10 flex flex-col gap-1">
          <Link
            href="/"
            onClick={onClose}
            className="border-b border-border py-3 text-lg text-text-primary hover:text-clay"
          >
            Home
          </Link>
          {CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              href={`/category/${category.slug}`}
              onClick={onClose}
              className="border-b border-border py-3 text-lg text-text-primary hover:text-clay"
            >
              {category.label}
            </Link>
          ))}
        </nav>

        <div className="mt-auto pt-10 text-xs uppercase tracking-widest text-text-secondary">
          News, Life and the Oregon Way.
        </div>
      </div>
    </div>
  );
}
