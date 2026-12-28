"use client";

import { useCallback, useEffect, useRef, type CSSProperties } from "react";
import gsap from "gsap";
import { useLocale } from "../../i18n/LocaleProvider";
import { lockScroll } from "../../lib/scroll-lock";
import { playFilm, type Playing } from "../../lib/sand/film";
import { heroStage, type Letter } from "../../lib/sand/stage";
import { useMotionPolicy } from "../../hooks/useMotionEnabled";
import { letterUnits } from "../../lib/titles";
import { introWanted } from "../IntroProvider";
import { titleLetters } from "./SandField";

/** Roughly how long the word is, for its size: a CJK letter takes two. */
const wordUnits = (word: string) =>
  Math.max(
    7,
    Array.from(word.normalize("NFC").replace(/\p{M}/gu, "")).reduce(
      (sum, char) => sum + (/[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/u.test(char) ? 2.3 : 1),
      0,
    ),
  );

/** Leaving counts: whoever comes back finds the page, not half an opening. */
const WAYS_OUT = ["keydown", "pointerdown", "wheel", "touchmove", "visibilitychange"] as const;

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
export function CinematicOverture({ onComplete }: { onComplete: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const skipRef = useRef<() => void>(() => {});
  const motionAllowed = useMotionPolicy().allowed;
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  });

  const { t } = useLocale();
  const [welcome, iam] = t.welcome;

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
    // Asked here too: this runs before the provider has had time to say no,
    // and it is about to take the page to the top.
    if (!introWanted() || !motionAllowed || !container || !hero || !title || !first || !second || !sheet) {
      onCompleteRef.current();
      return;
    }
    // So late that the page is already showing without it (overture.css).
    if (getComputedStyle(container).visibility === "hidden") {
      onCompleteRef.current();
      return;
    }
    const covered = document.querySelectorAll<HTMLElement>("[data-cinematic]");
    for (const el of covered) el.dataset.cinematic = "on";
    const restoration = history.scrollRestoration;
    history.scrollRestoration = "manual";
    if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: "instant" });
    // The page behind keeps its motion on: switching it off and on again
    // restyles the whole page, and that hitch would land mid-shot.
    const unlock = lockScroll();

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
      for (const el of covered) el.removeAttribute("data-cinematic");
      onCompleteRef.current();
    };
    const skip = () => {
      if (film) film.skip();
      else leave();
    };
    skipRef.current = skip;
    const onWayOut = (event: Event) => {
      if (event.type === "visibilitychange" && !document.hidden) return;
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
      gsap.to(sheet, { opacity: 0, duration: 0.4, ease: "power1.inOut" });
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
      data-cinematic=""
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
        {t.ui.skipIntro}
      </button>
    </div>
  );
}
