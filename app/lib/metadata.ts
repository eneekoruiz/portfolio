import type { Metadata } from "next";

const DOMAIN = "https://eneko-ruiz.vercel.app";

export const baseMetadata: Metadata = {
  metadataBase: new URL(DOMAIN),
  title: {
    default: "Eneko Ruiz — Desarrollador Full Stack · React, TypeScript, Node.js",
    template: "%s · Eneko Ruiz",
  },
  description:
    "Portfolio de Eneko Ruiz, desarrollador full stack (React, TypeScript, Node.js): experiencia, proyectos, stack y contacto.",
  keywords: [
    "Eneko Ruiz",
    "Full Stack Developer",
    "Desarrollador Full Stack",
    "Junior Developer",
    "React",
    "Next.js",
    "Node.js",
    "PostgreSQL",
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
    title: "Eneko Ruiz — Desarrollador Full Stack · React, TypeScript, Node.js",
    description: "Experiencia, proyectos seleccionados y contacto.",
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
    title: "Eneko Ruiz — Desarrollador Full Stack · React, TypeScript, Node.js",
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
      jobTitle: "Desarrollador Full Stack",
      description:
        "Desarrollador full stack (React, TypeScript, Node.js) con prácticas en una startup y proyectos web para clientes, y con la mira puesta en DevOps. Termina el Grado en Ingeniería Informática (UPV/EHU, mención en Ingeniería del Software) en marzo de 2027.",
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
        "Vitest",
        "Playwright",
        "Vercel",
        "JavaScript",
        "Python",
        "Java",
        "Docker",
        "CI/CD",
        "PyTorch",
        "Hugging Face",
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
