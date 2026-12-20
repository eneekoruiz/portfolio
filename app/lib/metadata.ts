import type { Metadata } from "next";

const DOMAIN = "https://eneko-ruiz.vercel.app";

export const baseMetadata: Metadata = {
  metadataBase: new URL(DOMAIN),
  title: {
    default: "Eneko Ruiz — Ingeniero de Software · Full Stack y DevOps",
    template: "%s · Eneko Ruiz",
  },
  description:
    "Portfolio de Eneko Ruiz, ingeniero de software full stack y DevOps: proyectos, stack, forma de trabajar y contacto.",
  keywords: [
    "Eneko Ruiz",
    "Software Engineer",
    "Full Stack Developer",
    "DevOps Engineer",
    "Next.js",
    "React Developer",
    "Python Engineer",
    "Java Backend",
    "Web Development",
    "Donostia Software",
    "San Sebastian Developer",
    "TypeScript",
    "Supabase",
    "TailwindCSS",
    "GSAP Animations",
  ],
  authors: [{ name: "Eneko Ruiz", url: DOMAIN }],
  creator: "Eneko Ruiz",
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: DOMAIN,
    siteName: "Eneko Ruiz Portfolio",
    title: "Eneko Ruiz — Full Stack & DevOps · Software Engineer",
    description: "Proyectos seleccionados, experiencia y formas de contacto.",
    images: [
      {
        url: `${DOMAIN}/og.jpg`,
        width: 1200,
        height: 630,
        alt: "Eneko Ruiz Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@eneekoruiz",
    title: "Eneko Ruiz — Full Stack & DevOps Developer",
    images: [`${DOMAIN}/og.jpg`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  // Small files for the tab and the home screen: the 1024 px original
  // (368 KB) was downloaded on every visit just to draw a 16 px favicon.
  icons: {
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon-32.png",
    apple: { url: "/apple-icon.png", sizes: "180x180" },
  },
  alternates: {
    canonical: DOMAIN,
  },
};

export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${DOMAIN}/#person`,
      name: "Eneko Ruiz",
      url: DOMAIN,
      email: "eneekoruiz@gmail.com",
      jobTitle: "Ingeniero de Software · Full Stack y DevOps",
      description:
        "Ingeniero informático y desarrollador full stack y DevOps con experiencia en aplicaciones web.",
      image: `${DOMAIN}/og.jpg`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Donostia-San Sebastián",
        addressRegion: "País Vasco",
        addressCountry: "ES",
      },
      sameAs: [
        "https://github.com/eneekoruiz",
        "https://linkedin.com/in/eneekoruiz",
      ],
      knowsAbout: [
        "JavaScript",
        "TypeScript",
        "React",
        "Next.js",
        "Python",
        "Java",
        "Node.js",
        "PostgreSQL",
        "Docker",
        "CI/CD",
        "GSAP",
        "Framer Motion",

        "Responsive Design",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${DOMAIN}/#website`,
      url: DOMAIN,
      name: "Eneko Ruiz — Portfolio Personal",
      description: "Proyectos seleccionados y experiencia de Eneko Ruiz.",
      author: { "@id": `${DOMAIN}/#person` },
      inLanguage: ["es", "en", "eu"],
    },
  ],
};
