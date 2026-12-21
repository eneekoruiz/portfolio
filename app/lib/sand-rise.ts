import type gsap from "gsap";

/**
 * How a title is born on this page: it stands up out of the sand. Shared by
 * the hero name (useHeroCinematic) and the chapter titles (ChapterTitle), so
 * both play the same shot with the same timings:
 *
 *   crane — the sand starts tilted away, as if seen towards the horizon, and
 *           the camera tilts down onto it;
 *   gust  — the wind crosses the sand, left to right;
 *   rise  — each letter stands up when the wind reaches it: it unfolds from
 *           its baseline, gains depth (--name-dig, 0 → 1) and the sand slides
 *           off it (--sand, 1 → 0), from sand colour to ink.
 */

/** Seconds the rise takes to travel from the first letter to the last. */
export const RISE_SWEEP = 0.62;
/** Seconds the crane takes. */
export const CRANE = 1.3;
/** When the gust starts and the letters begin to rise, from the shot's start. */
export const GUST_AT = 0.62;
export const RISE_AT = 1.12;

/**
 * First frames, as functions: GSAP writes into the vars objects it is given,
 * so a shared object reused by a second shot (the chapter title after the
 * hero) comes back changed and no longer applies.
 */
/** First frame of the sand (the plane the title is engraved in). */
export const groundFrom = () => ({ rotationX: 62, scale: 1.9, transformOrigin: "50% 55%" });

/** First frame of every letter: lying in its mould, covered in sand. */
export const letterFrom = () => ({
  opacity: 0,
  rotationX: 72,
  scale: 0.9,
  yPercent: 6,
  transformPerspective: 700,
  transformOrigin: "50% 88%",
  "--name-dig": 0,
  "--sand": 1,
});

/** When each letter rises: when the wind reaches its centre. */
export function riseDelays(boxes: DOMRect[], sweep = RISE_SWEEP) {
  const minX = Math.min(...boxes.map((b) => b.left));
  const maxX = Math.max(...boxes.map((b) => b.right));
  return boxes.map((b) => ((b.left + b.width / 2 - minX) / Math.max(1, maxX - minX)) * sweep);
}

/**
 * Adds the rise of `chars` to `tl`, starting at `at`. `onLetter` runs as each
 * letter starts to stand up (a ripple in the sand under it). `boxes` are the
 * letters at rest, read before letterFrom() moved them.
 */
export function addRise(
  tl: gsap.core.Timeline,
  chars: HTMLElement[],
  at: number,
  boxes: DOMRect[],
  onLetter?: (index: number, box: DOMRect) => void,
) {
  const delays = riseDelays(boxes);
  chars.forEach((char, i) => {
    const t = at + delays[i];
    if (onLetter) tl.add(() => onLetter(i, boxes[i]), t);
    tl.to(char, { opacity: 1, duration: 0.35, ease: "power1.out" }, t)
      .to(char, { rotationX: 0, scale: 1, yPercent: 0, duration: 1.05, ease: "expo.out" }, t)
      .to(char, { "--name-dig": 1, duration: 0.95, ease: "power2.out" }, t + 0.12)
      .to(char, { "--sand": 0, duration: 0.8, ease: "power2.inOut" }, t + 0.3);
  });
  return { boxes, end: at + RISE_SWEEP + 1.05 };
}

/** Removes what the rise left inline, once the letters are at rest. */
export function clearRise(chars: HTMLElement[]) {
  for (const char of chars) {
    char.style.removeProperty("--name-dig");
    char.style.removeProperty("--sand");
  }
}

/**
 * The rise played backwards: each letter, when the wind reaches it, takes the
 * sand back (--sand 0 → 1), loses its depth and lies down into its mould,
 * fading as it goes. Used by the welcome word, so it leaves the screen the
 * way every title arrives.
 */
export function addSink(
  tl: gsap.core.Timeline,
  chars: HTMLElement[],
  at: number,
  boxes: DOMRect[],
  onLetter?: (index: number, box: DOMRect) => void,
  sweep = RISE_SWEEP * 0.8,
) {
  const delays = riseDelays(boxes, sweep);
  chars.forEach((char, i) => {
    const t = at + delays[i];
    if (onLetter) tl.add(() => onLetter(i, boxes[i]), t + 0.25);
    tl.to(char, { "--sand": 1, duration: 0.35, ease: "power2.out" }, t)
      .to(char, { "--name-dig": 0, duration: 0.4, ease: "power2.in" }, t + 0.1)
      .to(
        char,
        { rotationX: 72, scale: 0.9, yPercent: 6, duration: 0.55, ease: "power3.in", transformPerspective: 700, transformOrigin: "50% 88%" },
        t + 0.15,
      )
      .to(char, { opacity: 0, duration: 0.3, ease: "power1.in" }, t + 0.42);
  });
  return { end: at + sweep + 0.72 };
}
