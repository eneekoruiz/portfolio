"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { triggerTectonicImpact } from "../lib/tectonic";

/** Faces a letter flickers through before it lands back on the block. */
const FACES: Partial<CSSStyleDeclaration>[] = [
  {
    fontFamily: 'Georgia, "Times New Roman", Times, serif',
    fontStyle: "italic",
    fontWeight: "700",
    fontVariationSettings: "normal",
    textTransform: "none",
  },
  {
    fontFamily: 'ui-monospace, "SF Mono", Menlo, Consolas, monospace',
    fontStyle: "normal",
    fontWeight: "800",
    fontVariationSettings: "normal",
  },
  {
    fontFamily: '"Materia Sans", sans-serif',
    fontStyle: "normal",
    fontVariationSettings: '"wdth" 25, "wght" 120',
  },
  {
    fontFamily: 'Georgia, "Times New Roman", Times, serif',
    fontStyle: "normal",
    fontWeight: "400",
    fontVariationSettings: "normal",
  },
];
const FONT_PROPS = [
  "font-family",
  "font-style",
  "font-weight",
  "font-variation-settings",
  "text-transform",
  "width",
  "text-align",
  "will-change",
];
const FIRST_BURST_MS = 900;
const STEP_MS = 85;
const FLIGHT_STEP_MS = 70;

/**
 * Typographic metamorphosis for the hero name, which rests as a solid
 * brutalist block.
 *
 *   burst  — once the intro has landed, and again on every click or tap on
 *            the name: the letters fly together into a tight ball in the
 *            middle, the ball trembles, the sand takes the hit (a tectonic
 *            ring, no flash), and the letters blow out past their places and
 *            spring back in, changing typeface every few frames in flight
 *            (serif italic, mono, a hairline condensed cut…) until they
 *            land as the block again;
 *   hover  — a letter the pointer reaches flickers through two faces.
 *
 * The flight uses the individual transform properties (translate, rotate,
 * scale) through CSS variables, so it composes with KineticText's own
 * per-letter transform instead of fighting it. Each letter's box is frozen
 * at its resting width while it changes face, so the line never reflows and
 * the sand engraving under it stays true. No render loop of its own: GSAP
 * drives the flight and sleeps when it ends.
 */
export function useTypeMorph(
  titleRef: RefObject<HTMLElement | null>,
  enabled: boolean,
) {
  useEffect(() => {
    const title = titleRef.current;
    if (!title || !enabled) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const chars = Array.from(
      title.querySelectorAll<HTMLElement>("[data-kinetic-char]"),
    ).filter((c) => c.textContent?.trim());
    if (chars.length === 0) return;

    const timers = new Set<ReturnType<typeof setTimeout>>();
    const intervals = new Set<ReturnType<typeof setInterval>>();
    const busy = new WeakSet<HTMLElement>();
    let visible = true;
    const later = (fn: () => void, ms: number) => {
      const id = setTimeout(() => {
        timers.delete(id);
        fn();
      }, ms);
      timers.add(id);
    };

    const freeze = (char: HTMLElement) => {
      busy.add(char);
      char.style.width = `${char.offsetWidth}px`;
      char.style.textAlign = "center";
    };
    const rest = (char: HTMLElement) => {
      for (const prop of FONT_PROPS) char.style.removeProperty(prop);
      busy.delete(char);
    };
    const pickFace = (char: HTMLElement, last: number) => {
      let face = Math.floor(Math.random() * FACES.length);
      if (face === last) face = (face + 1) % FACES.length;
      Object.assign(char.style, FACES[face]);
      return face;
    };

    const flicker = (char: HTMLElement, steps: number) => {
      if (busy.has(char)) return;
      freeze(char);
      let last = -1;
      for (let s = 0; s < steps; s++)
        later(() => {
          last = pickFace(char, last);
        }, s * STEP_MS);
      later(() => rest(char), steps * STEP_MS);
    };

    let bursting = false;
    let burstTl: gsap.core.Timeline | null = null;
    const burst = () => {
      if (bursting || !visible || document.hidden) return;
      bursting = true;
      const tb = title.getBoundingClientRect();
      const cx = tb.left + tb.width / 2;
      const cy = tb.top + tb.height / 2;
      const size = parseFloat(getComputedStyle(chars[0]).fontSize) || 120;
      const ball = size * 0.2;
      const flights = chars.map((char, i) => {
        const box = char.getBoundingClientRect();
        const x = box.left + box.width / 2;
        const y = box.top + box.height / 2;
        // A golden-angle spiral packs the letters into a round cluster.
        const angle = i * 2.39996;
        const r = ball * Math.sqrt((i + 0.5) / chars.length);
        return {
          char,
          inX: cx - x + Math.cos(angle) * r,
          inY: cy - y + Math.sin(angle) * r,
          outX: (x - cx) * 0.28 + gsap.utils.random(-0.25, 0.25) * size,
          outY: (y - cy) * 0.5 + gsap.utils.random(-0.35, 0.2) * size,
          spin: gsap.utils.random(-220, 220),
        };
      });
      // Faces change on their own clock while the letters travel.
      const flickers = flights.map(({ char }) => {
        freeze(char);
        // Own layer for the flight: moving it composites, never repaints.
        char.style.willChange = "translate, rotate, scale";
        let last = -1;
        const id = setInterval(() => {
          last = pickFace(char, last);
        }, FLIGHT_STEP_MS + Math.random() * 30);
        intervals.add(id);
        return id;
      });
      const landed = new Set<number>();
      const land = (i: number) => {
        if (landed.has(i)) return;
        landed.add(i);
        clearInterval(flickers[i]);
        intervals.delete(flickers[i]);
        rest(flights[i].char);
      };
      const tl = gsap.timeline({
        onComplete: () => {
          flights.forEach(({ char }, i) => {
            land(i);
            char.style.removeProperty("will-change");
            gsap.set(char, { clearProps: "--bx,--by,--br,--bs" });
          });
          bursting = false;
          burstTl = null;
        },
      });
      burstTl = tl;
      // Gather into the ball.
      flights.forEach((f, i) => {
        tl.to(
          f.char,
          {
            "--bx": `${f.inX}px`,
            "--by": `${f.inY}px`,
            "--br": `${f.spin}deg`,
            "--bs": 0.34,
            duration: 0.55,
            ease: "power3.in",
          },
          i * 0.025,
        );
      });
      // The ball trembles, then the sand takes the hit.
      tl.to(chars, {
        "--bs": 0.28,
        duration: 0.12,
        ease: "sine.inOut",
        yoyo: true,
        repeat: 1,
      }).call(() => triggerTectonicImpact(cx, cy, 1.5));
      // Blow out past their places, then spring back in and land.
      const out = tl.duration();
      flights.forEach((f, i) => {
        tl.to(
          f.char,
          {
            "--bx": `${f.outX}px`,
            "--by": `${f.outY}px`,
            "--br": `${-f.spin * 0.15}deg`,
            "--bs": 1.12,
            duration: 0.3,
            ease: "power3.out",
          },
          out,
        )
          .to(
            f.char,
            {
              "--bx": "0px",
              "--by": "0px",
              "--br": "0deg",
              "--bs": 1,
              duration: 0.75,
              ease: "elastic.out(1, 0.55)",
            },
            out + 0.3 + i * 0.03,
          )
          // Land on the block a beat before the spring settles.
          .call(() => land(i), undefined, out + 0.68 + i * 0.03);
      });
    };

    later(burst, FIRST_BURST_MS);

    let lastLetter: Element | null = null;
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch" || bursting) return;
      const letter = (event.target as Element).closest<HTMLElement>(
        "[data-kinetic-char]",
      );
      if (!letter || letter === lastLetter) return;
      lastLetter = letter;
      flicker(letter, 2);
    };
    const onLeave = () => {
      lastLetter = null;
    };
    // A click or a tap on the name sends it through the burst again.
    const onTap = () => burst();
    title.addEventListener("pointermove", onMove, { passive: true });
    title.addEventListener("pointerleave", onLeave);
    title.addEventListener("pointerup", onTap);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(title);

    return () => {
      burstTl?.kill();
      for (const id of timers) clearTimeout(id);
      for (const id of intervals) clearInterval(id);
      timers.clear();
      intervals.clear();
      observer.disconnect();
      title.removeEventListener("pointermove", onMove);
      title.removeEventListener("pointerleave", onLeave);
      title.removeEventListener("pointerup", onTap);
      for (const char of chars) {
        rest(char);
        gsap.set(char, { clearProps: "--bx,--by,--br,--bs" });
      }
    };
  }, [titleRef, enabled]);
}
