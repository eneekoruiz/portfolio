import type { Metadata } from "next";
import { DOMAIN, EMAIL, GITHUB, LINKEDIN } from "../data/links";
import type { Lang } from "../i18n/config";
import type { Dictionary } from "../i18n/types";

export function siteMetadata(lang: Lang, t: Dictionary): Metadata {
  const title = `Eneko Ruiz · ${t.role}`;
  const description = t.about.text;
  const images = [{ url: "/og.jpg", width: 1200, height: 630, alt: title }];
  return {
    metadataBase: new URL(DOMAIN),
    title: { default: title, template: "%s · Eneko Ruiz" },
    description,
    authors: [{ name: "Eneko Ruiz", url: DOMAIN }],
    creator: "Eneko Ruiz",
    openGraph: { type: "website", locale: lang, url: DOMAIN, siteName: "Eneko Ruiz", title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
    robots: { index: true, follow: true, googleBot: { "max-image-preview": "large" } },
    // Small files for the tab and the home screen.
    icons: {
      icon: [
        { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
        { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      ],
      shortcut: "/favicon-32.png",
      apple: { url: "/apple-icon.png", sizes: "180x180" },
    },
    alternates: { canonical: DOMAIN },
  };
}

/** Who the page is about, for search engines. */
export const jsonLd = (lang: Lang, t: Dictionary) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${DOMAIN}/#person`,
      name: "Eneko Ruiz",
      url: DOMAIN,
      email: EMAIL,
      jobTitle: t.role,
      description: t.about.text,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Donostia-San Sebastián",
        addressRegion: "País Vasco",
        addressCountry: "ES",
      },
      sameAs: [GITHUB, LINKEDIN],
      knowsLanguage: ["es", "eu", "en"],
      knowsAbout: [
        "TypeScript",
        "React",
        "Next.js",
        "Node.js",
        "Express",
        "PostgreSQL",
        "Prisma",
        "Supabase",
        "Firebase",
        "Tailwind CSS",
        "GitHub Actions",
        "CodeQL",
        "Gitleaks",
        "Vitest",
        "Playwright",
        "Vercel",
        "Docker",
        "Python",
        "Java",
        "PyTorch",
        "Hugging Face",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${DOMAIN}/#website`,
      url: DOMAIN,
      name: "Eneko Ruiz",
      author: { "@id": `${DOMAIN}/#person` },
      inLanguage: lang,
    },
  ],
});
