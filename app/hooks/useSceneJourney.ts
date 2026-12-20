"use client";

import { useEffect, type RefObject } from "react";
import { materia } from "../lib/materia";

const CHAPTERS = ["hero", "work", "experience", "about", "skills", "values", "contact"];
const COMPOSITIONS = [1, -0.65, 0.6, 0.75, -0.55, 0.55, 0.1];
// Colour arc: cold sea at the opening, warm earth in the middle, ember at the close.
const TINTS = [
  "var(--brand)",
  "var(--brand)",
  "var(--brand)",
  "#6b7a8f",
  "#8a6f5a",
  "var(--lead)",
  "var(--ember)",
];
const TINT_STEPS = 20;
/** Elements that paint with the chapter tint (see globals.css). */
const CHAPTER_TARGETS = "#scroll-progress, .hud-vignette, .projects-reel-progress";

/** Cache layout on resize; scrolling changes only the shared spring targets. */
export function useSceneJourney(
  ref: RefObject<HTMLElement | null>,
  ready: boolean,
  motion: boolean,
) {
  useEffect(() => {
    // The colour arc is not motion, so it runs even when motion is off.
    if (!ready || !ref.current) return;
    let anchors: number[] = [];
    let frame = 0;
    let needsMeasure = true;
    let lastTint = "";

    const update = () => {
      frame = 0;
      if (needsMeasure) {
        anchors = CHAPTERS.map((id) => {
          const section = document.getElementById(id);
          return section
            ? section.getBoundingClientRect().top + window.scrollY
            : Infinity;
        });
        needsMeasure = false;
      }
      const cursor = window.scrollY + window.innerHeight * 0.2;
      let index = 0;
      while (index < anchors.length - 1 && cursor >= anchors[index + 1])
        index++;
      const next = Math.min(index + 1, anchors.length - 1);
      const length = anchors[next] - anchors[index];
      const t =
        Number.isFinite(length) && length > 0
          ? Math.max(0, Math.min(1, (cursor - anchors[index]) / length))
          : 0;
      const blend = t * t * (3 - 2 * t);
      if (motion) {
        materia.chapter.target = index + blend;
        materia.composition.target =
          COMPOSITIONS[index] +
          (COMPOSITIONS[next] - COMPOSITIONS[index]) * blend;
      }
      // Quantised so the root custom property (full style recalc) changes ~20 times per chapter, not every frame.
      const mix = Math.round((1 - blend) * TINT_STEPS) * (100 / TINT_STEPS);
      const tint = `color-mix(in oklab, ${TINTS[index]} ${mix}%, ${TINTS[next]})`;
      if (tint !== lastTint) {
        lastTint = tint;
        // Only on the few elements that paint with it. On the root this
        // custom property restyled the whole page ~20 times per chapter
        // while scrolling.
        for (const el of document.querySelectorAll<HTMLElement>(CHAPTER_TARGETS))
          el.style.setProperty("--chapter", tint);
      }
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const measure = () => {
      needsMeasure = true;
      queue();
    };
    const observer = new ResizeObserver(measure);
    observer.observe(ref.current);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", measure);
    if (motion) materia.studio.target = 0;
    update();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", measure);
      for (const el of document.querySelectorAll<HTMLElement>(CHAPTER_TARGETS))
        el.style.removeProperty("--chapter");
    };
  }, [ready, motion, ref]);
}
