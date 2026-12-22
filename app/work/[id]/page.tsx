"use client";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 * WORK/[ID] PAGE — Detalle de proyecto con auditoría de ingeniería
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { LIVE_URLS, wakeSleepingDeployments } from "../../data/live-urls";
import { useRef, useState, useEffect } from "react";
import { notFound, useParams, useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowUpRight,
  Database,
  Terminal,
  Cpu,
  ShieldCheck,
  Zap,
  Server,
  ChevronLeft,
  CheckCircle2,
  Radar,
  Github,
} from "lucide-react";

import { TX } from "../../data/translations";
import { useTranslations } from "../../hooks/useTranslations";
import { PROJECTS_CONTENT, CODE_SNIPPETS } from "../../data/projects";
import { LANG_COLORS, getTechColor } from "../../lib/constants";
import type { Lang } from "../../types";
import { useMagnetic } from "../../hooks/useMagnetic";
import { useMotionPolicy } from "../../hooks/useMotionEnabled";
import { ProjectHero } from "./components/ProjectHero";
import { materia, setMateriaPalette } from "../../lib/materia";
import { umbral } from "../../components/motion/UmbralProvider";
import { usePreferredMotion } from "../../hooks/usePreferredMotion";
import {
  createLiquidCurtain,
  animateLiquidCurtainIn,
  animateLiquidCurtainOut,
} from "../../components/motion/LiquidCurtain";
import { readableAccent, SURFACES } from "../../lib/contrast";

// ── DYNAMIC IMPORTS: Defer heavy components until after route transition ──
type DNAHelixProps = { accent: string; secondary: string; darkMode: boolean };
type TerrainMeshProps = { accent: string; darkMode: boolean };
type FloatingArtifactProps = { accent: string; idx: number };
type AccentProps = { accent: string };

const TerrainMesh = dynamic<TerrainMeshProps>(
  () => import("../visualizers").then((m) => m.TerrainMesh),
  { ssr: false },
);
const FloatingArtifact = dynamic<FloatingArtifactProps>(
  () => import("../visualizers").then((m) => m.FloatingArtifact),
  { ssr: false },
);

const SandwichDiagram = dynamic<AccentProps>(
  () => import("../visualizers").then((m) => m.SandwichDiagram),
  { ssr: false },
);
const MVCTerminal = dynamic<AccentProps>(
  () => import("../visualizers").then((m) => m.MVCTerminal),
  { ssr: false },
);
const DistributedNodes = dynamic<AccentProps>(
  () => import("../visualizers").then((m) => m.DistributedNodes),
  { ssr: false },
);
const FlowSteps = dynamic<AccentProps & { steps: readonly string[] }>(
  () => import("../visualizers").then((m) => m.FlowSteps),
  { ssr: false },
);
const SpotshareHeatmap = dynamic<AccentProps>(
  () => import("../visualizers").then((m) => m.SpotshareHeatmap),
  { ssr: false },
);

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

// ── Themes ────────────────────────────────────────────────────────────────────

const THEMES: Record<
  string,
  {
    helixA: string;
    helixB: string;
    accent: string;
    label: string;
  }
> = {
  salon: {
    helixA: "#d95b7c",
    helixB: "#ff9fcd",
    accent: "#d95b7c",
    label: "FULL STACK / RESERVAS",
  },
  "who-are-ya-backend": {
    helixA: "#00ff41",
    helixB: "#00cc33",
    accent: "#00ff41",
    label: "BACKEND / API REST",
  },
  tabs: {
    helixA: "#b3361b",
    helixB: "#234a73",
    accent: "#b3361b",
    label: "WEB AUDIO / PWA",
  },
  rides24ofiziala: {
    helixA: "#f59e0b",
    helixB: "#fbbf24",
    accent: "#f59e0b",
    label: "JAVA / SOAP",
  },


  recordatorios: {
    helixA: "#5688ec",
    helixB: "#93c5fd",
    accent: "#5688ec",
    label: "PWA / OFFLINE-FIRST",
  },
  passwordmanager: {
    helixA: "#16a573",
    helixB: "#6ee7b7",
    accent: "#16a573",
    label: "SEGURIDAD / CIFRADO",
  },
  regla: {
    helixA: "#dc5c69",
    helixB: "#fda4af",
    accent: "#dc5c69",
    label: "SALUD / PRIVACIDAD",
  },
  nutricion: {
    helixA: "#2f8f6b",
    helixB: "#7fd1b0",
    accent: "#2f8f6b",
    label: "FULL STACK / PAGOS",
  },
  deportista: {
    helixA: "#d9633a",
    helixB: "#f5a37f",
    accent: "#d9633a",
    label: "FULL STACK / CMS",
  },
  eventos: {
    helixA: "#4b5bd6",
    helixB: "#9aa6f5",
    accent: "#4b5bd6",
    label: "CMS / 3D",
  },
  disenadora: {
    helixA: "#b5508f",
    helixB: "#e7a2cc",
    accent: "#b5508f",
    label: "FRONTEND / MOTION",
  },
};

/** Fixed headings of a case study. Other languages read the English ones. */
const CASE_COPY: Partial<Record<string, { challenge: string; stack: string; outcome: string; close: string }>> & {
  en: { challenge: string; stack: string; outcome: string; close: string };
} = {
  es: { challenge: "El problema", stack: "Stack", outcome: "Resultado", close: "Cerrar caso de estudio" },
  en: { challenge: "The problem", stack: "Stack", outcome: "Outcome", close: "Close case study" },
  eu: { challenge: "Arazoa", stack: "Stacka", outcome: "Emaitza", close: "Kasu-azterketa itxi" },
  fr: { challenge: "Le problème", stack: "Stack", outcome: "Résultat", close: "Fermer l’étude de cas" },
  it: { challenge: "Il problema", stack: "Stack", outcome: "Risultato", close: "Chiudi il caso studio" },
  de: { challenge: "Das Problem", stack: "Stack", outcome: "Ergebnis", close: "Fallstudie schließen" },
  pt: { challenge: "O problema", stack: "Stack", outcome: "Resultado", close: "Fechar estudo de caso" },
  ca: { challenge: "El problema", stack: "Stack", outcome: "Resultat", close: "Tancar l’estudi de cas" },
  gl: { challenge: "O problema", stack: "Stack", outcome: "Resultado", close: "Pechar o caso de estudo" },
};

/** Real flows, read from each repository, for the projects without a visual of their own. */
const FLOW_STEPS: Record<string, readonly string[]> = {
  passwordmanager: [
    "master password / passkey (WebAuthn PRF)",
    "PBKDF2 · SHA-256 · 600.000 iteraciones",
    "clave AES-256 no extraíble",
    "AES-GCM · IV nuevo por entrada",
  ],
  nutricion: [
    "POST /api/checkout → Stripe Checkout",
    "webhook · firma verificada",
    "orders / user_subscriptions en Firestore",
    "panel: contenidos · servicios · leads",
  ],
  deportista: [
    "sesión de admin → modo edición",
    "texto o imagen editado en su sitio",
    "onBlur → upsert en site_content",
    "web publicada, sin redeploy",
  ],
  eventos: [
    "Sanity Studio en /studio",
    "borrador → en revisión → publicado",
    "Next.js lee de Sanity",
    "portada: escena R3F ligada al scroll",
  ],
  tabs: [
    "acordes de la hoja → compases y patrón de rasgueo",
    "planificador sobre el reloj de Web Audio (140 ms por delante)",
    "micrófono → autocorrelación / McLeod → nota y cents",
    "Service Worker: catálogo y audio sin conexión",
  ],
  disenadora: [
    "Lenis: scroll suave",
    "parallax por sección",
    "TiltCard: muelles de Framer Motion",
    "una sección por disciplina",
  ],
};

const DEFAULT_THEME = {
  helixA: "#888",
  helixB: "#aaa",
  accent: "#888",
  label: "MODULE",
};

const PROJECT_SUMMARIES: Record<string, { name: string; langs: string[] }> = {
  salon: {
    name: "AGL Beauty Salon",
    langs: ["React", "TypeScript", "Next.js", "Firebase", "Google Calendar API", "Resend"],
  },
  recordatorios: {
    name: "Recordatorios Élite",
    langs: ["React", "TypeScript", "PWA", "Zustand", "Prisma", "PostgreSQL", "MCP"],
  },
  passwordmanager: {
    name: "Contras",
    langs: ["React", "TypeScript", "Web Crypto", "AES-GCM", "WebAuthn", "Firebase"],
  },
  regla: {
    name: "Ayudándonos",
    langs: ["React", "TypeScript", "Tailwind", "Node.js", "PostgreSQL", "Capacitor"],
  },
  "who-are-ya-backend": {
    name: "Who Are Ya?",
    langs: ["Node.js", "Express", "MongoDB", "Mongoose", "EJS"],
  },
  tabs: {
    name: "Tabs & Chords",
    langs: ["JavaScript", "Web Audio API", "AlphaTab", "PWA", "Tauri", "Playwright"],
  },
  rides24ofiziala: {
    name: "Rides24",
    langs: ["Java", "Swing", "JAX-WS", "ObjectDB", "JUnit", "Mockito"],
  },


  nutricion: {
    name: "Alba Rogado",
    langs: ["Next.js", "TypeScript", "Firebase", "Stripe", "Zod"],
  },
  deportista: {
    name: "Mugituzfit",
    langs: ["Next.js", "React", "TypeScript", "Supabase"],
  },
  eventos: {
    name: "RAK$ CLUB",
    langs: ["Next.js", "TypeScript", "Sanity", "Three.js", "React Three Fiber"],
  },
  disenadora: {
    name: "Nayla Aguado",
    langs: ["React", "TypeScript", "Vite", "Framer Motion", "Lenis"],
  },
};

// ── GlareCard (Local Component) ───────────────────────────────────

function GlareCard({
  children,
  accent,
  className = "",
  style,
}: {
  children: React.ReactNode;
  accent: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = cardRef.current?.getBoundingClientRect();
    if (!r || !glareRef.current) return;

    const x = e.clientX - r.left;
    const y = e.clientY - r.top;

    const xPercent = (x / r.width - 0.5) * 2;
    const yPercent = (y / r.height - 0.5) * 2;

    gsap.to(cardRef.current, {
      rotateY: xPercent * 6,
      rotateX: -yPercent * 6,
      duration: 0.5,
      ease: "power2.out",
      overwrite: "auto",
    });

    const gx = (x / r.width) * 100;
    const gy = (y / r.height) * 100;
    glareRef.current.style.setProperty("--gx", `${gx}%`);
    glareRef.current.style.setProperty("--gy", `${gy}%`);
  };

  const onLeave = () => {
    if (cardRef.current) {
      gsap.to(cardRef.current, {
        rotateY: 0,
        rotateX: 0,
        duration: 1,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`relative overflow-hidden rounded-3xl border border-black/5 dark:border-white/5 bg-white/90 dark:bg-white/[0.02] backdrop-blur-2xl transition-[border-color,background-color,box-shadow,opacity] duration-500 hover:border-black/15 dark:hover:border-white/15 hover:shadow-2xl group ${className}`}
      style={{
        ...style,
        perspective: "1000px",
        transformStyle: "preserve-3d",
      }}
    >
      <div
        ref={glareRef}
        className="absolute inset-0 pointer-events-none z-10 transition-opacity duration-300 opacity-0 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle 300px at var(--gx,50%) var(--gy,50%), ${accent}20, transparent 80%)`,
          transform: "translateZ(50px)",
        }}
      />
      <div
        className="relative z-0 h-full w-full"
        style={{ transform: "translateZ(20px)" }}
      >
        {children}
      </div>
    </div>
  );
}

const BACK_TO_PROJECTS: Record<Lang, string> = {
  es: "Todos los proyectos",
  en: "All Projects",
  eu: "Proiektu guztiak",
  fr: "Tous les projets",
  it: "Tutti i progetti",
  de: "Alle Projekte",
  pt: "Todos os projetos",
  ca: "Tots els projectes",
  gl: "Todos os proxectos",
  ja: "すべてのプロジェクト",
  zh: "所有项目",
  ar: "جميع المشاريع",
  ru: "Все проекты",
  ko: "모든 프로젝트",
  hi: "सभी परियोजनाएं",
  tr: "Tüm Projeler",
  nl: "Alle Projecten",
  sv: "Alla projekt",
  pl: "Wszystkie Projekty",
  vi: "Tất cả dự án",
};

// ── PÁGINA PRINCIPAL ──────────────────────────────────────────────────────────

export default function ProjectPage() {
  const { id } = useParams();
  const router = useRouter();
  const main = useRef<HTMLDivElement>(null);

  const { lang } = useTranslations();
  const [darkMode, setDarkMode] = useState(false);
  const { allowed: userMotionEnabled } = useMotionPolicy();
  const reducedMotion = usePreferredMotion();
  const motionEnabled = userMotionEnabled && !reducedMotion;

  // Force scroll to top on mount and when motion is toggled (prevents layout snap)
  useEffect(() => {
    // Immediate synchronous reset
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true });
    }

    // Delayed verification to handle lazy loading elements and recalculate GSAP positions
    const timeout = setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      if (window.__lenis) {
        window.__lenis.scrollTo(0, { immediate: true });
      }
      ScrollTrigger.refresh();
    }, 80);

    return () => clearTimeout(timeout);
  }, [motionEnabled]);

  // 💎 KEY STATE: Defers heavy animation loading until after route transition completes
  const [isReadyToAnimate, setIsReadyToAnimate] = useState(false);

  const safeId = id as string;
  const theme = THEMES[safeId] ?? DEFAULT_THEME;
  useEffect(() => {
    setMateriaPalette(theme.helixA, theme.helixB);
    materia.composition.target = 0;
    materia.chapter.target = 3;
    materia.studio.target = 0;
    return () => {
      materia.studio.target = 0;
    };
  }, [theme]);
  const summary = PROJECT_SUMMARIES[safeId];

  const isBackend = safeId === "who-are-ya-backend";
  const isJava = safeId === "rides24ofiziala";
  const isPWA = safeId === "recordatorios";
  const isVault = safeId === "passwordmanager";
  const isCycle = safeId === "regla";
  const flowSteps = FLOW_STEPS[safeId];
  const caseCopy = CASE_COPY[lang] ?? CASE_COPY.en;

  const projectData = PROJECTS_CONTENT[safeId as keyof typeof PROJECTS_CONTENT];
  const content = projectData
    ? (projectData[lang] ?? projectData["en"] ?? projectData["es"])
    : undefined;
  const snippet = CODE_SNIPPETS[safeId as keyof typeof CODE_SNIPPETS];
  const GITHUB_URLS: Record<string, string | null> = {
    salon: null,
    recordatorios: "https://github.com/eneekoruiz/recordatorios",
    passwordmanager: "https://github.com/eneekoruiz/passwordmanager",
    regla: "https://github.com/eneekoruiz/regla",
    "who-are-ya-backend": "https://github.com/eneekoruiz/who-are-ya-backend",
    rides24ofiziala: "https://github.com/eneekoruiz/Rides24ofiziala",
    tabs: "https://github.com/eneekoruiz/tabs",
  };

  const liveUrl = LIVE_URLS[safeId] ?? null;
  useEffect(() => {
    if (safeId === "who-are-ya-backend") wakeSleepingDeployments();
  }, [safeId]);
  const githubUrl = GITHUB_URLS[safeId] ?? null;
  const videoUrl = isJava ? "/loginjsf.mp4" : null;

  // 🎯 Punto 6 — Magnetic buttons
  const closeMagRef = useMagnetic<HTMLButtonElement>({
    strength: 0.3,
    innerStrength: 0.12,
  });
  const backMagRef = useMagnetic<HTMLButtonElement>({
    strength: 0.25,
    innerStrength: 0.1,
  });

  const titleText = content?.title ?? summary?.name ?? safeId;

  // The project's colour, adjusted only as much as each theme needs to read:
  // 3:1 for the display headings, 4.5:1 for the code sample.
  const surface = darkMode ? SURFACES.dark : SURFACES.light;
  const displayAccent = readableAccent(theme.accent, surface.page, surface.ink, 3);
  const codeAccent = readableAccent(theme.accent, surface.code, surface.ink, 4.5);

  // Detect dark mode
  useEffect(() => {
    const isDark =
      document.documentElement.classList.contains("dark") ||
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDarkMode(isDark);
  }, []);

  /**
   * 💎 FADE OUT TRANSITION LAYER + Trigger animation boot
   * Handles both SVG liquid curtains (Punto 8) and legacy div overlays.
   */
  useEffect(() => {
    // 🌊 Punto 8 — Liquid curtain reveal or fallback
    const overlay = document.getElementById("project-transition-layer");

    const forceScrollReset = () => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      if (window.__lenis) {
        window.__lenis.scrollTo(0, { immediate: true });
      }
    };

    if (overlay) {
      let done = false;
      const reveal = () => {
        if (done) return;
        done = true;

        const isSVG = overlay.tagName.toLowerCase() === "svg";

        if (isSVG) {
          animateLiquidCurtainOut(overlay as unknown as SVGSVGElement, {
            duration: 0.6,
            onComplete: () => {
              forceScrollReset();
              setIsReadyToAnimate(true);
              setTimeout(() => {
                forceScrollReset();
                ScrollTrigger.refresh();
              }, 40);
            },
          });
        } else {
          gsap.to(overlay, {
            opacity: 0,
            duration: 0.3,
            onComplete: () => {
              overlay.remove();
              forceScrollReset();
              setIsReadyToAnimate(true);
              setTimeout(() => {
                forceScrollReset();
                ScrollTrigger.refresh();
              }, 40);
            },
          });
        }
      };

      // Ensure we reveal as soon as possible
      const raf = requestAnimationFrame(() => requestAnimationFrame(reveal));
      const fallback = setTimeout(reveal, 500); // Safety fallback

      return () => {
        cancelAnimationFrame(raf);
        clearTimeout(fallback);
        // Ensure Lenis is started if we leave mid-transition
        window.__lenis?.start?.();
      };
    } else {
      // Direct navigation: let the hero surface land before heavy background loops activate
      forceScrollReset();
      const timer = setTimeout(() => {
        forceScrollReset();
        setIsReadyToAnimate(true);
        ScrollTrigger.refresh();
      }, 200);
      return () => clearTimeout(timer);
    }
  }, []);

  // 💎 TRANSITION: Exit liquid curtain to prevent FOUC on home page
  const handleReturn = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    // 🚀 AGGRESSIVE CLEANUP
    window.__lenis?.stop?.();

    // Remove existing overlays
    document
      .querySelectorAll('[id^="return-overlay"]')
      .forEach((el) => el.remove());

    const navigate = () => {
      if (typeof window !== "undefined") {
        window.__hasSeenIntro = true;
        try {
          sessionStorage.setItem("hasSeenIntro", "true");
        } catch (e) {}
      }
      window.__lenis?.start?.(); // Start before navigating
      router.replace("/", { scroll: false });
    };

    // 🌊 Punto 8 — SVG Liquid Curtain
    const svg = createLiquidCurtain({
      color: theme.accent,
      direction: "down",
      id: "return-overlay",
    });
    document.body.appendChild(svg);

    animateLiquidCurtainIn(svg, {
      duration: 0.4,
      onComplete: navigate, // Navigate only when fully covered
    });

    // Hard fallback
    setTimeout(() => {
      if (document.getElementById("return-overlay")) navigate();
    }, 1200);
  };

  // ── Section reveals (Static, only run once when content is ready) ──────────
  useGSAP(
    () => {
      if (!main.current || !content || !motionEnabled) return;

      const sections = gsap.utils.toArray<HTMLElement>(".reveal-sec");
      sections.forEach((el: HTMLElement) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 95%",
              once: true,
              // Prevent interference with pinning
              fastScrollEnd: true,
            },
          },
        );
      });
    },
    {
      scope: main,
      dependencies: [content, motionEnabled],
      revertOnUpdate: true,
    },
  );

  // ── Helix Animation is now handled internally in Canvas-based DNAHelix ─────

  // ── Loading states ───────────────────────────────────────────────────────
  if (!content || !summary) return notFound();

  // Calculate project index for numbering
  const projectIndex = Object.keys(PROJECT_SUMMARIES).indexOf(safeId) + 1;

  return (
    <div
      ref={main}
      className={`relative z-10 overflow-x-clip selection:bg-brand/20 text-ink transition-colors duration-300 ${motionEnabled ? "min-h-[350vh]" : "min-h-screen"}`}
    >
      {/* ── HEADER ── */}
      {isReadyToAnimate && motionEnabled && (
        <div
          data-project-atmosphere
          className="fixed inset-0 pointer-events-none z-0"
          aria-hidden="true"
        >
          <TerrainMesh accent={theme.helixA} darkMode={darkMode} />
          {[1, 2, 3, 4, 5].map((index) => (
            <FloatingArtifact key={index} accent={theme.accent} idx={index} />
          ))}
        </div>
      )}
      {/* ── HEADER ── */}
      <header className="fixed top-6 left-1/2 -translate-x-1/2 z-[1000] w-[calc(100%-3rem)] max-w-[1200px] transition-all duration-500 ease-expo [[class*='studio-active']_&]:opacity-0 [[class*='studio-active']_&]:pointer-events-none [[class*='studio-active']_&]:-translate-y-10">
        <div className="flex items-center justify-between px-6 py-3.5 rounded-full glass-hud">
          <button
            ref={backMagRef}
            onClick={handleReturn}
            className="flex items-center gap-2 font-medium text-xs tracking-wide opacity-70 hover:opacity-100 transition-opacity text-ink bg-transparent border-none cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <ChevronLeft size={16} />
              <span className="hidden xs:inline">
                {BACK_TO_PROJECTS[lang] ?? "All Projects"}
              </span>
              <span className="xs:hidden">{TX[lang]?.back ?? "Back"}</span>
            </span>
          </button>
          <div className="flex items-center gap-1">
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Web · ${TX[lang]?.openDirect ?? "Open in a new tab"}`}
              className="flex min-h-11 items-center gap-1.5 px-3 text-xs font-semibold text-ink outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-full"
            >
              Web
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center gap-2 px-3 text-xs font-medium text-ink outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-full"
            >
              <Github size={16} aria-hidden="true" />
              GitHub
            </a>
          )}
          </div>
        </div>
      </header>

      {/* ── FAKE 3D HERO (Full-viewport parallax + zoom) ── */}
      <ProjectHero
        projectId={safeId}
        title={titleText}
        subtitle={content?.subtitle ?? ""}
        accent={theme.accent}
        titleAccent={displayAccent}
        accentBg={theme.helixA}
        liveUrl={liveUrl ?? undefined}
        githubUrl={githubUrl ?? undefined}
        videoUrl={videoUrl ?? undefined}
        iframeTitle={`${safeId} Preview`}
        label={theme.label}
        langs={summary?.langs ?? []}
        darkMode={darkMode}
        index={projectIndex}
        isReady={isReadyToAnimate}
        lang={lang}
      />

      <main className="relative z-10 max-w-[1000px] mx-auto px-6 pt-24 md:pt-40 pb-32 bg-transparent">
        {/* ── OBJECTIVE & STACK ── */}
        <section className="reveal-sec grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-10 md:gap-16 mb-24 md:mb-40 items-start">
          <div className="space-y-6">
            <h2 className="text-[10px] md:text-xs font-mono uppercase tracking-[0.3em] opacity-70 border-b border-black/10 dark:border-white/10 pb-4 text-ink">
              {caseCopy.challenge}
            </h2>
            <p className="text-2xl md:text-3xl font-light leading-relaxed tracking-tight text-ink/90">
              {content?.objective}
            </p>
          </div>
          <GlareCard accent={theme.accent} className="p-8 group">
            <h3 className="text-xs font-mono uppercase tracking-[0.3em] opacity-70 mb-8 text-ink">
              {caseCopy.stack}
            </h3>
            <div className="flex flex-col gap-4 text-ink">
              {summary.langs.map((l, i) => {
                const tColor = getTechColor(l);
                return (
                  <div key={l} className="flex items-center gap-4">
                    <div
                      className="w-1.5 h-1.5 rounded-full shadow-lg"
                      style={{
                        background: tColor,
                        boxShadow: `0 0 8px ${tColor}`,
                      }}
                    />
                    <span
                      className="font-medium text-lg tracking-tight transition-colors duration-300 group-hover:text-[var(--tech-color)]"
                      style={{ "--tech-color": tColor } as React.CSSProperties}
                    >
                      {l}
                    </span>
                    <div className="flex-1 h-px bg-black/5 dark:bg-white/5 group-hover:bg-black/10 dark:group-hover:bg-white/10 transition-colors" />
                    <span className="font-mono text-[9px] opacity-60">
                      0{i + 1}
                    </span>
                  </div>
                );
              })}
            </div>
          </GlareCard>
        </section>

        {/* ── ARCHITECTURE & VISUALIZER ── */}
        <section className="reveal-sec grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 mb-24 md:mb-40 items-center">
          <div className="order-2 md:order-1">
            <GlareCard accent={theme.accent} className="p-6 md:p-10">
              {flowSteps ? (
                <FlowSteps accent={theme.accent} steps={flowSteps} />
              ) : isBackend ? (
                <MVCTerminal accent={theme.accent} />
              ) : isJava || isPWA ? (
                <DistributedNodes accent={theme.accent} />
              ) : isCycle ? (
                <SpotshareHeatmap accent={theme.accent} />
              ) : (
                <SandwichDiagram accent={theme.accent} />
              )}
            </GlareCard>
          </div>
          <div className="order-1 md:order-2 space-y-4 md:space-y-6">
            <div
              className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl flex items-center justify-center border border-black/10 dark:border-white/10 shadow-lg"
              style={{ background: `${theme.accent}15` }}
            >
              {isBackend || isPWA ? (
                <Database size={18} style={{ color: theme.accent }} />
              ) : isVault ? (
                <ShieldCheck size={18} style={{ color: theme.accent }} />
              ) : isJava ? (
                <Server size={18} style={{ color: theme.accent }} />
              ) : (
                <Zap size={18} style={{ color: theme.accent }} />
              )}
            </div>
            <h2 className="text-2xl md:text-4xl font-medium tracking-tight leading-tight text-ink">
              {content?.algorithmH}
            </h2>
            <p className="text-base md:text-lg opacity-60 leading-relaxed font-light text-ink">
              {content?.algorithmP}
            </p>
          </div>
        </section>

        {/* ── CODE ── */}
        {snippet && (
          <section className="reveal-sec mb-24 md:mb-40">
            <div className="mb-6 md:mb-10 space-y-3 md:space-y-4 max-w-2xl text-ink">
              <h2 className="text-2xl md:text-3xl font-medium tracking-tight">
                {content?.supabaseH}
              </h2>
              <p className="text-base md:text-lg opacity-60 font-light">
                {content?.supabaseP}
              </p>
            </div>
            <div className="rounded-2xl md:rounded-3xl overflow-hidden border border-black/10 dark:border-white/10 bg-white dark:bg-[#0a0a0a] shadow-2xl relative group">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="h-10 md:h-12 bg-black/5 dark:bg-white/5 border-b border-black/5 dark:border-white/5 flex items-center justify-between px-4 md:px-6">
                <div className="flex items-center gap-2 md:gap-3 text-ink">
                  <Terminal size={12} className="opacity-70" />
                  <span className="text-[9px] md:text-[10px] font-mono opacity-70 uppercase tracking-widest">
                    {content?.codeSpotlight}
                  </span>
                </div>
                <ShieldCheck
                  size={12}
                  style={{ color: theme.accent }}
                  className="opacity-50"
                />
              </div>
              <pre tabIndex={0} className="p-5 md:p-8 overflow-x-auto bg-black/[0.02] dark:bg-transparent">
                <code
                  className="font-mono text-[11px] md:text-[13px] leading-loose"
                  style={{ color: codeAccent }}
                >
                  {snippet}
                </code>
              </pre>
            </div>
          </section>
        )}

        {/* ── OUTCOME ── */}
        <section className="reveal-sec text-center pt-32 pb-16 border-t border-black/10 dark:border-white/5">
          <p className="text-[10px] font-mono uppercase tracking-[0.4em] opacity-70 mb-10 text-ink">
            {caseCopy.outcome}
          </p>
          <h2
            className="font-black uppercase italic tracking-tighter mb-10 text-ink"
            style={{
              fontSize: "clamp(3rem, 8vw, 6rem)",
              lineHeight: 0.9,
              color: displayAccent,
            }}
          >
            {content?.outcomeH}
          </h2>
          <p className="text-xl opacity-60 max-w-2xl mx-auto font-light leading-relaxed mb-20 text-ink">
            {content?.outcomeP}
          </p>
          <button
            ref={closeMagRef}
            onClick={handleReturn}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-ink text-page font-medium text-sm transition-transform hover:scale-105 active:scale-95 shadow-xl border-none cursor-pointer"
          >
            <span className="flex items-center gap-3">
              {caseCopy.close} <ArrowUpRight size={16} />
            </span>
          </button>
        </section>
      </main>
    </div>
  );
}
