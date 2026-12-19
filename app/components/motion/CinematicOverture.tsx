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

interface CinematicOvertureProps {
  lang: Lang;
  /** skipped: the visitor asked to skip, so the hero should not play its own shot. */
  onComplete: (skipped: boolean) => void;
}

/**
 * CinematicOverture — the "Bienvenido" prologue, ≈ 4 s, one GSAP timeline.
 *
 *   Act 1 · Awakening — film grain and a soft bloom, nothing else.
 *   Act 2 · Presence  — the welcome word rises letter by letter through a
 *           mask, holds a breath and lifts away. Nothing else on screen.
 *   Act 3 · Transfer  — the bloom opens and the curtain fades onto the hero,
 *           which is already framed looking across the sand, so its crane
 *           shot continues the movement without a cut.
 *
 * Performance: only transform, opacity and clip-path are animated (no layout,
 * no animated blur radius); the bloom is a pre-blurred gradient that only
 * scales. The overlay is removed from the DOM when it finishes.
 * Escape, Enter, Space or a click end it at once; the skip button is only
 * visible when it has keyboard focus.
 */
export function CinematicOverture({ lang, onComplete }: CinematicOvertureProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const finishedRef = useRef(false);
  // `allowed`, not `enabled`: locking body scroll flips `enabled` off and the
  // overture would cancel itself on its first frame.
  const motionAllowed = useMotionPolicy().allowed;

  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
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

    const q = <T extends Element>(selector: string) =>
      container.querySelector<T>(selector);
    const grain = q<HTMLElement>(".overture-grain");
    const bloom = q<HTMLElement>(".overture-bloom");
    const chars = container.querySelectorAll<HTMLElement>(".overture-char");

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
    ).to(chars, { yPercent: -60, opacity: 0, duration: 0.5, stagger: 0.025, ease: "power3.in" }, 2.4);

    // Act 3 · Transfer. The bloom opens and the curtain lifts onto the hero.
    tl.to(bloom, { opacity: 0, scale: 1.4, duration: 0.6, ease: "power2.in" }, 2.8)
      .set(container, { pointerEvents: "none" }, 3.0)
      .to(container, { opacity: 0, duration: 0.55, ease: "power2.inOut" }, 3.05);

    return () => {
      unlock();
      window.removeEventListener("keydown", onKey);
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
      <div className="overture-grain" aria-hidden="true" />
      <div className="overture-bloom" aria-hidden="true" />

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
