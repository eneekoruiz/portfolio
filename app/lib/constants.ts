import { Server, Monitor, Cpu, Database, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Lang } from "../types";

/**
 * Skill Category Definition
 */
export interface SkillCategory {
  g: string;
  I: LucideIcon;
  c: string;
  rgb: string;
  tint: string;
  border: string;
  techs: readonly string[];
}

/**
 * SKILLS - Technology stack grouped by category. Inside each group the stack
 * used most (TypeScript, React, Next.js, Node.js, Express, PostgreSQL, Prisma,
 * Supabase, Firebase, Tailwind, GitHub Actions, Vitest, Playwright, Vercel)
 * comes first; the rest (from projects, the degree and the final-year project)
 * follows.
 */
export const SKILLS: readonly SkillCategory[] = [
  {
    g: "Backend",
    I: Server,
    c: "#428ceb",
    rgb: "66, 140, 235",
    tint: "from-blue-500/10",
    border: "border-blue-500/20",
    techs: ["Node.js", "Express", "Supabase", "Firebase", "Python", "Java", "Spring", "C/C++", "Rust"],
  },
  {
    g: "Frontend",
    I: Monitor,
    c: "#31a651",
    rgb: "49, 166, 81",
    tint: "from-green-500/10",
    border: "border-green-500/20",
    techs: ["TypeScript", "React", "Next.js", "Tailwind", "JavaScript", "HTML5", "CSS3"],
  },
  {
    g: "Sistemas",
    I: Cpu,
    c: "#c97506",
    rgb: "201, 117, 6",
    tint: "from-orange-500/10",
    border: "border-orange-500/20",
    techs: ["GitHub Actions", "Vitest", "Playwright", "Vercel", "Docker", "Git", "Linux", "Bash", "SSH", "Make", "CI/CD"],
  },
  {
    g: "DB",
    I: Database,
    c: "#ad6bd1",
    rgb: "173, 107, 209",
    tint: "from-purple-500/10",
    border: "border-purple-500/20",
    techs: ["PostgreSQL", "Prisma", "MySQL", "SQLite", "MongoDB", "Redis"],
  },
  {
    g: "AI & LLM",
    I: Zap,
    c: "#dc5c67",
    rgb: "220, 92, 103",
    tint: "from-pink-500/10",
    border: "border-pink-500/20",
    techs: ["PyTorch", "LangChain", "Hugging Face", "Vector DBs", "RAG", "Embeddings"],
  },
] as const;

/**
 * LANG_LABELS - Human-readable language names
 */
export const LANG_LABELS: Record<Lang, string> = {
  es: "Español",
  en: "English",
  eu: "Euskera",
  fr: "Français",
  it: "Italiano",
  de: "Deutsch",
  pt: "Português",
  ca: "Català",
  gl: "Galego",
  ja: "日本語",
  zh: "中文",
  ar: "العربية",
  ru: "Русский",
  ko: "한국어",
  hi: "हिन्दी",
  tr: "Türkçe",
  nl: "Nederlands",
  sv: "Svenska",
  pl: "Polski",
  vi: "Tiếng Việt",
};

/**
 * LANG_C - Programming language colors for badges
 */
export const LANG_COLORS: Record<string, string> = {
  JavaScript: "#F7DF1E",
  TypeScript: "#3178C6",
  Python: "#3776AB",
  Java: "#b07219",
  "C++": "#f34b7d",
  C: "#555555",
  Shell: "#89e051",
  HTML: "#E34C26",
  CSS: "#563d7c",
  Dockerfile: "#384d54",
  Ruby: "#701516",
  Go: "#00ADD8",
  Rust: "#DEA584",
  Makefile: "#427819",
  "Node.js": "#339933",
  Express: "#353535",
  Spring: "#6DB33F",
  React: "#61DAFB",
  "Next.js": "#000000",
  HTML5: "#E34C26",
  CSS3: "#1572B6",
  Tailwind: "#06B6D4",
  MongoDB: "#47A248",
  PostgreSQL: "#4169E1",
  MySQL: "#4479A1",
  SQLite: "#003B57",
  Redis: "#DC382D",
  Prisma: "#2D3748",
  JWT: "#FB015B",
  Docker: "#2496ED",
  Git: "#F05032",
  Linux: "#FCC624",
  Bash: "#4EAA25",
  "CI/CD": "#FF9500",
  PyTorch: "#EE4C2C",
  LangChain: "#00A67E",
  "Hugging Face": "#FFD21E",
  "Vector DBs": "#7928CA",
  RAG: "#0070F3",
  Embeddings: "#FF4081",
  Antigravity: "#dc5c67",
  GeminiChat: "#dc5c67",
  Claude: "#dc5c67",
  "GPT-4": "#dc5c67",
  LLMs: "#dc5c67",

  // Project specific tech stack brand colors
  Firebase: "#FFCA28",
  "Google Calendar API": "#4285F4",
  Vercel: "#000000",
  "REST API": "#0055ff",
  "GitHub Actions": "#2088FF",
  "JAX-WS": "#E65100",
  ObjectDB: "#4A148C",
  Swing: "#5382a1",
  "Java Swing": "#5382a1",
  SOAP: "#8E24AA",
  JUnit: "#25A162",
  SonarCloud: "#F3702A",
  "SonarCloud A": "#F3702A",
  NestJS: "#E0234E",
  A11y: "#1976D2",
  A11Y: "#1976D2",
  "Semantic HTML": "#E34C26",
  "Semantic UI": "#35BDB2",
  Jest: "#C21325",
  "Atomic Transactions": "#00C853",
  Bcrypt: "#37474F",
  "Focus Trap": "#E040FB",
  "WCAG-conscious": "#00E676",
  "Thread-Safe": "#4CAF50",
  "Cloud Native": "#0080FF",
  "Optimistic Locking": "#00E676",
  Cloud: "#0080FF",
};

/** Alias for backwards compat */
export const LANG_C = LANG_COLORS;

/**
 * Robust, case-insensitive, deterministic technology color resolver
 */
export function getTechColor(tech: string): string {
  if (!tech) return "#888888";

  // 1. Direct match (Fast path)
  if (LANG_COLORS[tech]) return LANG_COLORS[tech];

  // 2. Case-insensitive lookup (Robust path)
  const lowerTech = tech.toLowerCase().trim();
  const foundKey = Object.keys(LANG_COLORS).find(
    (k) => k.toLowerCase().trim() === lowerTech,
  );
  if (foundKey) return LANG_COLORS[foundKey];

  // 3. Substring/Alias match
  if (lowerTech.includes("react")) return "#61DAFB";
  if (lowerTech.includes("node")) return "#339933";
  if (lowerTech.includes("firebase")) return "#FFCA28";
  if (lowerTech.includes("google")) return "#4285F4";
  if (lowerTech.includes("tailwind")) return "#06B6D4";
  if (lowerTech.includes("express")) return "#353535";
  if (lowerTech.includes("mongo")) return "#47A248";
  if (lowerTech.includes("java")) return "#b07219";
  if (lowerTech.includes("jax")) return "#E65100";
  if (lowerTech.includes("object")) return "#4A148C";
  if (lowerTech.includes("swing")) return "#5382a1";
  if (lowerTech.includes("soap")) return "#8E24AA";
  if (lowerTech.includes("junit")) return "#25A162";
  if (lowerTech.includes("sonar")) return "#F3702A";
  if (lowerTech.includes("nest")) return "#E0234E";
  if (lowerTech.includes("docker")) return "#2496ED";
  if (lowerTech.includes("postgres")) return "#4169E1";
  if (
    lowerTech.includes("a11y") ||
    lowerTech.includes("wcag") ||
    lowerTech.includes("access")
  )
    return "#1976D2";
  if (lowerTech.includes("html")) return "#E34C26";
  if (lowerTech.includes("css")) return "#1572B6";
  if (lowerTech.includes("jest")) return "#C21325";
  if (lowerTech.includes("git")) return "#F05032";
  if (lowerTech.includes("linux")) return "#FCC624";

  // 4. Deterministic Hash Color (Bespoke fallback)
  let hash = 0;
  for (let i = 0; i < tech.length; i++) {
    hash = tech.charCodeAt(i) + ((hash << 5) - hash);
  }
  const hue = Math.abs(hash) % 360;
  return `hsl(${hue}, 85%, 45%)`;
}
