/**
 * The projects, one record each: everything that is the same in every
 * language. What they say lives in i18n/<lang>.ts, under `cases`.
 */
export const REEL = [
  "recordatorios",
  "passwordmanager",
  "helen",
  "regla",
  "who-are-ya-backend",
  "tabs",
  "rides24ofiziala",
] as const;

/** Client work: it opens from Experience, not from the reel. */
export const CLIENTS = ["salon", "nutricion", "deportista", "eventos", "disenadora"] as const;

export type ProjectId = (typeof REEL)[number] | (typeof CLIENTS)[number];

/** What a product is shown on. */
export type Device = "phone" | "tablet" | "laptop";

/**
 * The website of a person. Their name would say nothing about the project, so
 * each language says what it is (`names` in i18n/<lang>.ts).
 */
export type OwnedId = "nutricion" | "disenadora";

export interface Project {
  /** The name of the product, as its own site writes it. Null for the website of a person. */
  name: string | null;
  /** Which of the cover's faces it is set in. */
  face: "serif" | "stone" | "mono";
  /**
   * How wide its longest word is in that face, in ems: it is what lets the name
   * fit any place. tests/names.spec.mjs measures it. Null when the name is.
   */
  wide: number | null;
  kind: "personal" | "university" | "client";
  /** The colour of its sand, unlike any other. White text on it passes 4.5:1. */
  tone: string;
  /** Its sand is black: a button of that colour would not be seen on its screen. */
  night?: true;
  stack: readonly string[];
  /** Null when the code belongs to a client. */
  repo: string | null;
  /** Where anybody can try it. Null: a Java desktop app has nowhere to be, and Helen only opens for me. */
  site: string | null;
  /** Its captures (public/projects), or none. */
  media: boolean;
  /** What it is shown on: on a small screen the first one, on a large one both. */
  devices: readonly [Device, Device?];
  /** The path something takes through the code, step by step. */
  flow: readonly string[];
  /** Where the sample in data/snippets comes from. */
  file: string;
}

const GITHUB = "https://github.com/eneekoruiz";

export const PROJECTS: Record<ProjectId, Project> = {
  recordatorios: {
    name: "Recordatorios Élite",
    face: "serif",
    wide: 4.82,
    kind: "personal",
    tone: "#2859c6",
    stack: ["React", "TypeScript", "PWA", "IndexedDB", "Zustand", "Node.js", "Express", "Prisma", "PostgreSQL", "Server-Sent Events", "JWT", "MCP", "Gemini"],
    repo: `${GITHUB}/recordatorios`,
    site: "https://recordatorios-delta.vercel.app",
    media: true,
    devices: ["phone", "laptop"],
    flow: ["IndexedDB", "/api/sync/push", "Express · Prisma", "PostgreSQL", "Server-Sent Events"],
    file: "src/sync/syncManager.ts",
  },
  passwordmanager: {
    name: "Contras 2",
    face: "mono",
    wide: 3.87,
    kind: "personal",
    tone: "#005a44",
    stack: ["React", "TypeScript", "Web Crypto", "AES-256-GCM", "PBKDF2", "WebAuthn PRF", "IndexedDB", "Firebase", "Framer Motion", "Vitest", "Playwright"],
    repo: `${GITHUB}/passwordmanager`,
    site: "https://contras-2.vercel.app/demo/",
    media: true,
    devices: ["laptop", "phone"],
    flow: ["master password | passkey", "PBKDF2 · 600 000", "AES-256-GCM", "IndexedDB", "Firebase"],
    file: "src/crypto/CryptoVault.ts",
  },
  helen: {
    name: "Helen",
    face: "stone",
    wide: 3.48,
    kind: "personal",
    tone: "#946c12",
    stack: ["Next.js", "React", "TypeScript", "Gemini", "WebGL", "Zod", "PWA", "Server-Sent Events", "Node.js", "Vitest", "Playwright"],
    repo: `${GITHUB}/helen`,
    site: null,
    media: true,
    devices: ["tablet", "phone"],
    flow: ["POST /api/chat", "Gemini", "tool · Zod", "proposal · HMAC", "WhatsApp · Gmail · PC"],
    file: "web/src/server/think.ts",
  },
  regla: {
    name: "Ayudándonos",
    face: "serif",
    wide: 4.82,
    kind: "personal",
    tone: "#bb3576",
    stack: ["React", "TypeScript", "Tailwind CSS", "Capacitor", "Node.js", "Express", "PostgreSQL", "JWT"],
    repo: `${GITHUB}/regla`,
    site: "https://ayudandonos.vercel.app",
    media: true,
    devices: ["phone", "phone"],
    flow: ["localStorage", "median ± 7", "EWMA 1.35ⁿ", "PDF"],
    file: "src/services/predictiveEngine.ts",
  },
  "who-are-ya-backend": {
    name: "Who Are Ya?",
    face: "stone",
    wide: 2.38,
    kind: "university",
    tone: "#462a8e",
    stack: ["Node.js", "Express", "MongoDB", "Mongoose", "EJS", "GitHub Actions"],
    repo: `${GITHUB}/who-are-ya-backend`,
    site: "https://who-are-ya-backend.onrender.com",
    media: true,
    devices: ["laptop", "phone"],
    flow: ["GET /api/players", "Mongoose", "populate(team, league)", "JSON"],
    file: "src/controllers/players.controller.js",
  },
  tabs: {
    name: "Tabs & Chords",
    face: "serif",
    wide: 2.42,
    kind: "personal",
    tone: "#b63e0c",
    stack: ["JavaScript", "Web Audio API", "AlphaTab", "PWA", "Service Worker", "Tauri", "Playwright", "axe-core"],
    repo: `${GITHUB}/tabs`,
    site: "https://tabsandchords.vercel.app",
    media: true,
    devices: ["tablet", "phone"],
    flow: ["PlayAlongModel", "PlayAlongEngine", "currentTime + 0.14 s", "Web Audio"],
    file: "src/playalong/PlayAlongEngine.js",
  },
  rides24ofiziala: {
    name: "Rides24",
    face: "mono",
    wide: 3.87,
    kind: "university",
    tone: "#2f7287",
    stack: ["Java", "Swing", "JAX-WS", "JPA", "ObjectDB", "JUnit", "Mockito"],
    repo: `${GITHUB}/Rides24ofiziala`,
    site: null,
    media: false,
    devices: ["laptop"],
    flow: ["Swing", "JAX-WS · SOAP", "BLFacade", "JPA · rollback", "ObjectDB"],
    file: "src/main/java/dataAccess/DataAccess.java",
  },
  salon: {
    name: "AGL Beauty Salon",
    face: "serif",
    wide: 2.41,
    kind: "client",
    tone: "#715049",
    stack: ["Next.js", "React", "TypeScript", "Firebase", "Google Calendar API", "Resend"],
    repo: null,
    site: "https://agpeluqueria.vercel.app",
    media: true,
    devices: ["phone", "tablet"],
    flow: ["p1 · p2 · p3", "isSlotAvailable()", "Firestore transaction", "Google Calendar ⇄", "Resend"],
    file: "packages/scheduler/src/index.ts",
  },
  nutricion: {
    name: null,
    face: "serif",
    wide: null,
    kind: "client",
    tone: "#466f19",
    stack: ["Next.js", "TypeScript", "Firebase", "Stripe", "Zod", "Tailwind CSS"],
    repo: null,
    site: "https://albarogado.vercel.app",
    media: true,
    devices: ["laptop", "phone"],
    flow: ["/api/checkout", "Stripe Checkout (test)", "webhook · constructEvent()", "Firestore"],
    file: "app/api/webhooks/stripe/route.ts",
  },
  deportista: {
    name: "Mugituzfit",
    face: "stone",
    wide: 6.53,
    kind: "client",
    tone: "#861276",
    stack: ["Next.js", "React", "TypeScript", "Supabase", "Tailwind CSS", "Framer Motion"],
    repo: null,
    site: "https://mugituzfit.vercel.app",
    media: true,
    devices: ["phone", "laptop"],
    flow: ["EditableField", "onBlur", "Supabase upsert", "site_content"],
    file: "src/components/admin/EditableField.tsx",
  },
  eventos: {
    name: "RAK$ CLUB",
    face: "stone",
    wide: 2.91,
    kind: "client",
    tone: "#990a17",
    stack: ["Next.js", "TypeScript", "Sanity", "Three.js", "React Three Fiber", "GSAP"],
    repo: null,
    site: "https://revista-omega.vercel.app",
    media: true,
    devices: ["phone", "tablet"],
    flow: ["Sanity Studio", "draft · in_review · published", "Next.js", "React Three Fiber"],
    file: "src/components/AirplaneExperience.tsx",
  },
  disenadora: {
    name: null,
    face: "serif",
    wide: null,
    kind: "client",
    tone: "#1d1d21",
    night: true,
    stack: ["React", "TypeScript", "Vite", "Framer Motion", "Lenis", "CSS Modules"],
    repo: null,
    site: "https://portfolio-nayla-one.vercel.app",
    media: true,
    devices: ["laptop", "phone"],
    flow: ["mousemove", "useMotionValue", "useSpring", "rotateX · rotateY"],
    file: "src/components/TiltCard.tsx",
  },
};

export const isProjectId = (value: unknown): value is ProjectId =>
  typeof value === "string" && Object.hasOwn(PROJECTS, value);

/** The case study that follows this one, within its own group. */
export function nextProject(id: ProjectId): ProjectId {
  const group: readonly ProjectId[] = (REEL as readonly ProjectId[]).includes(id) ? REEL : CLIENTS;
  return group[(group.indexOf(id) + 1) % group.length];
}

/** A homepage worth linking: an absolute https URL, nothing else. */
export function safeHomepage(value: unknown): string | null {
  if (typeof value !== "string" || value.length > 300) return null;
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}

/**
 * The game's server sleeps on Render's free plan and takes about a minute to
 * start. Knock once per visit, early, so it is awake by the time someone
 * opens it. The answer is opaque and ignored; failures don't matter.
 */
let knocked = false;
export function wakeGame() {
  if (knocked || typeof window === "undefined") return;
  knocked = true;
  fetch(`${PROJECTS["who-are-ya-backend"].site}/health`, {
    mode: "no-cors",
    cache: "no-store",
    keepalive: true,
  }).catch(() => {});
}
