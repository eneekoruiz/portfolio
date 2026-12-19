"use client";

import { useEffect, type RefObject } from "react";

const MIN_WDTH = 25;
const MAX_WDTH = 151;

/**
 * Brutalist block for the hero name: every line of the title is stretched
 * along the variable font's width axis until it is exactly as wide as the
 * first line, so "ENEKO / RUIZ." reads as one solid slab of type.
 *
 * Each line gets --name-w (the "wdth" value the CSS adds to the scroll
 * tension), measured on its layout box so transforms never skew it. Glyph
 * width is close to linear in wdth, so two secant steps land within a pixel.
 * Runs after the web font loads and when the title changes size, then tells
 * the sand to re-engrave the letters.
 */
export function useNameFit(titleRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const title = titleRef.current;
    if (!title) return;
    let frame = 0;
    let lastWidth = -1;

    const fit = () => {
      frame = 0;
      const lines = Array.from(title.children) as HTMLElement[];
      if (lines.length < 2) return;
      const box = (line: HTMLElement) =>
        (line.firstElementChild as HTMLElement | null)?.offsetWidth ?? 0;
      const base = parseFloat(getComputedStyle(lines[0]).getPropertyValue("--name-w")) || 100;
      lines[0].style.removeProperty("--name-w");
      const target = box(lines[0]);
      if (!target) return;
      for (const line of lines.slice(1)) {
        let w0 = base;
        line.style.setProperty("--name-w", String(w0));
        let a = box(line);
        if (!a) continue;
        let w1 = Math.max(MIN_WDTH, Math.min(MAX_WDTH, w0 * (target / a)));
        for (let i = 0; i < 2 && Math.abs(w1 - w0) > 0.2; i++) {
          line.style.setProperty("--name-w", w1.toFixed(2));
          const b = box(line);
          if (!b || b === a) break;
          const next = w1 + ((target - b) * (w1 - w0)) / (b - a);
          w0 = w1;
          a = b;
          w1 = Math.max(MIN_WDTH, Math.min(MAX_WDTH, next));
        }
        line.style.setProperty("--name-w", w1.toFixed(2));
      }
      window.dispatchEvent(new Event("sand-glyphs"));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(fit);
    };

    const observer = new ResizeObserver(([entry]) => {
      const width = Math.round(entry.contentRect.width);
      if (width === lastWidth) return;
      lastWidth = width;
      schedule();
    });
    observer.observe(title);
    let alive = true;
    document.fonts?.ready.then(() => {
      if (alive) schedule();
    });

    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      for (const line of Array.from(title.children) as HTMLElement[])
        line.style.removeProperty("--name-w");
    };
  }, [titleRef]);
}
