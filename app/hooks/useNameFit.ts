"use client";

import { useEffect, type RefObject } from "react";
import { FACES, applyCase, faceFont } from "../lib/name-faces";

/** Share of the title's width the widest line may fill. */
const FILL_MOBILE = 0.97;
const FILL_DESKTOP = 0.9;
/** Share of the viewport height the two lines may take. */
const HEIGHT_MOBILE = 0.4;
const HEIGHT_DESKTOP = 0.56;
const LINE_HEIGHT = 0.82;
const REF_PX = 100;

/**
 * Sizes the hero name so it is as big as the stage allows, in every face.
 *
 * The resting face (FACES[0]) sets the title's font size: its widest line
 * fills the width, unless the two lines would grow taller than the
 * viewport allows. Each other face gets a ratio to that size (--fit-<id>),
 * so it fills the same width without outgrowing the resting face by more
 * than its maxScale. The CSS keeps the line boxes at the resting face's
 * height, so changing face never moves the text below the name.
 *
 * Widths come from the canvas (the faces are static fonts, so canvas and
 * page agree), measured letter by letter like the page lays them out:
 * each letter is its own inline block, with no kerning between them.
 * Runs once the faces load and whenever the stage changes size, then tells
 * the sand to re-engrave the letters.
 */
export function useNameFit(titleRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const title = titleRef.current;
    if (!title) return;
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const lines = (Array.from(title.children) as HTMLElement[]).map((line) =>
      Array.from(line.querySelectorAll<HTMLElement>("[data-kinetic-char]"))
        .map((char) => char.textContent ?? "")
        .filter((ch) => ch.trim()),
    );
    if (lines.every((line) => line.length === 0)) return;

    let frame = 0;
    let lastKey = "";

    /** Width of the widest line, in em of the face. */
    const widest = (index: number) => {
      const face = FACES[index];
      ctx.font = faceFont(face, REF_PX);
      let max = 0;
      for (const line of lines) {
        let width = 0;
        for (const ch of line)
          width += ctx.measureText(applyCase(ch, face.transform)).width / REF_PX + face.tracking;
        max = Math.max(max, width);
      }
      return max;
    };

    const fit = () => {
      frame = 0;
      const width = title.clientWidth;
      if (!width) return;
      const mobile = innerWidth < 768;
      const room = width * (mobile ? FILL_MOBILE : FILL_DESKTOP);
      const tall = innerHeight * (mobile ? HEIGHT_MOBILE : HEIGHT_DESKTOP);
      const cap = tall / (lines.length * LINE_HEIGHT);
      const restEm = widest(0);
      if (!restEm) return;
      const base = Math.min(room / restEm, cap);
      title.style.fontSize = `${base.toFixed(2)}px`;
      for (let i = 1; i < FACES.length; i++) {
        const em = widest(i);
        const px = em ? Math.min(room / em, base * FACES[i].maxScale) : base;
        title.style.setProperty(`--fit-${FACES[i].id}`, (px / base).toFixed(4));
      }
      window.dispatchEvent(new Event("sand-glyphs"));
    };
    const schedule = () => {
      // The mobile toolbar sliding in and out changes the height by a few
      // dozen pixels: not worth re-engraving the sand for.
      const key = `${title.clientWidth}x${Math.round(innerHeight / 60)}`;
      if (key === lastKey) return;
      lastKey = key;
      if (!frame) frame = requestAnimationFrame(fit);
    };

    const observer = new ResizeObserver(schedule);
    observer.observe(title);
    addEventListener("resize", schedule);
    let alive = true;
    // Size with the real faces: until they load, the canvas would measure a
    // fallback.
    Promise.all(
      FACES.map((face) => document.fonts?.load(faceFont(face, REF_PX)).catch(() => [])),
    ).then(() => {
      if (!alive) return;
      lastKey = "";
      schedule();
    });

    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      removeEventListener("resize", schedule);
      title.style.removeProperty("font-size");
      for (const face of FACES) title.style.removeProperty(`--fit-${face.id}`);
    };
  }, [titleRef]);
}
