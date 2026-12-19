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
import { KineticText } from "../motion/KineticText";
import { usePreferredMotion } from "../../hooks/usePreferredMotion";
import { UI_COPY } from "../../data/interface-translations";

// Custom Hooks & Utilities
import { useProjectsAnimations } from "../../hooks/useProjectsAnimations";
import {
  loadNavState,
  saveNavState,
  clearNavState,
} from "../../lib/navigationPersistence";
import { triggerTectonicImpact } from "../../lib/tectonic";

// Subcomponents
import { RepoRow } from "./projects/RepoRow";
import { PremiumWorkRow } from "./projects/PremiumWorkRow";
import { SkeletonRow } from "./projects/SkeletonRow";

const PROJECT_NAV_NAMES: Record<string, string> = {
  "ana-peluquera": "AG Beauty",
  recordatorios: "Recordatorios",
  passwordmanager: "Password Vault",
  regla: "Ayudándonos",
  "who-are-ya-backend": "Who Are Ya?",
  rides24ofiziala: "Rides24",
  "spotshare-parking": "Spotshare",
  "pke-web": "PKE Web",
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

/** Cards the vertical scroll pans through before the page moves on. */
const PIN_CARDS = 4;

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

  const reduced = usePreferredMotion();
  const pinned = !reduced;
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

  // Reel position: the first PIN_CARDS cards ride the vertical scroll (the
  // section pins, the page waits), then the page moves on and the rest of
  // the cards are a swipe, a sideways gesture or an arrow away. Counter and
  // progress are written to the DOM: no re-render per scroll frame.
  const reelApi = useRef<{ go: (step: number) => void } | null>(null);
  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const viewport = track?.parentElement;
    if (!section || !track || !viewport || count === 0) return;
    const show = (index: number, progress: number) => {
      if (counterRef.current)
        counterRef.current.textContent = `${String(index + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}`;
      if (progressRef.current)
        progressRef.current.style.transform = `scaleX(${progress})`;
      section.dataset.reelAt = index === 0 ? "start" : index === count - 1 ? "end" : "mid";
    };
    /** Each card's offset from the first, capped at the reel's travel. */
    const stops = () => {
      const total = Math.max(0, track.scrollWidth - viewport.clientWidth);
      const first = (track.firstElementChild as HTMLElement | null)?.offsetLeft ?? 0;
      return Array.from(track.children, (el) =>
        Math.min(total, (el as HTMLElement).offsetLeft - first),
      );
    };
    const nearest = (list: number[], x: number) =>
      list.reduce((best, stop, i) => (Math.abs(stop - x) < Math.abs(list[best] - x) ? i : best), 0);

    if (!pinned) {
      let frame = 0;
      const onScroll = () => {
        if (frame) return;
        frame = requestAnimationFrame(() => {
          frame = 0;
          const max = track.scrollWidth - track.clientWidth;
          show(nearest(stops(), track.scrollLeft), max > 0 ? track.scrollLeft / max : 0);
        });
      };
      show(0, 0);
      track.addEventListener("scroll", onScroll, { passive: true });
      reelApi.current = {
        go: (step) => {
          const list = stops();
          const index = Math.max(0, Math.min(count - 1, nearest(list, track.scrollLeft) + step));
          track.scrollTo({ left: list[index], behavior: "smooth" });
        },
      };
      return () => {
        cancelAnimationFrame(frame);
        track.removeEventListener("scroll", onScroll);
        reelApi.current = null;
      };
    }

    const last = Math.min(count, PIN_CARDS) - 1;
    /** How far the vertical scroll pans: up to the last pinned card. */
    const pinnedTravel = () => stops()[last] ?? 0;
    const setRunway = () =>
      section.style.setProperty("--reel-distance", `${pinnedTravel()}px`);
    setRunway();

    // Past the pinned cards the viewport itself slides on, card by card.
    let extra = last;
    let pinProgress = 0;
    const position = () => {
      const list = stops();
      if (extra > last) return extra;
      return nearest(list.slice(0, last + 1), pinProgress * pinnedTravel());
    };
    const report = () => {
      const list = stops();
      const total = list[list.length - 1] || 1;
      const x = extra > last ? list[extra] : pinProgress * pinnedTravel();
      show(position(), Math.min(1, x / total));
    };
    const slide = (index: number) => {
      extra = Math.max(last, Math.min(count - 1, index));
      const list = stops();
      gsap.to(viewport, {
        x: -(list[extra] - pinnedTravel()),
        duration: 0.6,
        ease: "power3.out",
        overwrite: true,
      });
      report();
      if (extra > last)
        track.children[extra]?.querySelector(".work-surface")?.dispatchEvent(new Event("reel-settle"));
    };
    const sectionTop = () => section.getBoundingClientRect().top + scrollY;
    // Scrolls the page by tween, instant steps: native smooth scrolling
    // stalls for a moment midway and the reel's snap takes that for the end.
    const scroller = { y: 0 };
    const scrollToY = (top: number) => {
      scroller.y = scrollY;
      gsap.to(scroller, {
        y: top,
        duration: 0.75,
        ease: "power2.inOut",
        overwrite: true,
        onUpdate: () => window.scrollTo({ top: scroller.y, behavior: "instant" }),
      });
    };
    /** Bring card `index` into view, by scroll for the pinned ones. */
    const goTo = (index: number) => {
      const target = Math.max(0, Math.min(count - 1, index));
      if (target <= last) {
        if (extra > last) slide(last);
        scrollToY(sectionTop() + (stops()[target] ?? 0));
        return;
      }
      if (pinProgress < 0.995) scrollToY(sectionTop() + pinnedTravel());
      slide(target);
    };
    reelApi.current = { go: (step) => goTo(position() + step) };

    const covering = () => {
      const box = section.getBoundingClientRect();
      return box.top <= 2 && box.bottom >= innerHeight - 2;
    };
    /** A sideways gesture of `dx` px: pan by scroll while pinned cards remain. */
    const panBy = (dx: number) => {
      const forwardInPin = dx > 0 && pinProgress < 0.995;
      const backInPin = dx < 0 && extra === last && pinProgress > 0.005;
      if (covering() && (forwardInPin || backInPin)) {
        window.scrollBy({ top: dx, behavior: "instant" });
        return true;
      }
      return false;
    };
    // Discrete steps past the pinned cards, one per gesture.
    let stepLock = 0;
    const stepBy = (dx: number) => {
      const now = performance.now();
      if (now < stepLock) return;
      if (dx > 0 && pinProgress >= 0.995 && extra < count - 1) slide(extra + 1);
      else if (dx < 0 && extra > last) slide(extra - 1);
      else return;
      stepLock = now + 450;
    };

    let wheelSum = 0;
    let wheelTimer = 0;
    const onWheel = (event: WheelEvent) => {
      const dx = event.shiftKey && !event.deltaX ? event.deltaY : event.deltaX;
      if (Math.abs(dx) <= Math.abs(event.shiftKey ? 0 : event.deltaY)) return;
      if (panBy(dx)) {
        event.preventDefault();
        return;
      }
      if ((dx > 0 && pinProgress >= 0.995 && extra < count - 1) || (dx < 0 && extra > last)) {
        event.preventDefault();
        wheelSum += dx;
        clearTimeout(wheelTimer);
        wheelTimer = window.setTimeout(() => (wheelSum = 0), 160);
        if (Math.abs(wheelSum) > 40) {
          stepBy(wheelSum);
          wheelSum = 0;
        }
      }
    };
    section.addEventListener("wheel", onWheel, { passive: false });

    // A finger swiping across the reel moves it too. The first few pixels
    // decide the axis, so a vertical swipe keeps the page's own scroll.
    let startX = 0;
    let startY = 0;
    let lastX = 0;
    let axis: "x" | "y" | null = null;
    let stepping = false;
    const onTouchStart = (event: TouchEvent) => {
      const touch = event.touches[0];
      startX = lastX = touch.clientX;
      startY = touch.clientY;
      axis = null;
      stepping = false;
    };
    const onTouchMove = (event: TouchEvent) => {
      if (event.touches.length !== 1) return;
      const touch = event.touches[0];
      if (!axis) {
        const dx = touch.clientX - startX;
        const dy = touch.clientY - startY;
        if (Math.hypot(dx, dy) < 8) return;
        axis = Math.abs(dx) > Math.abs(dy) * 1.2 ? "x" : "y";
      }
      if (axis !== "x") return;
      const dx = (lastX - touch.clientX) * 1.3;
      lastX = touch.clientX;
      if (!stepping && panBy(dx)) {
        event.preventDefault();
        return;
      }
      if ((dx > 0 && pinProgress >= 0.995 && extra < count - 1) || (dx < 0 && extra > last)) {
        stepping = true;
        event.preventDefault();
      }
    };
    const onTouchEnd = () => {
      if (stepping && Math.abs(lastX - startX) > 36) stepBy(startX - lastX);
      stepping = false;
    };
    section.addEventListener("touchstart", onTouchStart, { passive: true });
    section.addEventListener("touchmove", onTouchMove, { passive: false });
    section.addEventListener("touchend", onTouchEnd, { passive: true });

    // CSS sticky holds the stage (compositor, no pin jump); the section height is the scroll runway.
    const ctx = gsap.context(() => {
      gsap.to(track, {
        x: () => -pinnedTravel(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
          onRefreshInit: setRunway,
          // Never rest between two cards: settle on the nearest one.
          snap:
            last > 0
              ? {
                  // Exact card offsets: equal fractions drift off the cards when gaps exist.
                  snapTo: (value: number) => {
                    const travel = pinnedTravel() || 1;
                    const list = stops()
                      .slice(0, last + 1)
                      .map((stop) => Math.min(1, stop / travel));
                    return list.reduce((best, stop) =>
                      Math.abs(stop - value) < Math.abs(best - value) ? stop : best,
                    );
                  },
                  duration: { min: 0.25, max: 0.6 },
                  delay: 0.06,
                  ease: "power2.inOut",
                  // The card the reel came to rest on ripples like settling sand.
                  onComplete: () => {
                    track.children[position()]
                      ?.querySelector(".work-surface")
                      ?.dispatchEvent(new Event("reel-settle"));
                  },
                }
              : undefined,
          onUpdate: (self) => {
            pinProgress = self.progress;
            // Scrolling back into the pinned cards brings the slid ones home.
            if (pinProgress < 0.995 && extra > last) slide(last);
            report();
          },
        },
      });
    }, section);
    report();
    return () => {
      ctx.revert();
      gsap.killTweensOf([viewport, scroller]);
      gsap.set(viewport, { clearProps: "transform" });
      clearTimeout(wheelTimer);
      section.removeEventListener("wheel", onWheel);
      section.removeEventListener("touchstart", onTouchStart);
      section.removeEventListener("touchmove", onTouchMove);
      section.removeEventListener("touchend", onTouchEnd);
      section.style.removeProperty("--reel-distance");
      delete section.dataset.reelAt;
      reelApi.current = null;
    };
  }, [pinned, count]);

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
    if (pinned || !track || !item) return;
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
        data-reel={pinned ? "pinned" : "snap"}
        className="projects-reel-section relative z-[60] mx-auto max-w-[1440px] px-5 py-10 md:px-10 md:py-16"
      >
        <div className="projects-reel-stage">
        <div className="projects-header mb-5 md:mb-8">
          <p className="mb-3 text-sm font-semibold tracking-[-0.01em] text-brand md:text-base">
            {t.woLb || "Proyectos"}
          </p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
            <h2
              className="font-black text-[clamp(2.25rem,5.6vw,5.5rem)] tracking-[-0.035em] leading-[0.98] text-ink perspective-1000"
              aria-label={t.woH}
            >
              <KineticText text={t.woH} enabled={motionEnabled && !reduced} />
            </h2>

          </div>
        </div>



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
        className="border-t border-black/7 dark:border-white/10 py-8 md:py-14 px-5 md:px-8 max-w-[1200px] mx-auto relative z-10"
      >
        <div className="flex items-end justify-between pb-4 border-b border-black/7 dark:border-white/10 mb-1">
          <h2 className="text-xl font-black tracking-[-0.03em] text-ink md:text-2xl">
            {t.ghLb || "Actividad"}
          </h2>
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
      </section>
    </>
  );
}
