import type { ProjectCard, Tx } from "../types";
// The salon booking system is client work: it opens from its card under
// Experience, so the reel keeps to personal and university projects.
const PROJECT_IDS = [
  "recordatorios",
  "passwordmanager",
  "regla",
  "who-are-ya-backend",
  "rides24ofiziala",
  "spotshare-parking",
  "pke-web",
];

const customStacks: Record<string, string[]> = {
  "ana-peluquera": [
    "React",
    "Firebase",
    "Node.js",
    "Google Calendar API",
    "Tailwind",
    "Vercel",
  ],
  recordatorios: [
    "React",
    "TypeScript",
    "PWA",
    "Zustand",
    "IndexedDB",
    "Node.js",
    "Prisma",
    "PostgreSQL",
  ],
  passwordmanager: [
    "React",
    "TypeScript",
    "Web Crypto",
    "AES-GCM",
    "WebAuthn",
    "IndexedDB",
    "Firebase",
  ],
  regla: [
    "React",
    "TypeScript",
    "Tailwind",
    "Node.js",
    "PostgreSQL",
    "JWT",
    "Capacitor",
  ],
  "who-are-ya-backend": [
    "Node.js",
    "Express",
    "MongoDB",
    "JWT",
    "REST API",
    "GitHub Actions",
  ],
  rides24ofiziala: ["Java", "JAX-WS", "ObjectDB", "Swing", "SOAP", "JUnit"],
  "spotshare-parking": [
    "TypeScript",
    "SonarCloud",
    "NestJS",
    "Docker",
    "PostgreSQL",
    "CI/CD",
  ],
  "pke-web": [
    "React",
    "Tailwind",
    "A11y",
    "Semantic HTML",
    "Semantic UI",
    "Jest",
  ],
};

const FALLBACK_TAGS: Record<string, string> = {
  "ana-peluquera": "Booking & CMS",
  recordatorios: "PWA offline-first",
  passwordmanager: "Crypto & WebAuthn",
  regla: "Seguimiento del ciclo",
  "who-are-ya-backend": "Backend / REST API",
  rides24ofiziala: "SOAP / Distributed",
  "spotshare-parking": "Cloud / NestJS",
  "pke-web": "A11y / Frontend",
};

const FALLBACK_DESCS: Record<string, string> = {
  "ana-peluquera":
    "Sistema de reservas online y CMS con sincronización en Google Calendar.",
  recordatorios:
    "PWA offline-first con sincronización incremental, tiempo real por SSE y servidor MCP.",
  passwordmanager:
    "Gestor de contraseñas con AES-256-GCM, PBKDF2 (600.000 iteraciones) y desbloqueo con passkey (WebAuthn PRF).",
  regla:
    "Seguimiento del ciclo menstrual, privado por defecto y sin conexión, con informes en PDF.",
  "who-are-ya-backend":
    "Backend RESTful de alto rendimiento en Node.js, Express y MongoDB.",
  rides24ofiziala:
    "Arquitectura distribuida SOAP con JAX-WS y concurrencia pesimista en Java.",
  "spotshare-parking":
    "Plataforma de estacionamiento con NestJS, Docker y control de concurrencia optimista.",
  "pke-web":
    "Interfaz web altamente accesible cumpliendo con estándares WCAG 2.1 AA.",
};

/**
 * The translated tags in `projectTags` were written for these projects, in
 * this order. Map them by id: the reel's order changed since, and indexing by
 * position labelled Recordatorios "API de juego".
 */
const TRANSLATED_TAG_INDEX: Record<string, number> = {
  "ana-peluquera": 0,
  "who-are-ya-backend": 1,
  rides24ofiziala: 2,
  "spotshare-parking": 3,
  "pke-web": 4,
};

/** Curated work is independent of GitHub uptime and request latency. */
export function getFeaturedProjects(t: Tx): ProjectCard[] {
  return PROJECT_IDS.map((id, index) => ({
    n: String(index + 1).padStart(2, "0"),
    name: id,
    tag:
      (id in TRANSLATED_TAG_INDEX ? t.projectTags[TRANSLATED_TAG_INDEX[id]] : undefined) ??
      FALLBACK_TAGS[id] ??
      "Software Engineering",
    year: "2026",
    size: "—",
    desc: FALLBACK_DESCS[id] ?? "",
    langs: customStacks[id] ?? [],
    challenge: "",
    architecture: "Eneko Ruiz",
    outcome: "",
  }));
}
