"use client";

import { useCallback, useEffect, useRef, type CSSProperties } from "react";
import gsap from "gsap";
import type { Lang } from "../../types";
import { WELCOME } from "../../data/welcome";
import { lockBodyScroll } from "../../lib/body-scroll-lock";
import { playFilm, type Playing } from "../../lib/sand/film";
import { heroStage, type Letter } from "../../lib/sand/stage";
import { useMotionPolicy } from "../../hooks/useMotionEnabled";
import { letterUnits } from "../../lib/titles";
import { titleLetters } from "./SandField";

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

/** Roughly how long the word is, for its size: a CJK letter takes two. */
const wordUnits = (word: string) =>
  Math.max(
    7,
    Array.from(word.normalize("NFC").replace(/\p{M}/gu, "")).reduce(
      (sum, char) => sum + (/[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/u.test(char) ? 2.3 : 1),
      0,
    ),
  );

const WAYS_OUT = ["keydown", "pointerdown", "wheel", "touchmove"] as const;

interface CinematicOvertureProps {
  lang: Lang;
  /** The opening is over, or was never shown. */
  onComplete: () => void;
}

/** How long the opening waits for the sand before it plays without it. */
const PATIENCE_MS = 1500;

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/** Resolves when useNameFit has given the name its size. */
const fitted = (title: HTMLElement) =>
  title.style.fontSize
    ? Promise.resolve()
    : new Promise<void>((resolve) =>
        window.addEventListener("sand-glyphs", () => resolve(), { once: true }),
      );

/**
 * The welcome. A plain sheet in the page's colour covers the first moments,
 * while the hero's sand gets ready; then it lifts and the opening plays on
 * that very sand (lib/sand/film): "Bienvenido", "soy" and the name stand up
 * out of the dunes one after another, all in one shot. This component only
 * lends it the words, which are real text, and the way out: any key, click,
 * swipe or turn of the wheel goes straight to the page.
 */
export function CinematicOverture({ lang, onComplete }: CinematicOvertureProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const skipRef = useRef<() => void>(() => {});
  const motionAllowed = useMotionPolicy().allowed;
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  });

  const [welcome, iam] = WELCOME[lang] ?? WELCOME.en;
  const skipLabel = SKIP_LABELS[lang] ?? SKIP_LABELS.en;

  /** The ripple a letter leaves in the sand also runs up its own stroke. */
  const ring = useCallback((char: HTMLElement, strength = 0.95) => {
    gsap.fromTo(
      char,
      { "--ring": 0, "--ring-o": 0 },
      {
        keyframes: [
          { "--ring-o": strength, duration: 0.3, ease: "power1.out" },
          { "--ring-o": 0, duration: 1, ease: "power2.in" },
        ],
        "--ring": 1.15,
        duration: 1.3,
        ease: "power2.out",
      },
    );
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const hero = document.getElementById("hero");
    const title = hero?.querySelector<HTMLElement>("[data-sand-name]");
    const [first, second] = Array.from(
      container?.querySelectorAll<HTMLElement>(".overture-word") ?? [],
    );
    const sheet = container?.querySelector<HTMLElement>(".overture-sheet");
    if (!motionAllowed || !container || !hero || !title || !first || !second || !sheet) {
      onCompleteRef.current();
      return;
    }
    // The page behind keeps its motion on: switching it off and on again
    // restyles the whole page, and that hitch would land mid-shot.
    const unlock = lockBodyScroll({ pauseMotion: false });
    const restoration = history.scrollRestoration;
    history.scrollRestoration = "manual";
    if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: "instant" });

    let film: Playing | null = null;
    let over = false;
    const leave = () => {
      if (over) return;
      over = true;
      for (const type of WAYS_OUT) window.removeEventListener(type, onWayOut);
      history.scrollRestoration = restoration;
      unlock();
      // The CSS keeps the name and the interface hidden while this is here
      // (React will find it gone a moment later).
      for (const el of document.querySelectorAll("[data-cinematic]"))
        el.removeAttribute("data-cinematic");
      onCompleteRef.current();
    };
    const skip = () => {
      if (film) film.skip();
      else leave();
    };
    skipRef.current = skip;
    const onWayOut = (event: Event) => {
      if (event instanceof KeyboardEvent) {
        if (["Tab", "Shift", "Alt", "Control", "Meta"].includes(event.key)) return;
        // The skip button answers for itself.
        if (container.contains(document.activeElement)) return;
      }
      skip();
    };
    for (const type of WAYS_OUT) window.addEventListener(type, onWayOut, { passive: true });

    void (async () => {
      const late = wait(PATIENCE_MS);
      const stage = await heroStage();
      await Promise.race([fitted(title), late]);
      const chars = titleLetters(first);
      const [welcome, iam, name] = await Promise.all([
        stage.prepare(first, chars),
        stage.prepare(second, titleLetters(second)),
        stage.prepare(title, titleLetters(title)),
        Promise.race([stage.ready, late]),
      ]);
      if (over) return;
      if (!welcome || !iam || !name) {
        leave();
        return;
      }
      film = playFilm({
        stage,
        welcome,
        iam,
        name,
        ui: Array.from(document.querySelectorAll<HTMLElement>("[data-cinematic] [data-cine-ui]")),
        onLetter: (letter: Letter) => ring(letter.el),
        // While it stands, one slow wave runs through the word.
        onStanding: () =>
          chars.forEach((char, i) =>
            gsap.delayedCall((i / Math.max(1, chars.length - 1)) * 0.45, ring, [char, 0.7]),
          ),
        onDone: leave,
      });
      gsap.to(sheet, { opacity: 0, duration: 0.6, ease: "power1.inOut" });
    })();

    return () => {
      skipRef.current = () => {};
      film?.kill();
      if (!over) {
        over = true;
        for (const type of WAYS_OUT) window.removeEventListener(type, onWayOut);
        history.scrollRestoration = restoration;
        unlock();
      }
    };
  }, [motionAllowed, ring]);

  return (
    <div
      ref={containerRef}
      role="status"
      aria-live="polite"
      aria-label={`${welcome}, ${iam} Eneko Ruiz`}
      className="cinematic-overture"
    >
      <div className="overture-sheet" aria-hidden="true" />
      {[welcome, iam].map((word) => (
        <div
          key={word}
          className="overture-word"
          dir="auto"
          aria-hidden="true"
          style={{ "--units": wordUnits(word) } as CSSProperties}
        >
          {letterUnits(word).map((char, i) => (
            <span key={i} className="sand-letter" data-letter data-ch={char === " " ? "\u00A0" : char}>
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </div>
      ))}
      <button type="button" onClick={() => skipRef.current()} className="overture-skip">
        {skipLabel}
      </button>
    </div>
  );
}
