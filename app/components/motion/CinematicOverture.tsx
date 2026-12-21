"use client";

import { useEffect, useRef, useCallback } from "react";
import gsap from "gsap";
import type { Lang } from "../../types";
import { WELCOME_WORDS } from "../../data/welcome";
import { lockBodyScroll } from "../../lib/body-scroll-lock";
import { useMotionPolicy } from "../../hooks/useMotionEnabled";

const SKIP_LABELS: Record<Lang, string> = {
  es: "Saltar",
  en: "Skip",
  eu: "Saltatu",
  fr: "Passer",
  it: "Salta",
  de: "Überspringen",
  pt: "Pular",
  ca: "Omet",
  gl: "Omitir",
  ja: "スキップ",
  zh: "跳过",
  ar: "تخطي",
  ru: "Пропустить",
  ko: "건너뛰기",
  hi: "छोड़ें",
  tr: "Geç",
  nl: "Overslaan",
  sv: "Hoppa över",
  pl: "Pomiń",
  vi: "Bỏ qua",
};

// Joined scripts lose their shaping when split into spans: they reveal whole.
const WHOLE_WORD_LANGS = new Set<Lang>(["ar", "hi"]);

function revealUnits(word: string, lang: Lang): string[] {
  if (WHOLE_WORD_LANGS.has(lang)) return [word];
  if (typeof Intl.Segmenter !== "function") return Array.from(word);
  return Array.from(
    new Intl.Segmenter(lang, { granularity: "grapheme" }).segment(word),
    (part) => part.segment,
  );
}

/**
 * Breaks a letter into grains of sand that the wind carries to the right.
 * Plain dots that only translate, scale and fade; removed when they land.
 */
function scatter(container: HTMLElement, char: HTMLElement) {
  const box = char.getBoundingClientRect();
  const home = container.getBoundingClientRect();
  if (box.width === 0) return;
  const grains: HTMLElement[] = [];
  const frag = document.createDocumentFragment();
  for (let i = 0; i < GRAINS_PER_LETTER; i++) {
    const grain = document.createElement("span");
    grain.className = "overture-sand";
    const size = 2.5 + Math.random() * 4;
    grain.style.width = grain.style.height = `${size}px`;
    grain.style.left = `${box.left - home.left + box.width * (0.15 + Math.random() * 0.7)}px`;
    grain.style.top = `${box.top - home.top + box.height * (0.2 + Math.random() * 0.65)}px`;
    if (i % 3 === 0) grain.dataset.tone = "light";
    frag.appendChild(grain);
    grains.push(grain);
  }
  container.appendChild(frag);
  for (const grain of grains) {
    gsap.to(grain, {
      x: 120 + Math.random() * 320,
      y: -70 + Math.random() * 100,
      scale: 0.25,
      opacity: 0,
      duration: 1 + Math.random() * 0.7,
      ease: "power2.out",
      onComplete: () => grain.remove(),
    });
  }
}

interface CinematicOvertureProps {
  lang: Lang;
  /**
   * The wind has started to uncover the hero: its crane shot starts now,
   * under the curtain that is still sliding away, so it is one movement.
   */
  onHandoff?: () => void;
  /** skipped: the visitor asked to skip, so the hero should not play its own shot. */
  onComplete: (skipped: boolean) => void;
}

/** Grains of sand each letter breaks into when the wind takes it. */
const GRAINS_PER_LETTER = 16;

/**
 * CinematicOverture — the "Bienvenido" prologue, ≈ 4 s, one GSAP timeline.
 *
 *   Act 1 · Awakening — film grain and a soft bloom, nothing else.
 *   Act 2 · Presence  — the welcome word rises letter by letter through a
 *           mask and holds a breath.
 *   Act 3 · Wind      — a gust crosses from the left. Each letter, as it is
 *           reached, wears away from its left edge and breaks into grains
 *           of sand that fly on with the wind. The same wind slides the
 *           curtain off the hero, left to right, and the hero's crane shot
 *           starts under it (onHandoff): the wind that took the welcome is
 *           the wind that lifts the name.
 *
 * Performance: only transform, opacity and clip-path are animated (no layout,
 * no animated blur radius); the bloom is a pre-blurred gradient that only
 * scales, the curtain is a gradient sheet that only translates, and the
 * grains (≈ 90 dots) live for about a second. The overlay is removed from the
 * DOM when it finishes.
 * Escape, Enter, Space or a click end it at once; the skip button is only
 * visible when it has keyboard focus.
 */
export function CinematicOverture({ lang, onHandoff, onComplete }: CinematicOvertureProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const finishedRef = useRef(false);
  // `allowed`, not `enabled`: locking body scroll flips `enabled` off and the
  // overture would cancel itself on its first frame.
  const motionAllowed = useMotionPolicy().allowed;

  const onCompleteRef = useRef(onComplete);
  const onHandoffRef = useRef(onHandoff);
  useEffect(() => {
    onCompleteRef.current = onComplete;
    onHandoffRef.current = onHandoff;
  });

  const word = WELCOME_WORDS[lang] ?? WELCOME_WORDS.en;
  const skipLabel = SKIP_LABELS[lang] ?? SKIP_LABELS.en;

  const finish = useCallback((skipped: boolean) => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    tlRef.current?.kill();
    const container = containerRef.current;
    if (!container) {
      onCompleteRef.current(skipped);
      return;
    }
    container.style.pointerEvents = "none";
    gsap.to(container, {
      opacity: 0,
      duration: 0.3,
      ease: "power2.inOut",
      onComplete: () => onCompleteRef.current(skipped),
    });
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!motionAllowed || !container) {
      onCompleteRef.current(true);
      return;
    }
    const unlock = lockBodyScroll();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        finish(true);
      }
    };
    window.addEventListener("keydown", onKey);
    // Once the page is let go (below), scrolling ends the overture too.
    const onScrollIntent = () => finish(true);
    const scrollIntents = ["wheel", "touchmove"] as const;

    const q = <T extends Element>(selector: string) =>
      container.querySelector<T>(selector);
    const grain = q<HTMLElement>(".overture-grain");
    const bloom = q<HTMLElement>(".overture-bloom");
    const sheet = q<HTMLElement>(".overture-sheet");
    const gust = q<HTMLElement>(".overture-gust");
    const chars = Array.from(container.querySelectorAll<HTMLElement>(".overture-char"));

    const tl = gsap.timeline({
      defaults: { ease: "power3.out" },
      onComplete: () => {
        if (finishedRef.current) return;
        finishedRef.current = true;
        onCompleteRef.current(false);
      },
    });
    tlRef.current = tl;

    // Act 1 · Awakening (compositor-only: opacity and scale).
    tl.to(grain, { opacity: 0.05, duration: 0.9, ease: "power2.inOut" }, 0)
      .to(bloom, { opacity: 1, scale: 1, duration: 1.6, ease: "expo.out" }, 0.2);

    // Act 2 · Presence. The word rises through a mask.
    tl.fromTo(
      chars,
      { y: 0, yPercent: 105, rotationX: -60 },
      { yPercent: 0, rotationX: 0, duration: 0.8, stagger: 0.05, ease: "expo.out" },
      0.75,
    );

    // The word has landed and holds still: the moment to let the page go.
    // Releasing the lock switches motion back on, which restyles the page
    // once; done here it costs nothing visible, and the sand under the
    // curtain is already drawing when the wind uncovers it.
    tl.add(() => {
      unlock();
      for (const type of scrollIntents)
        window.addEventListener(type, onScrollIntent, { passive: true });
    }, 2.08);

    // Act 3 · Wind. A soft band of light crosses first; every letter wears
    // away from its left edge when the wind reaches it, and breaks into
    // grains that fly on to the right.
    const WIND_AT = 2.3;
    const LETTER_GAP = Math.min(0.06, 0.55 / Math.max(1, chars.length));
    if (gust) {
      tl.fromTo(
        gust,
        { xPercent: -100, opacity: 0 },
        { xPercent: 160, opacity: 1, duration: 1.3, ease: "power1.inOut" },
        WIND_AT - 0.25,
      ).to(gust, { opacity: 0, duration: 0.35 }, ">-0.35");
    }
    chars.forEach((char, i) => {
      const at = WIND_AT + i * LETTER_GAP;
      tl.add(() => scatter(container, char), at).to(
        char,
        { clipPath: "inset(-20% -20% -20% 105%)", x: 10, duration: 0.42, ease: "power2.in" },
        at,
      );
    });

    // The bloom opens, the curtain slides off the hero with the wind, and
    // the hero's crane shot starts under it.
    const SLIDE_AT = WIND_AT + 0.35;
    tl.to(bloom, { opacity: 0, scale: 1.4, duration: 0.6, ease: "power2.in" }, SLIDE_AT - 0.2)
      .to(grain, { opacity: 0, duration: 0.5 }, SLIDE_AT)
      .set(container, { pointerEvents: "none" }, SLIDE_AT)
      .add(() => onHandoffRef.current?.(), SLIDE_AT)
      .to(sheet, { xPercent: 100, duration: 1.05, ease: "power2.inOut" }, SLIDE_AT);

    return () => {
      unlock();
      window.removeEventListener("keydown", onKey);
      for (const type of scrollIntents) window.removeEventListener(type, onScrollIntent);
      tl.kill();
    };
  }, [motionAllowed, finish]);

  return (
    <div
      ref={containerRef}
      role="status"
      aria-live="polite"
      aria-label={`${word} · Eneko Ruiz`}
      onClick={() => finish(true)}
      className="cinematic-overture fixed inset-0 z-[9990] flex items-center justify-center overflow-hidden select-none cursor-pointer"
    >
      <div className="overture-sheet" aria-hidden="true" />
      <div className="overture-grain" aria-hidden="true" />
      <div className="overture-bloom" aria-hidden="true" />
      <div className="overture-gust" aria-hidden="true" />

      <div className="relative z-10 flex flex-col items-center">
        <div className="overture-word" aria-hidden="true" dir="auto">
          {revealUnits(word, lang).map((char, i) => (
            <span key={i} className="overture-mask">
              <span className="overture-char">
                {char === " " ? "\u00A0" : char}
              </span>
            </span>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          finish(true);
        }}
        className="overture-skip"
        aria-label={skipLabel}
      >
        {skipLabel}
      </button>
    </div>
  );
}
