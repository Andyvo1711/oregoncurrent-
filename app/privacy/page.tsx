import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${SITE_NAME}.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <span className="text-xs font-semibold uppercase tracking-widest text-clay">Legal</span>
      <h1 className="mt-2 font-headline text-4xl text-forest-dark">Privacy Policy</h1>
      <div className="prose-article mt-8">
        <p>
          {SITE_NAME} respects the privacy of its readers. This policy explains, in plain terms,
          what information we collect and how it is used.
        </p>
        <h2>Information We Collect</h2>
        <p>
          If you subscribe to our newsletter, we collect the email address you provide. We do not
          sell reader data to third parties.
        </p>
        <h2>Cookies</h2>
        <p>
          Our site may use basic cookies to support core functionality. We do not use cookies for
          third-party advertising tracking.
        </p>
        <h2>Contact</h2>
        <p>
          Questions about this policy can be directed to privacy@oregoncurrent.example.
        </p>
      </div>
    </div>
  );
}
