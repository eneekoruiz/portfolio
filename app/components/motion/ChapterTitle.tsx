"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import gsap from "gsap";
import {
  CRANE,
  GUST_AT,
  RISE_AT,
  RISE_SWEEP,
  addRise,
  clearRise,
  groundFrom,
  letterFrom,
} from "../../lib/sand-rise";

/** When a title starts to rise, from the moment it comes into view. */
const CHAPTER_RISE_AT = 0.3;
/** Section titles are smaller and lower on the page: a shorter lead-in still. */
const SECTION_RISE_AT = 0.1;

/** Joined scripts lose their shaping when split: they rise as whole words. */
const JOINED_SCRIPT = /[\u0590-\u08ff\u0900-\u0dff]/u;
/** Scripts written without spaces: each glyph is its own unit, no face alternation by word. */
const NO_SPACES = /[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/u;

function letterUnits(word: string): string[] {
  if (JOINED_SCRIPT.test(word)) return [word];
  if (typeof Intl.Segmenter !== "function") return Array.from(word);
  return Array.from(new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(word), (p) => p.segment);
}

/**
 * Words of a title. Spaces separate words (each word keeps its letters
 * together and the gap between words is real), and the trailing full stop
 * goes: the name has none either.
 */
function titleWords(text: string): string[] {
  const clean = text.replace(/[.。]\s*$/u, "").trim();
  return clean.split(/\s+/u).filter(Boolean);
}

/**
 * Which face each word takes. The first word is the eroded stone; short
 * words ("he", "del", "que") stay in the serif so a heavy block never lands
 * on a particle; the longer words after the first alternate, starting with
 * the serif: "DÓNDE he trabajado", "MÁS allá del CÓDIGO", "MIS proyectos".
 */
function facesFor(words: string[], spaceless: boolean): ("eroded" | "serif")[] {
  if (spaceless) return words.map(() => "serif");
  let nextLong: "eroded" | "serif" = "serif";
  return words.map((word, i) => {
    if (i === 0) return "eroded";
    if (Array.from(word).length <= 3) return "serif";
    const face = nextLong;
    nextLong = nextLong === "serif" ? "eroded" : "serif";
    return face;
  });
}

export type ChapterSize = "chapter" | "section" | "small";

/**
 * A title set in the hero's own faces, alternating word by word: the eroded
 * stone for the first word, the serif italic for the next, and so on
 * ("MIS proyectos", "DÓNDE he TRABAJADO").
 *
 * It is born the way the name is (lib/sand-rise): the first time it comes
 * into view, the sand under it tilts into view, a gust crosses it and every
 * letter stands up out of its mould, gaining depth as the sand slides off,
 * with a ripple in the sand beneath. "chapter" is the big centred title of a
 * chapter page; "section" opens a section, aligned to the start; "small"
 * only rises, with no sand plane.
 */
export function ChapterTitle({
  text,
  className = "",
  size = "chapter",
  motionEnabled,
  id,
}: {
  text: string;
  className?: string;
  size?: ChapterSize;
  motionEnabled: boolean;
  id?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLHeadingElement>(null);
  const small = size === "small";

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
      // As soon as it is really in: when it waited for the middle of the
      // screen, a quick scroll showed the section before its title.
      return box.top < window.innerHeight * 0.96 && box.bottom > 0;
    };
    if (el.dataset.shown === "true" && onScreen()) return;
    delete el.dataset.shown;
    // Hidden from now until the shot starts (CSS), so it never flashes in
    // whole before rising. Without this script it simply shows.
    el.dataset.riseReady = "true";
    const ground = root.querySelector<HTMLElement>("[data-chapter-ground]");
    const gust = root.querySelector<HTMLElement>("[data-chapter-gust]");
    let tl: gsap.core.Timeline | null = null;
    let played = false;
    let near = false;
    let frame = 0;
    const play = () => {
      const boxes = chars.map((char) => char.getBoundingClientRect());
      const rootBox = root.getBoundingClientRect();
      gsap.set(chars, letterFrom());
      if (ground) gsap.set(ground, { ...groundFrom(), opacity: 0 });
      el.dataset.shown = "true";
      tl = gsap.timeline({
        onComplete: () => {
          gsap.set(chars, { clearProps: "transform,opacity" });
          clearRise(chars);
        },
      });
      // The same letters' rise as the name, on a shorter lead-in: the name
      // has the welcome word before it, while these are scrolled onto and
      // must not keep the reader waiting. Small titles skip the crane.
      const riseAt = small ? 0.05 : size === "section" ? SECTION_RISE_AT : CHAPTER_RISE_AT;
      if (ground) {
        tl.to(ground, { opacity: 1, duration: 0.5, ease: "power1.out" }, 0)
          .to(ground, { rotationX: 0, scale: 1, duration: CRANE * (size === "section" ? 0.6 : 0.75), ease: "power3.inOut" }, 0);
      }
      if (gust) {
        tl.fromTo(
          gust,
          { xPercent: -100, opacity: 0 },
          { xPercent: 100, opacity: 1, duration: RISE_SWEEP + 0.7, ease: "power1.inOut" },
          Math.max(0, riseAt - (RISE_AT - GUST_AT)),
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
          // 2D: a ring per letter must not take a compositor layer each.
          { scale: 1.6, opacity: 0, duration: 1.1, ease: "power2.out", force3D: false, onComplete: () => ring.remove() },
        );
      });
    };
    // A threshold crossing alone is not enough: a title only 96px tall
    // crosses all its thresholds while it is still in the bottom band of the
    // screen, and then no further report comes. So while it is near (any part
    // in view), every scroll checks whether it has reached its shot.
    // The page is still settling right after mount (the hero has not taken
    // its height yet) and a title far below can look on screen: wait a beat.
    const mountedAt = performance.now();
    const settleTimer = window.setTimeout(() => onScroll(), 450);
    const check = () => {
      frame = 0;
      if (played || !near || !onScreen()) return;
      if (performance.now() - mountedAt < 400 && window.scrollY === 0) return;
      played = true;
      stop();
      play();
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    const stop = () => {
      window.clearTimeout(settleTimer);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    };
    const io = new IntersectionObserver(([entry]) => {
      near = entry.isIntersecting;
      if (near) {
        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();
      } else {
        window.removeEventListener("scroll", onScroll);
      }
    });
    io.observe(el);
    return () => {
      stop();
      if (tl) {
        tl.progress(1);
        tl.kill();
      }
      root.querySelectorAll(".chapter-ripple").forEach((ring) => ring.remove());
    };
  }, [motionEnabled, small, size, text]);

  const words = titleWords(text);
  const spaceless = words.length === 1 && NO_SPACES.test(words[0]);
  const faces = facesFor(words, spaceless);
  // Each letter's place in the whole title, and a fixed scatter from it, for
  // the wind that takes the chapter title away (CSS, project-reel.css).
  let k = 0;
  const charStyle = () => {
    const index = k++;
    return { "--k": index, "--j": ((index * 37) % 7) - 3 } as CSSProperties;
  };
  return (
    <div ref={rootRef} className={`chapter-root ${className}`} data-chapter={size}>
      {!small && (
        <div className="chapter-sand" aria-hidden="true">
          <div className="chapter-ground" data-chapter-ground />
          <div className="chapter-gust" data-chapter-gust />
        </div>
      )}
      <h2 ref={ref} id={id} className="chapter-title" data-size={size} aria-label={text.replace(/[.。]\s*$/u, "")}>
        {words.map((word, i) => (
          <span
            key={i}
            className="chapter-word"
            data-face={faces[i]}
            style={{ "--i": i } as CSSProperties}
            aria-hidden="true"
          >
            {letterUnits(word).map((unit, u) => (
              <span key={u} className="chapter-char" data-rise-char style={charStyle()}>
                {unit}
              </span>
            ))}
          </span>
        ))}
      </h2>
    </div>
  );
}
