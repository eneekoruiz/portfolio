"use client";

/**
 * PROJECTS SECTION — Selected Works & GitHub Activity
 * ─────────────────────────────────────────────────────────────────────────────
 * Selected works run as a horizontal reel. Vertical scroll pins the section
 * and pans through the cards before the page moves on, so every visitor sees
 * several projects in a row, on phones too. Sideways gestures pan the same
 * reel (trackpad, shift + wheel, a finger swiping across), so either
 * direction works and nobody has to guess. Reduced motion gets a native
 * scroll-snap reel instead.
 */

import { wakeSleepingDeployments } from "../../data/live-urls";
import { useRef, useEffect, useMemo, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { ProjectCard, RepoFull, Tx, Lang } from "../../types";
import { UI_COPY } from "../../data/interface-translations";

// Custom Hooks & Utilities
import { useProjectsAnimations } from "../../hooks/useProjectsAnimations";
import {
  loadNavState,
  saveNavState,
  clearNavState,
} from "../../lib/navigationPersistence";
import { triggerTectonicImpact } from "../../lib/tectonic";

import {
  CRANE,
  groundFrom,
  GUST_AT,
  letterFrom,
  RISE_AT,
  RISE_SWEEP,
  addRise,
  clearRise,
} from "../../lib/sand-rise";

// Subcomponents
import { RepoRow } from "./projects/RepoRow";
import { PremiumWorkRow } from "./projects/PremiumWorkRow";
import { SkeletonRow } from "./projects/SkeletonRow";

const PROJECT_NAV_NAMES: Record<string, string> = {
  salon: "Salón de belleza",
  recordatorios: "Recordatorios",
  passwordmanager: "Password Vault",
  regla: "Ayudándonos",
  "who-are-ya-backend": "Who Are Ya?",
  rides24ofiziala: "Rides24",
};

/** Labels of the reel's arrows. */
const REEL_COPY: Record<string, { prev: string; next: string }> = {
  es: { prev: "Proyecto anterior", next: "Proyecto siguiente" },
  en: { prev: "Previous project", next: "Next project" },
  eu: { prev: "Aurreko proiektua", next: "Hurrengo proiektua" },
  fr: { prev: "Projet précédent", next: "Projet suivant" },
  it: { prev: "Progetto precedente", next: "Progetto successivo" },
  de: { prev: "Vorheriges Projekt", next: "Nächstes Projekt" },
  pt: { prev: "Projeto anterior", next: "Próximo projeto" },
  ca: { prev: "Projecte anterior", next: "Projecte següent" },
  gl: { prev: "Proxecto anterior", next: "Seguinte proxecto" },
  ja: { prev: "前のプロジェクト", next: "次のプロジェクト" },
  zh: { prev: "上一个项目", next: "下一个项目" },
  ar: { prev: "المشروع السابق", next: "المشروع التالي" },
  ru: { prev: "Предыдущий проект", next: "Следующий проект" },
  ko: { prev: "이전 프로젝트", next: "다음 프로젝트" },
  hi: { prev: "पिछला प्रोजेक्ट", next: "अगला प्रोजेक्ट" },
  tr: { prev: "Önceki proje", next: "Sonraki proje" },
  nl: { prev: "Vorig project", next: "Volgend project" },
  sv: { prev: "Föregående projekt", next: "Nästa projekt" },
  pl: { prev: "Poprzedni projekt", next: "Następny projekt" },
  vi: { prev: "Dự án trước", next: "Dự án tiếp theo" },
};

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  // Mobile URL-bar show/hide must not re-measure the pinned reel mid-scroll.
  ScrollTrigger.config({ ignoreMobileResize: true });
  // A refresh unpins everything for a moment, which shortens the page, and
  // then puts the scroll back. With the page's CSS smooth scrolling that
  // "put back" became an animation the browser could lose, most of all on
  // iOS, leaving the reader near the top: right back at the hero after
  // opening a card's details. Scroll jumps are instant during a refresh.
  const root = document.documentElement;
  ScrollTrigger.addEventListener("refreshInit", () => {
    root.style.scrollBehavior = "auto";
  });
  ScrollTrigger.addEventListener("refresh", () => {
    root.style.removeProperty("scroll-behavior");
  });
}

/** When a chapter title starts to rise, from the moment it comes into view. */
const CHAPTER_RISE_AT = 0.5;

/** Joined scripts lose their shaping when split: they rise as whole words. */
const JOINED_SCRIPT = /[\u0590-\u08ff\u0900-\u0dff]/u;

function letterUnits(word: string): string[] {
  if (JOINED_SCRIPT.test(word)) return [word];
  if (typeof Intl.Segmenter !== "function") return Array.from(word);
  return Array.from(new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(word), (p) => p.segment);
}

/**
 * A section title set in the hero's own faces, alternating word by word:
 * the eroded stone for the first word, the serif italic for the next, and so
 * on ("MIS proyectos."). "GitHub · Actividad reciente" splits at the dot.
 * Scripts the subsets don't cover fall back to the page's sans per glyph.
 *
 * It is born the way the name is (lib/sand-rise): the first time it comes
 * into view, the sand under it tilts down into view, a gust crosses it and
 * every letter stands up out of its mould, gaining depth as the sand slides
 * off, with a ripple in the sand beneath. The small variant skips the sand
 * plane and only rises.
 */
function ChapterTitle({
  text,
  className,
  small,
  motionEnabled,
}: {
  text: string;
  className: string;
  small?: boolean;
  motionEnabled: boolean;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const root = rootRef.current;
    const el = ref.current;
    if (!root || !el) return;
    if (!motionEnabled) {
      el.dataset.shown = "true";
      return;
    }
    const chars = Array.from(el.querySelectorAll<HTMLElement>("[data-rise-char]"));
    // Motion can switch on after a first render that showed the title
    // straight away. If it is already on screen it stays as it is; if not,
    // it waits for its shot.
    const onScreen = () => {
      const box = el.getBoundingClientRect();
      return box.top < window.innerHeight * 0.85 && box.bottom > 0;
    };
    if (el.dataset.shown === "true" && onScreen()) return;
    delete el.dataset.shown;
    // Hidden from now until the shot starts (CSS), so it never flashes in
    // whole before rising. Without this script it simply shows.
    el.dataset.riseReady = "true";
    const ground = root.querySelector<HTMLElement>("[data-chapter-ground]");
    const gust = root.querySelector<HTMLElement>("[data-chapter-gust]");
    let tl: gsap.core.Timeline | null = null;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        // The first report comes while the page is still settling (the hero
        // has not taken its height yet) and can claim a title far below the
        // fold is in view. Only play it when it really is on screen.
        if (!onScreen()) return;
        io.disconnect();
        const boxes = chars.map((char) => char.getBoundingClientRect());
        const rootBox = root.getBoundingClientRect();
        gsap.set(chars, letterFrom());
        if (ground && !small) gsap.set(ground, { ...groundFrom(), opacity: 0 });
        el.dataset.shown = "true";
        tl = gsap.timeline({
          onComplete: () => {
            gsap.set(chars, { clearProps: "transform,opacity" });
            clearRise(chars);
          },
        });
        // The same letters' rise as the name, on a shorter lead-in: the name
        // has the welcome word before it, while this title is scrolled onto
        // and must not keep the reader waiting. Small titles skip the crane.
        const riseAt = small ? 0.05 : CHAPTER_RISE_AT;
        if (ground && !small) {
          tl.to(ground, { opacity: 1, duration: 0.5, ease: "power1.out" }, 0)
            .to(ground, { rotationX: 0, scale: 1, duration: CRANE * 0.75, ease: "power3.inOut" }, 0);
        }
        if (gust && !small) {
          tl.fromTo(
            gust,
            { xPercent: -100, opacity: 0 },
            { xPercent: 100, opacity: 1, duration: RISE_SWEEP + 0.7, ease: "power1.inOut" },
            CHAPTER_RISE_AT - (RISE_AT - GUST_AT),
          ).to(gust, { opacity: 0, duration: 0.4 }, ">-0.4");
        }
        addRise(tl, chars, riseAt, boxes, (_, b) => {
          if (small) return;
          const ring = document.createElement("span");
          ring.className = "chapter-ripple";
          ring.setAttribute("aria-hidden", "true");
          ring.style.left = `${b.left - rootBox.left + b.width / 2}px`;
          ring.style.top = `${b.bottom - rootBox.top - b.height * 0.1}px`;
          ring.style.width = `${b.width * 1.5}px`;
          root.appendChild(ring);
          gsap.fromTo(
            ring,
            { scale: 0.2, opacity: 0.55 },
            { scale: 1.6, opacity: 0, duration: 1.1, ease: "power2.out", onComplete: () => ring.remove() },
          );
        });
      },
      { threshold: [0.35, 0.6, 1] },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (tl) {
        tl.progress(1);
        tl.kill();
      }
      root.querySelectorAll(".chapter-ripple").forEach((ring) => ring.remove());
    };
  }, [motionEnabled, small, text]);
  const parts = text.includes(" · ") ? text.split(" · ") : text.split(/(?<=\S)\s+/u);
  return (
    <div ref={rootRef} className={className} data-chapter={small ? "small" : "full"}>
      {!small && (
        <div className="chapter-sand" aria-hidden="true">
          <div className="chapter-ground" data-chapter-ground />
          <div className="chapter-gust" data-chapter-gust />
        </div>
      )}
      <h2 ref={ref} className="chapter-title" data-small={small ? "true" : undefined} aria-label={text}>
        {parts.map((word, i) => (
          <span key={i} className="chapter-word" data-face={i % 2 === 0 ? "eroded" : "serif"} aria-hidden="true">
            {letterUnits(word).map((unit, k) => (
              <span key={k} className="chapter-char" data-rise-char>
                {unit}
              </span>
            ))}
          </span>
        ))}
      </h2>
    </div>
  );
}

interface ProjectsProps {
  t: Tx;
  lang: Lang;
  top3: ProjectCard[];
  repos: RepoFull[];
  load: boolean;
  offline: boolean;
  errorMsg: string;
  BranchMergeBtn: React.ComponentType<{ label: string; href: string }>;
  onHoverProject: (proj: { name: string; color: string } | null) => void;
  menu?: boolean;
  expandedIdx: number | null;
  onToggleProject: (idx: number | null) => void;
  motionEnabled: boolean;
}

export function Projects({
  t,
  lang,
  top3,
  repos,
  load,
  offline,
  errorMsg,
  BranchMergeBtn,
  onHoverProject,
  menu,
  expandedIdx,
  onToggleProject,
  motionEnabled,
}: ProjectsProps) {
  const [activeRepo, setActiveRepo] = useState<number | null>(null);
  const lineRefs = useRef<(HTMLDivElement | null)[]>([]);
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const count = top3.length;
  // GitHub's language breakdown is a second request per repository and is
  // the first thing to go when the API is rate-limited, leaving one language.
  // The portfolio already knows the stack of its featured projects: use it
  // to complete a repository's list up to four.
  const reposWithStack = useMemo(() => {
    const known = new Map(top3.map((p) => [p.name.toLowerCase(), p.langs]));
    return repos.map((r) => {
      const extra = known.get(r.name.toLowerCase());
      if (!extra || (r.langs?.length ?? 0) >= 4) return r;
      const merged = [...(r.langs ?? [])];
      for (const l of extra)
        if (!merged.some((m) => m.toLowerCase() === l.toLowerCase())) merged.push(l);
      return { ...r, langs: merged };
    });
  }, [repos, top3]);

  // Wake the game's sleeping backend while the visitor is still scrolling
  // towards the projects, so it answers by the time they click through.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          wakeSleepingDeployments();
          io.disconnect();
        }
      },
      { rootMargin: "150% 0px" },
    );
    io.observe(section);
    return () => io.disconnect();
  }, []);

  // 2. Navigation persistence handling on mount / return
  const isReturning = useRef(false);

  useEffect(() => {
    if (top3.length === 0) return;
    const saved = loadNavState();
    if (!saved) return;
    isReturning.current = true;
    onToggleProject(saved.openIdx);
  }, [top3.length, onToggleProject]);

  useEffect(() => {
    if (!isReturning.current) return;
    const raf = requestAnimationFrame(() => {
      isReturning.current = false;
    });
    return () => cancelAnimationFrame(raf);
  }, [expandedIdx]);

  // The reel is a native horizontal scroller: swipe, trackpad, the arrows,
  // ← / → or a mouse drag. The page's vertical scroll is never borrowed (the
  // old pinned reel confused visitors). Counter and progress are written to
  // the DOM from one rAF per scroll burst: no React render per frame.
  const reelApi = useRef<{ go: (step: number) => void } | null>(null);
  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track || count === 0) return;
    const show = (index: number, progress: number) => {
      if (counterRef.current)
        counterRef.current.textContent = `${String(index + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}`;
      if (progressRef.current)
        progressRef.current.style.transform = `scaleX(${progress})`;
      section.dataset.reelAt = index === 0 ? "start" : index === count - 1 ? "end" : "mid";
    };
    // Card offsets only change on resize or when a card opens: measure then,
    // never inside the scroll handler (offsetLeft forces layout).
    let list: number[] = [];
    const measure = () => {
      const total = Math.max(0, track.scrollWidth - track.clientWidth);
      const first = (track.firstElementChild as HTMLElement | null)?.offsetLeft ?? 0;
      list = Array.from(track.children, (el) =>
        Math.min(total, Math.abs((el as HTMLElement).offsetLeft - first)),
      );
    };
    const nearest = (x: number) =>
      list.reduce((best, stop, i) => (Math.abs(stop - x) < Math.abs(list[best] - x) ? i : best), 0);
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    measure();

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const x = Math.abs(track.scrollLeft);
        const max = track.scrollWidth - track.clientWidth;
        show(nearest(x), max > 0 ? x / max : 0);
      });
    };
    show(0, 0);
    track.addEventListener("scroll", onScroll, { passive: true });

    const rtl = () => getComputedStyle(track).direction === "rtl";
    reelApi.current = {
      go: (step) => {
        // Cards can change size without the track resizing (fonts, captures
        // loading), which the observer misses: re-measure on each press.
        measure();
        const index = Math.max(0, Math.min(count - 1, nearest(Math.abs(track.scrollLeft)) + step));
        track.scrollTo({ left: rtl() ? -list[index] : list[index], behavior: "smooth" });
      },
    };

    // Mouse drag, desktop only: touch and trackpads already scroll natively.
    // Snapping is suspended while dragging, then the browser settles the card.
    let drag: { x: number; left: number; moved: boolean } | null = null;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      if ((e.target as HTMLElement).closest("a, button, input, iframe, [data-no-drag]")) return;
      drag = { x: e.clientX, left: track.scrollLeft, moved: false };
    };
    const onMove = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (!drag.moved && Math.abs(dx) < 6) return;
      if (!drag.moved) {
        drag.moved = true;
        track.dataset.dragging = "true";
        track.setPointerCapture(e.pointerId);
      }
      track.scrollLeft = drag.left - dx;
    };
    const onUp = (e: PointerEvent) => {
      if (!drag) return;
      const moved = drag.moved;
      drag = null;
      if (!moved) return;
      if (track.hasPointerCapture(e.pointerId)) track.releasePointerCapture(e.pointerId);
      delete track.dataset.dragging;
      // Swallow the click that ends a drag so it doesn't open a card.
      const stop = (ev: Event) => {
        ev.stopPropagation();
        ev.preventDefault();
      };
      track.addEventListener("click", stop, { capture: true, once: true });
      setTimeout(() => track.removeEventListener("click", stop, { capture: true }), 0);
    };
    track.addEventListener("pointerdown", onDown);
    track.addEventListener("pointermove", onMove);
    track.addEventListener("pointerup", onUp);
    track.addEventListener("pointercancel", onUp);

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      track.removeEventListener("scroll", onScroll);
      track.removeEventListener("pointerdown", onDown);
      track.removeEventListener("pointermove", onMove);
      track.removeEventListener("pointerup", onUp);
      track.removeEventListener("pointercancel", onUp);
      delete section.dataset.reelAt;
      reelApi.current = null;
    };
  }, [count]);

  // 3. Bind GSAP entrance reveals
  // ← / → move the reel while the section fills most of the screen, unless
  // focus is in a field or a dialog is open.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true'], [role='dialog']")) return;
      const section = sectionRef.current;
      if (!section || !reelApi.current) return;
      const rect = section.getBoundingClientRect();
      const visible = Math.min(rect.bottom, innerHeight) - Math.max(rect.top, 0);
      if (visible < innerHeight * 0.6) return;
      event.preventDefault();
      const rtl = getComputedStyle(section).direction === "rtl";
      const forward = event.key === "ArrowRight" ? !rtl : rtl;
      reelApi.current.go(forward ? 1 : -1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useProjectsAnimations({ sectionRef, load, expandedIdx, motionEnabled });

  const handleToggle = (idx: number) => {
    const next = expandedIdx === idx ? null : idx;
    if (next !== null) {
      saveNavState({ openIdx: next, scrollY: window.scrollY });
    } else {
      clearNavState();
    }
    onToggleProject(next);
    // In the swipe reel a card growing taller can make the browser re-snap
    // to another card: keep the one that was tapped where it is.
    const track = trackRef.current;
    const item = track?.children[idx] as HTMLElement | undefined;
    if (!track || !item) return;
    const settle = () => {
      const pad = parseFloat(getComputedStyle(track).scrollPaddingLeft) || 0;
      const dx =
        item.getBoundingClientRect().left -
        track.getBoundingClientRect().left -
        pad;
      if (Math.abs(dx) > 4) track.scrollBy({ left: dx, behavior: "instant" });
    };
    requestAnimationFrame(settle);
    setTimeout(settle, 360);
  };

  return (
    <>
      <section
        ref={sectionRef}
        id="work"
        aria-label={t.woLb}
        data-reel="snap"
        className="projects-reel-section relative z-[60] mx-auto max-w-[1440px] px-5 py-10 md:px-10 md:py-16"
      >
        <div className="projects-reel-stage">
        <ChapterTitle text={t.woH} className="projects-chapter" motionEnabled={motionEnabled} />

        <div className="projects-reel-viewport">
        <div ref={trackRef} className="projects-list projects-reel">
          {top3.length === 0
            ? [0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="work-row-anim projects-reel-item">
                  <SkeletonRow idx={i} />
                </div>
              ))
            : top3.map((p, i) => (
                <div key={p.n} className="work-row-anim projects-reel-item">
                  <PremiumWorkRow
                    lang={lang}
                    proj={p}
                    idx={i}
                    isExpanded={expandedIdx === i}
                    onToggle={() => handleToggle(i)}
                    onHoverProject={onHoverProject}
                    menu={menu}
                    skipAnimation={isReturning.current && expandedIdx === i}
                    motionEnabled={motionEnabled}
                  />
                </div>
              ))}
        </div>
        </div>
        <div className="projects-reel-nav">
          <div className="projects-reel-progress" aria-hidden="true">
            <div ref={progressRef} />
          </div>
          <span ref={counterRef} className="projects-reel-count" aria-hidden="true" />
          <button
            type="button"
            className="projects-reel-arrow"
            data-dir="prev"
            aria-label={REEL_COPY[lang]?.prev ?? REEL_COPY.en.prev}
            onClick={() => reelApi.current?.go(-1)}
          >
            <ArrowLeft size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="projects-reel-arrow"
            data-dir="next"
            aria-label={REEL_COPY[lang]?.next ?? REEL_COPY.en.next}
            onClick={() => reelApi.current?.go(1)}
          >
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
        </div>
      </section>

      <section
        id="github"
        data-section="github"
        aria-label={t.ghLb}
        className="github-section relative z-10 py-12 md:py-20"
      >
        {/* The hero's sand, a still frame of it, carries on under the
            activity: one image, no second WebGL scene. */}
        <div className="github-sand" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="flex items-end justify-between pb-4 border-b border-black/7 dark:border-white/10 mb-1">
          <ChapterTitle text={t.ghLb || "GitHub · Actividad"} className="github-title" small motionEnabled={motionEnabled} />
        </div>

        <div className="min-h-[200px]">
          {offline && (
            <div className="my-6 px-5 py-6 rounded-2xl border border-red-500/15 dark:border-red-500/10 bg-gradient-to-br from-red-50/40 via-transparent to-transparent dark:from-red-950/15 dark:via-transparent backdrop-blur-sm">
              <div className="flex items-start gap-4">
                <div className="mt-0.5 flex-shrink-0 w-9 h-9 rounded-xl bg-red-500/10 dark:bg-red-500/5 border border-red-500/15 flex items-center justify-center">
                  <svg
                    className="w-4 h-4 text-red-500 dark:text-red-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
                    />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-ink mb-1.5">
                    Error al conectar con GitHub API
                  </h3>
                  {errorMsg && (
                    <code className="block text-[11px] font-mono text-red-600 dark:text-red-400 bg-red-500/5 dark:bg-red-500/[0.07] rounded-lg px-3 py-2 mb-3 border border-red-500/10 break-all">
                      {errorMsg}
                    </code>
                  )}
                  <p className="text-sm leading-relaxed text-lead mb-4">
                    Para ver mis últimos repositorios, visita mi perfil de
                    GitHub directamente.
                  </p>
                  <a
                    href="https://github.com/eneekoruiz"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ink text-page text-xs font-bold uppercase tracking-[0.14em] hover:scale-105 active:scale-95 transition-transform shadow-md"
                  >
                    Ver perfil en GitHub
                    <ArrowUpRight size={12} />
                  </a>
                </div>
              </div>
            </div>
          )}
          {load ? (
            <div className="py-4">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="border-b border-black/7 dark:border-white/10 py-5 flex items-center gap-5 animate-pulse"
                  style={{ animationDelay: `${i * 0.07}s` }}
                >
                  <span className="w-5 h-3 rounded bg-black/8 dark:bg-white/8 shrink-0" />
                  <span className="h-4 flex-1 max-w-[220px] rounded bg-black/8 dark:bg-white/8" />
                </div>
              ))}
            </div>
          ) : !offline && repos.length > 0 ? (
            <div>
              {reposWithStack.slice(0, 10).map((r, i) => (
                <RepoRow
                  key={r.id}
                  r={r}
                  idx={i}
                  activeRepo={activeRepo}
                  setActiveRepo={setActiveRepo}
                  lineRef={(el) => {
                    lineRefs.current[i] = el;
                  }}
                  menu={menu}
                  lang={lang}
                />
              ))}
            </div>
          ) : null}
        </div>

        <div className="flex justify-center mt-10 md:mt-12">
          <BranchMergeBtn
            label={t.moreGh || "VER TODO EN GITHUB"}
            href="https://github.com/eneekoruiz"
          />
        </div>
        </div>
      </section>
    </>
  );
}
