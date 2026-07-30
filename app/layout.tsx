import type { Metadata } from "next";
import { DM_Serif_Display, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { EditionBar } from "@/components/EditionBar";
import { Footer } from "@/components/Footer";
import { buildBaseMetadata } from "@/lib/metadata";
import { getSiteUrl, SITE_NAME, SITE_TAGLINE } from "@/lib/utils";

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dm-serif",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = buildBaseMetadata();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const siteUrl = getSiteUrl();

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsMediaOrganization",
    name: SITE_NAME,
    url: siteUrl,
    logo: `${siteUrl}/placeholder-image.svg`,
    slogan: SITE_TAGLINE,
    areaServed: {
      "@type": "State",
      name: "Oregon",
    },
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: siteUrl,
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteUrl}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <html lang="en" className={`${dmSerif.variable} ${manrope.variable}`}>
      <body className="flex min-h-screen flex-col bg-background text-text-primary antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <Header />
        <EditionBar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
