import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About",
  description: `About ${SITE_NAME}, an independent Pacific Northwest publication covering news and life across Oregon.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <span className="text-xs font-semibold uppercase tracking-widest text-clay">About</span>
      <h1 className="mt-2 font-headline text-4xl text-forest-dark">{SITE_NAME}</h1>
      <div className="prose-article mt-8">
        <p>
          {SITE_NAME} is an independent digital publication covering news, culture, environment,
          travel, food, business, and community life across the state of Oregon. Our mission is to
          report clearly and honestly on the people, places, and decisions shaping life here — from
          Portland neighborhoods to coastal towns, high-desert communities, and the Willamette
          Valley in between.
        </p>
        <p>
          We believe local journalism should feel like it belongs to the place it covers. Our
          reporting reflects Oregon&apos;s relationship with its landscape, its independent spirit,
          and the everyday concerns of the communities we serve: housing, local government,
          small business, the outdoors, and the culture that makes each corner of the state
          distinct.
        </p>
        <h2>Our Approach</h2>
        <p>
          {SITE_NAME} is built around clear, accessible reporting and editorial commentary. We
          separate news coverage from opinion and label commentary clearly, so readers always
          know what they&apos;re reading.
        </p>
      </div>
    </div>
  );
}
