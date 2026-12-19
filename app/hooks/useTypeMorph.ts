"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { triggerTectonicImpact } from "../lib/tectonic";

type Face = Partial<CSSStyleDeclaration>;

interface Stage {
  /** null: the brutalist block itself (every inline override removed). */
  face: Face | null;
  /** How long the name rests in this face before the next change. */
  hold: number;
  /** How the name arrives in this face. */
  enter: "burst" | "wave";
  /** Each letter leans and drops a little: an irregular, eroded line. */
  jitter?: boolean;
  /** Optical size match for faces that read small at the same font size. */
  scale?: number;
  /** A blinking cursor after the last letter. */
  caret?: boolean;
}

/**
 * The name's four selves, in order, a small story about who it belongs to:
 * the brutalist block (identity) erodes into sand (irregular letters, the
 * hero's own material), resolves into an editorial serif (design), then
 * into code (engineering), and blows back into the block.
 */
const STAGES: Stage[] = [
  { face: null, hold: 2600, enter: "burst" },
  {
    face: {
      fontFamily: '"Name Eroded", "Materia Sans", sans-serif',
      fontStyle: "normal",
      fontWeight: "400",
      fontVariationSettings: "normal",
    },
    hold: 2200,
    enter: "burst",
    jitter: true,
  },
  {
    face: {
      fontFamily: '"Name Serif", Georgia, "Times New Roman", serif',
      fontStyle: "italic",
      fontWeight: "400",
      fontVariationSettings: "normal",
      textTransform: "none",
    },
    hold: 2300,
    enter: "wave",
    scale: 1.14,
  },
  {
    face: {
      fontFamily: '"Name Mono", ui-monospace, "SF Mono", Menlo, monospace',
      fontStyle: "normal",
      fontWeight: "700",
      fontVariationSettings: "normal",
      textTransform: "lowercase",
    },
    hold: 2300,
    enter: "wave",
    caret: true,
  },
];

/** Faces a letter flashes through in flight, on top of the four selves. */
const FLASH: Face[] = [
  ...STAGES.flatMap((s) => (s.face ? [s.face] : [])),
  {
    fontFamily: 'Georgia, "Times New Roman", Times, serif',
    fontStyle: "normal",
    fontWeight: "400",
    fontVariationSettings: "normal",
  },
  {
    fontFamily: '"Materia Sans", sans-serif',
    fontStyle: "normal",
    fontVariationSettings: '"wdth" 25, "wght" 120',
  },
];

const FONT_PROPS = [
  "font-family",
  "font-style",
  "font-weight",
  "font-variation-settings",
  "text-transform",
];
const POSE_PROPS = ["--sr", "--sy", "--ss"];
const FONTS = ['1em "Name Eroded"', 'italic 1em "Name Serif"', '700 1em "Name Mono"'];
const FIRST_CHANGE_MS = 1300;
const STEP_MS = 80;
const FLIGHT_STEP_MS = 70;
/** How far behind its left neighbour each letter catches the wave. */
const WAVE_GAP_MS = 55;

/**
 * Typographic metamorphosis for the hero name.
 *
 * Every two or three seconds the name becomes its next self (STAGES):
 *
 *   burst — the letters fly together into a tight ball in the middle, the
 *           ball trembles, the sand takes the hit (a tectonic ring, no
 *           flash), and the letters blow out and spring back, flashing
 *           through typefaces in flight until they land in the new face;
 *   wave  — a band of typefaces sweeps across the name from left to right,
 *           each letter lifting a little as it passes and settling in the
 *           new face.
 *
 * A click or a tap moves on to the next self at once; the pointer resting
 * on the name pauses the cycle and makes each letter it touches flicker.
 * The cycle runs only while the hero is at the top of the page and the tab
 * is visible; scrolling away puts the block back, so the scroll shot and
 * the sand always see the real name. While the name wears another face its
 * shadow on the sand fades, since the sand only knows the block's shape.
 *
 * Letters fly on the individual transform properties (translate, rotate,
 * scale) through CSS variables, composing with KineticText's own transform.
 * No render loop of its own: timers and GSAP, asleep between changes.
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
    const last = chars[chars.length - 1];

    // The other faces are tiny subsets: ask for them now, well before the
    // first change, so no letter ever lands in a fallback.
    for (const font of FONTS) document.fonts?.load(font).catch(() => {});

    const timers = new Set<ReturnType<typeof setTimeout>>();
    const intervals = new Set<ReturnType<typeof setInterval>>();
    const later = (fn: () => void, ms: number) => {
      const id = setTimeout(() => {
        timers.delete(id);
        fn();
      }, ms);
      timers.add(id);
      return id;
    };
    const cancel = (id: ReturnType<typeof setTimeout> | null) => {
      if (id === null) return;
      clearTimeout(id);
      timers.delete(id);
    };

    let stage = 0;
    let moving = false;
    let hovering = false;
    let visible = true;
    let burstTl: gsap.core.Timeline | null = null;
    let next: ReturnType<typeof setTimeout> | null = null;

    const atTop = () => visible && scrollY < innerHeight * 0.35;
    const sand = (shadow: number) =>
      window.dispatchEvent(new CustomEvent("sand-name", { detail: { shadow } }));

    const freeze = (char: HTMLElement) => {
      char.style.width = `${char.offsetWidth}px`;
      char.style.textAlign = "center";
    };
    const unfreeze = (char: HTMLElement) => {
      char.style.removeProperty("width");
      char.style.removeProperty("text-align");
    };
    const clearFace = (char: HTMLElement) => {
      for (const prop of FONT_PROPS) char.style.removeProperty(prop);
    };
    const flash = (char: HTMLElement, previous: number) => {
      let face = Math.floor(Math.random() * FLASH.length);
      if (face === previous) face = (face + 1) % FLASH.length;
      clearFace(char);
      Object.assign(char.style, FLASH[face]);
      return face;
    };
    /** Dress one letter in a stage's face and resting pose. */
    const wear = (char: HTMLElement, index: number) => {
      const { face, jitter, scale, caret } = STAGES[index];
      unfreeze(char);
      clearFace(char);
      for (const prop of POSE_PROPS) char.style.removeProperty(prop);
      if (face) Object.assign(char.style, face);
      if (jitter) {
        char.style.setProperty("--sr", `${gsap.utils.random(-7, 7)}deg`);
        char.style.setProperty("--sy", `${gsap.utils.random(-0.05, 0.05)}em`);
        char.style.setProperty("--ss", `${gsap.utils.random(0.92, 1.08)}`);
      } else if (scale) char.style.setProperty("--ss", String(scale));
      if (char === last) {
        if (caret) char.dataset.caret = "on";
        else delete char.dataset.caret;
      }
    };

    const burst = (target: number, done: () => void) => {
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
      // In flight each letter keeps its box (no reflow under the others)
      // and flashes through faces on its own clock.
      const flickers = flights.map(({ char }) => {
        freeze(char);
        char.style.willChange = "translate, rotate, scale";
        let previous = -1;
        const id = setInterval(() => {
          previous = flash(char, previous);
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
        wear(flights[i].char, target);
      };
      const tl = gsap.timeline({
        onComplete: () => {
          flights.forEach(({ char }, i) => {
            land(i);
            char.style.removeProperty("will-change");
            gsap.set(char, { clearProps: "--bx,--by,--br,--bs" });
          });
          burstTl = null;
          done();
        },
      });
      burstTl = tl;
      flights.forEach((f, i) => {
        tl.to(
          f.char,
          {
            "--bx": `${f.inX}px`,
            "--by": `${f.inY}px`,
            "--br": `${f.spin}deg`,
            "--bs": 0.34,
            duration: 0.5,
            ease: "power3.in",
          },
          i * 0.022,
        );
      });
      tl.to(chars, {
        "--bs": 0.28,
        duration: 0.11,
        ease: "sine.inOut",
        yoyo: true,
        repeat: 1,
      }).call(() => triggerTectonicImpact(cx, cy, 1.5));
      const out = tl.duration();
      flights.forEach((f, i) => {
        tl.to(
          f.char,
          {
            "--bx": `${f.outX}px`,
            "--by": `${f.outY}px`,
            "--br": `${-f.spin * 0.15}deg`,
            "--bs": 1.12,
            duration: 0.28,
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
              duration: 0.7,
              ease: "elastic.out(1, 0.55)",
            },
            out + 0.28 + i * 0.03,
          )
          .call(() => land(i), undefined, out + 0.62 + i * 0.03);
      });
    };

    // A band of faces travels across the name: every letter flashes through
    // two faces a beat after its left neighbour, then settles in the new
    // one, so the eye reads one wave, not noise.
    const wave = (target: number, done: () => void) => {
      const size = parseFloat(getComputedStyle(chars[0]).fontSize) || 120;
      const lift = size * 0.07;
      const box = chars[0].getBoundingClientRect();
      triggerTectonicImpact(box.left, box.top + box.height / 2, 0.55);
      chars.forEach((char, i) => {
        later(() => {
          freeze(char);
          let previous = flash(char, -1);
          later(() => (previous = flash(char, previous)), STEP_MS);
          later(() => wear(char, target), 2 * STEP_MS);
          gsap.fromTo(
            char,
            { "--by": "0px" },
            {
              "--by": `${-lift}px`,
              duration: 0.13,
              ease: "power2.out",
              yoyo: true,
              repeat: 1,
              onComplete: () => {
                gsap.set(char, { clearProps: "--by" });
              },
            },
          );
        }, i * WAVE_GAP_MS);
      });
      later(done, chars.length * WAVE_GAP_MS + 2 * STEP_MS + 280);
    };

    const schedule = (ms: number) => {
      cancel(next);
      next = later(tick, ms);
    };

    /** Move on to the next self, by the way that self arrives. */
    const advance = () => {
      if (moving) return;
      moving = true;
      cancel(next);
      next = null;
      const target = (stage + 1) % STAGES.length;
      // The sand only knows the block: its shadow leaves with it.
      if (STAGES[stage].face === null) sand(0);
      const done = () => {
        stage = target;
        moving = false;
        if (STAGES[target].face === null) sand(1);
        schedule(STAGES[target].hold);
      };
      if (STAGES[target].enter === "burst") burst(target, done);
      else wave(target, done);
    };

    /** Put the block back at once and drop whatever was under way. */
    const reset = () => {
      for (const id of timers) clearTimeout(id);
      timers.clear();
      next = null;
      burstTl?.kill();
      burstTl = null;
      for (const id of intervals) clearInterval(id);
      intervals.clear();
      for (const char of chars) {
        gsap.killTweensOf(char);
        wear(char, 0);
        char.style.removeProperty("will-change");
        gsap.set(char, { clearProps: "--bx,--by,--br,--bs" });
      }
      if (stage !== 0 || moving) sand(1);
      stage = 0;
      moving = false;
    };

    function tick() {
      next = null;
      if (!atTop() || document.hidden) {
        // Off the top or tab hidden: the real name, and check back soon.
        if (stage !== 0 || moving) reset();
        schedule(600);
        return;
      }
      if (hovering || moving) {
        schedule(500);
        return;
      }
      advance();
    }
    schedule(FIRST_CHANGE_MS);

    let lastLetter: Element | null = null;
    const flickering = new WeakSet<HTMLElement>();
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      hovering = true;
      if (moving) return;
      const letter = (event.target as Element).closest<HTMLElement>(
        "[data-kinetic-char]",
      );
      if (!letter || letter === lastLetter || flickering.has(letter)) return;
      lastLetter = letter;
      flickering.add(letter);
      freeze(letter);
      let previous = flash(letter, -1);
      later(() => (previous = flash(letter, previous)), STEP_MS);
      later(() => {
        flickering.delete(letter);
        if (!moving) wear(letter, stage);
      }, 2 * STEP_MS);
    };
    const onLeave = () => {
      lastLetter = null;
      hovering = false;
    };
    // A click or a tap: the next self, now.
    const onTap = () => {
      if (!moving && atTop()) advance();
    };
    const onScroll = () => {
      if (!atTop() && (stage !== 0 || moving)) {
        reset();
        schedule(600);
      }
    };
    title.addEventListener("pointermove", onMove, { passive: true });
    title.addEventListener("pointerleave", onLeave);
    title.addEventListener("pointerup", onTap);
    addEventListener("scroll", onScroll, { passive: true });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(title);

    return () => {
      observer.disconnect();
      title.removeEventListener("pointermove", onMove);
      title.removeEventListener("pointerleave", onLeave);
      title.removeEventListener("pointerup", onTap);
      removeEventListener("scroll", onScroll);
      reset();
    };
  }, [titleRef, enabled]);
}
