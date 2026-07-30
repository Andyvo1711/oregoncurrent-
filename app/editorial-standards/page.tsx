import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Editorial Standards",
  description: `The editorial standards guiding coverage at ${SITE_NAME}.`,
  alternates: { canonical: "/editorial-standards" },
};

export default function EditorialStandardsPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <span className="text-xs font-semibold uppercase tracking-widest text-clay">Standards</span>
      <h1 className="mt-2 font-headline text-4xl text-forest-dark">Editorial Standards</h1>
      <div className="prose-article mt-8">
        <p>
          {SITE_NAME} is committed to accurate, fair, and independent reporting. These standards
          guide how our newsroom approaches every story.
        </p>
        <h2>Accuracy</h2>
        <p>
          We verify facts before publication and correct errors promptly and transparently when
          they occur.
        </p>
        <h2>Independence</h2>
        <p>
          Our reporting is not influenced by advertisers, sponsors, or outside interests. News
          coverage and opinion content are clearly separated.
        </p>
        <h2>Sourcing</h2>
        <p>
          We favor named, on-record sources whenever possible and describe the basis for any
          information attributed to unnamed sources.
        </p>
        <h2>Consumer Reporting</h2>
        <p>
          Coverage of local businesses, including in Beauty &amp; Wellness, is reported and edited
          independently, with a focus on consumer experience, transparency, and accountability.
        </p>
      </div>
    </div>
  );
}
