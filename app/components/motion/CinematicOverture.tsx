"use client";

import { useEffect, useRef, useCallback } from "react";
import gsap from "gsap";
import type { Lang } from "../../types";
import { WELCOME_WORDS } from "../../data/welcome";
import { lockBodyScroll } from "../../lib/body-scroll-lock";
import { useMotionPolicy } from "../../hooks/useMotionEnabled";
import {
  CRANE,
  addRise,
  addSink,
  groundFrom,
  letterFrom,
  RISE_SWEEP,
} from "../../lib/sand-rise";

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
  /**
   * The wind has started to uncover the hero: its crane shot starts now,
   * under the curtain that is still sliding away, so it is one movement.
   */
  onHandoff?: () => void;
  /** skipped: the visitor asked to skip, so the hero should not play its own shot. */
  onComplete: (skipped: boolean) => void;
}

/**
 * CinematicOverture — the "Bienvenido" prologue, ≈ 4 s, one GSAP timeline.
 *
 *   Act 1 · Sand     — grain, and the camera tilts down onto a bed of sand.
 *   Act 2 · Welcome  — the word stands up out of the sand exactly as every
 *           title on the page does (lib/sand-rise): the wind crosses, each
 *           letter unfolds, gains depth and sheds the sand, with a ripple.
 *   Act 3 · Hand-off — the wind returns and the word lies back down into the
 *           sand, letter by letter; the curtain slides off with it and the
 *           hero's crane shot starts underneath (onHandoff), so the name rises
 *           from the same sand the welcome sank into.
 *
 * Performance: only transform, opacity and clip-path are animated (no layout,
 * no animated blur radius); the curtain is a gradient sheet that only
 * translates. The overlay is removed from the DOM when it finishes.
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
    const sheet = q<HTMLElement>(".overture-sheet");
    const stage = q<HTMLElement>(".overture-stage");
    const ground = q<HTMLElement>("[data-chapter-ground]");
    const gust = q<HTMLElement>("[data-chapter-gust]");
    const chars = Array.from(container.querySelectorAll<HTMLElement>("[data-rise-char]"));
    if (!stage) return;

    // The same ripple every title leaves in the sand, under each letter.
    const ripple = (b: DOMRect) => {
      const home = stage.getBoundingClientRect();
      const ring = document.createElement("span");
      ring.className = "chapter-ripple";
      ring.setAttribute("aria-hidden", "true");
      ring.style.left = `${b.left - home.left + b.width / 2}px`;
      ring.style.top = `${b.bottom - home.top - b.height * 0.1}px`;
      ring.style.width = `${b.width * 1.5}px`;
      stage.appendChild(ring);
      gsap.fromTo(
        ring,
        { scale: 0.2, opacity: 0.55 },
        { scale: 1.6, opacity: 0, duration: 1.1, ease: "power2.out", force3D: false, onComplete: () => ring.remove() },
      );
    };

    // The same rings, inside the letter: they start at its foot, where the
    // sand gives way, and run up through the stroke (a copy of the glyph,
    // clipped to its shape, in overture.css). Only two custom properties
    // move, no layout.
    const ringIn = (char: HTMLElement | undefined, strength = 0.95) => {
      if (!char) return;
      gsap.fromTo(
        char,
        { "--ring": 0, "--ring-o": 0 },
        {
          keyframes: [
            { "--ring-o": strength, duration: 0.3, ease: "power1.out" },
            { "--ring-o": 0, duration: 1.1, ease: "power2.in" },
          ],
          "--ring": 1.15,
          duration: 1.4,
          ease: "power2.out",
        },
      );
    };

    // Resting geometry, read before anything moves.
    const boxes = chars.map((char) => char.getBoundingClientRect());

    const tl = gsap.timeline({
      defaults: { ease: "power3.out" },
      onComplete: () => {
        if (finishedRef.current) return;
        finishedRef.current = true;
        onCompleteRef.current(false);
      },
    });
    tlRef.current = tl;
    tl.set(chars, letterFrom());
    if (ground) tl.set(ground, { ...groundFrom(), opacity: 0 });

    // Act 1 · The sand. Grain, and the camera tilts down onto the sand bed.
    tl.to(grain, { opacity: 0.05, duration: 0.9, ease: "power2.inOut" }, 0);
    if (ground) {
      tl.to(ground, { opacity: 1, duration: 0.6, ease: "power1.out" }, 0.1)
        .to(ground, { rotationX: 0, scale: 1, duration: CRANE * 0.8, ease: "power3.inOut" }, 0.1);
    }

    // Act 2 · The word stands up out of the sand, as every title does.
    const RISE_FROM = 0.6;
    if (gust) {
      tl.fromTo(
        gust,
        { xPercent: -100, opacity: 0 },
        { xPercent: 100, opacity: 1, duration: RISE_SWEEP + 0.7, ease: "power1.inOut" },
        RISE_FROM - 0.4,
      ).to(gust, { opacity: 0, duration: 0.4 }, ">-0.4");
    }
    addRise(tl, chars, RISE_FROM, boxes, (i, b) => {
      ripple(b);
      ringIn(chars[i]);
    });

    // While the word stands, one slow wave runs through it from left to
    // right, the sand still settling inside the letters.
    const WAVE_AT = RISE_FROM + RISE_SWEEP + 0.35;
    chars.forEach((char, i) =>
      tl.add(() => ringIn(char, 0.7), WAVE_AT + (i / Math.max(1, chars.length - 1)) * 0.55),
    );

    // The word stands and holds still: the moment to let the page go.
    // Releasing the lock switches motion back on, which restyles the page
    // once; done here it costs nothing visible, and the hero's sand under the
    // curtain is already drawing when it is uncovered.
    const HOLD = RISE_FROM + RISE_SWEEP + 1.05;
    tl.add(() => {
      unlock();
      for (const type of scrollIntents)
        window.addEventListener(type, onScrollIntent, { passive: true });
    }, HOLD - 0.15);

    // Act 3 · The wind comes back and the word lies down into the sand,
    // letter by letter, left to right: the rise played backwards.
    const SINK_AT = HOLD + 0.18;
    if (gust) {
      tl.fromTo(
        gust,
        { xPercent: -100, opacity: 0 },
        { xPercent: 100, opacity: 1, duration: RISE_SWEEP + 0.6, ease: "power1.inOut" },
        SINK_AT - 0.3,
      ).to(gust, { opacity: 0, duration: 0.35 }, ">-0.35");
    }
    addSink(tl, chars, SINK_AT, boxes, (i, b) => {
      ripple(b);
      ringIn(chars[i]);
    });

    // As the last letters go down, the curtain slides off with the wind and
    // the hero's crane shot starts under it: the name rises from the same
    // sand the welcome sank into.
    const SLIDE_AT = SINK_AT + 0.45;
    tl.to(grain, { opacity: 0, duration: 0.5 }, SLIDE_AT)
      .set(container, { pointerEvents: "none" }, SLIDE_AT)
      .add(() => onHandoffRef.current?.(), SLIDE_AT)
      .to(sheet, { xPercent: 100, duration: 1.1, ease: "power2.inOut" }, SLIDE_AT)
      .to(stage, { xPercent: 12, opacity: 0, duration: 0.8, ease: "power2.in" }, SLIDE_AT + 0.1);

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

      {/* The welcome is set like the titles: the serif face, standing up out
          of its own patch of sand (project-reel.css, .chapter-*). */}
      <div className="overture-stage chapter-root relative z-10" data-chapter="chapter" aria-hidden="true">
        <div className="chapter-sand">
          <div className="chapter-ground" data-chapter-ground />
          <div className="chapter-gust" data-chapter-gust />
        </div>
        <div className="chapter-title overture-word" data-size="chapter" dir="auto">
          <span className="chapter-word" data-face="serif">
            {revealUnits(word, lang).map((char, i) => (
              <span key={i} className="chapter-char" data-rise-char data-ch={char === " " ? "\u00A0" : char}>
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </span>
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
