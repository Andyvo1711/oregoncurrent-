import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Corrections",
  description: `How ${SITE_NAME} handles corrections to published articles.`,
  alternates: { canonical: "/corrections" },
};

export default function CorrectionsPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <span className="text-xs font-semibold uppercase tracking-widest text-clay">Standards</span>
      <h1 className="mt-2 font-headline text-4xl text-forest-dark">Corrections</h1>
      <div className="prose-article mt-8">
        <p>
          {SITE_NAME} corrects factual errors promptly. When a correction is made, we note the
          change and, where appropriate, explain what was updated and why.
        </p>
        <h2>Requesting a Correction</h2>
        <p>
          If you believe an article contains an error, contact our editorial team with the
          article title, a link if available, and a description of the issue.
        </p>
        <p>corrections@oregoncurrent.example</p>
      </div>
    </div>
  );
}
