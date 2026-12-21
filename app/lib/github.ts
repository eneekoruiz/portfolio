import type { ProjectCard, Tx } from "../types";
// The salon booking system is client work: it opens from its card under
// Experience, so the reel keeps to personal and university projects.
const PROJECT_IDS = [
  "recordatorios",
  "passwordmanager",
  "regla",
  "who-are-ya-backend",
  "tabs",
  "rides24ofiziala",
];

const customStacks: Record<string, string[]> = {
  salon: [
    "React",
    "TypeScript",
    "Next.js",
    "Firebase",
    "Google Calendar API",
    "Resend",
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
    "Mongoose",
    "EJS",
    "GitHub Actions",
  ],
  tabs: [
    "JavaScript",
    "Web Audio API",
    "AlphaTab",
    "PWA",
    "Service Worker",
    "Tauri",
    "Playwright",
  ],
  rides24ofiziala: ["Java", "Swing", "JAX-WS", "ObjectDB", "JUnit", "Mockito"],
};

const FALLBACK_TAGS: Record<string, string> = {
  salon: "Reservas",
  recordatorios: "PWA offline-first",
  passwordmanager: "Crypto & WebAuthn",
  regla: "Seguimiento del ciclo",
  "who-are-ya-backend": "Backend / REST API",
  tabs: "Web Audio / DSP",
  rides24ofiziala: "SOAP / Distributed",
};

const FALLBACK_DESCS: Record<string, string> = {
  salon:
    "Reservas sin solapamientos, sincronizadas con Google Calendar y con confirmación por email.",
  recordatorios:
    "PWA offline-first con sincronización incremental, tiempo real por SSE y servidor MCP.",
  passwordmanager:
    "Gestor de contraseñas con AES-256-GCM, PBKDF2 (600.000 iteraciones) y desbloqueo con passkey (WebAuthn PRF).",
  regla:
    "Seguimiento del ciclo menstrual, privado por defecto y sin conexión, con informes en PDF.",
  "who-are-ya-backend":
    "API REST en Node.js, Express y MongoDB, con panel de administración por sesión y CI.",
  tabs:
    "Tablaturas interactivas con AlphaTab, afinador por micrófono con Web Audio y uso completo sin conexión.",
  rides24ofiziala:
    "Proyecto de la carrera: servicio SOAP con JAX-WS, transacciones JPA con rollback y tests con JUnit y Mockito.",
};

/**
 * The translated tags in `projectTags` were written for these projects, in
 * this order. Map them by id: the reel's order changed since, and indexing by
 * position labelled Recordatorios "API de juego".
 */
const TRANSLATED_TAG_INDEX: Record<string, number> = {
  salon: 0,
  "who-are-ya-backend": 1,
  rides24ofiziala: 2,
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
