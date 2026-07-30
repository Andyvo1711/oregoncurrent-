import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms of use for ${SITE_NAME}.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <span className="text-xs font-semibold uppercase tracking-widest text-clay">Legal</span>
      <h1 className="mt-2 font-headline text-4xl text-forest-dark">Terms of Use</h1>
      <div className="prose-article mt-8">
        <p>
          By accessing {SITE_NAME}, you agree to the following terms. This site is provided for
          informational and editorial purposes.
        </p>
        <h2>Content Use</h2>
        <p>
          Articles published on {SITE_NAME} are the property of their respective authors and
          {" "}
          {SITE_NAME}. Reproduction without permission is not permitted.
        </p>
        <h2>No Warranty</h2>
        <p>
          Content is provided &ldquo;as is&rdquo; without warranties of any kind. {SITE_NAME} makes
          reasonable efforts to ensure accuracy but cannot guarantee it in every case.
        </p>
        <h2>Changes</h2>
        <p>These terms may be updated from time to time. Continued use of the site constitutes acceptance of any changes.</p>
      </div>
    </div>
  );
}
