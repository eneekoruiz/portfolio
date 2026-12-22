"use client";

import { useEffect, type RefObject } from "react";
import { triggerTectonicImpact } from "../lib/tectonic";
import { FACES, loadFace, type FaceId } from "../lib/name-faces";
import { isOverlayOpen } from "../lib/body-scroll-lock";
import { getHeroStage, type StagedTitle } from "../lib/sand/stage";
import gsap from "gsap";
import {
  SandMorph,
  grainStep,
  sampleLetters,
  type GrainCloud,
  type MorphMode,
} from "../lib/sand-morph";

/** Any of these means a person is there (see the software-renderer wait). */
const ENGAGE_EVENTS = ["pointermove", "pointerdown", "keydown", "wheel", "touchstart", "scroll"] as const;

interface Stage {
  face: FaceId;
  /** How long the name rests in this face before the next change. */
  hold: number;
  /** How the sand carries the name into this face. */
  enter: MorphMode;
}

/**
 * The name's three selves, a small story about who it belongs to: carved
 * in the hero's own sand (identity), then an editorial serif (design), then
 * code (engineering), and back into the sand. Each change travels its own
 * way: the wind erodes the carving into the serif, a gentle ball of sand
 * pours out as code, and a tight ball bursts back into the carving.
 */
const STAGES: Stage[] = [
  { face: "serif", hold: 6200, enter: "vortex" },
  { face: "eroded", hold: 2400, enter: "wind" },
  { face: "mono", hold: 2400, enter: "pour" },
];

const FIRST_CHANGE_MS = 2200;
/** When the ball bursts, from the start of a vortex change. */
const BURST_MS = 790;

type Rgb = [number, number, number];

function parseColor(value: string, fallback: Rgb): Rgb {
  const v = value.trim();
  const hex = /^#([\da-f]{3}|[\da-f]{6})$/i.exec(v);
  if (hex) {
    const h = hex[1].length === 3 ? hex[1].replace(/./g, "$&$&") : hex[1];
    return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as Rgb;
  }
  const rgb = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i.exec(v);
  if (rgb) return [+rgb[1], +rgb[2], +rgb[3]];
  return fallback;
}
const mix = (a: Rgb, b: Rgb, amountA: number): Rgb =>
  a.map((c, i) => Math.round(c * amountA + b[i] * (1 - amountA))) as Rgb;
const css = (c: Rgb, alpha = 1) =>
  alpha < 1 ? `rgba(${c[0]},${c[1]},${c[2]},${alpha})` : `rgb(${c[0]},${c[1]},${c[2]})`;

/**
 * Typographic metamorphosis for the hero name, made of the same sand as the
 * ground: every few seconds the letters crumble into grains and settle into
 * the name's next face (STAGES, drawn by SandMorph).
 *
 * The stone goes with them. As a letter crumbles its walls fall away from
 * the ground up; when the grains have settled into the new one, sand pours
 * down from its edge and builds them again in the new shape.
 *
 * A click or a tap moves on to the next face at once; the pointer resting
 * on the name pauses the cycle. The cycle runs only while the hero is at
 * the top of the page and the tab is visible; scrolling away puts the
 * resting face back, so the scroll shot always sees the real name.
 *
 * Between changes nothing runs: one timer, no canvas.
 */
export function useTypeMorph(
  titleRef: RefObject<HTMLElement | null>,
  enabled: boolean,
) {
  useEffect(() => {
    const title = titleRef.current;
    const host = title?.closest<HTMLElement>("#hero");
    if (!title || !host || !enabled) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const chars = Array.from(
      title.querySelectorAll<HTMLElement>("[data-letter]"),
    ).filter((c) => c.textContent?.trim());
    if (chars.length === 0) return;

    // The other faces are tiny subsets: ask for them now, well before the
    // first change, so no grain ever settles into a fallback.
    for (const face of FACES) void loadFace(face);

    const phone = innerWidth < 768;
    const cores = navigator.hardwareConcurrency || 4;
    // Grain budget: by device, then halved down if a change ran heavy (each
    // change reports what a frame cost). A software renderer (no GPU, as on
    // the machines that score PageSpeed) starts low and drops the shadows.
    const software = () => document.documentElement.dataset.renderer === "software";
    let maxGrains = cores <= 2 ? 3500 : phone ? 7000 : 16000;
    const budget = () => (software() ? Math.min(maxGrains, 2200) : maxGrains);
    const FRAME_BUDGET_MS = 12;

    let stage = 0;
    /** The face the letters wear right now, change or no change. */
    let face = 0;
    let standing: Promise<boolean> = Promise.resolve(true);
    let hovering = false;
    let visible = true;
    let morph: SandMorph | null = null;
    let next: ReturnType<typeof setTimeout> | null = null;
    let burst: ReturnType<typeof setTimeout> | null = null;
    /** The current face as grains, kept from the last change while valid. */
    let cached: { cloud: GrainCloud; key: string } | null = null;

    const atTop = () => visible && scrollY < innerHeight * 0.35;
    /**
     * The name in each face, worked out for the sand (lib/sand/stage): made
     * the first time a face appears, kept while the layout stays the same.
     */
    const staged = new Map<string, Promise<StagedTitle | null>>();
    const stand = (index: number) => {
      const stage = getHeroStage();
      if (!stage) return Promise.resolve(false);
      const key = `${STAGES[index].face}/${title.clientWidth}x${title.style.fontSize}`;
      let ready = staged.get(key);
      if (!ready) {
        ready = stage.prepare(title, chars);
        staged.set(key, ready);
      }
      return ready.then((prepared) => {
        // Only if the name still wears that face.
        if (!prepared || face !== index || getHeroStage() !== stage) return false;
        stage.use(prepared);
        return true;
      });
    };
    /** Walls up or down, letter by letter. */
    const walls = (char: HTMLElement, to: 0 | 1, seconds: number) => {
      const stage = getHeroStage();
      const letter = stage?.letters.find(({ el }) => el === char);
      if (!stage || !letter) return;
      gsap.to(letter, {
        walls: to,
        duration: seconds,
        ease: to ? "power2.inOut" : "power2.out",
        overwrite: true,
        onUpdate: () => stage.wake(60),
      });
      if (to) {
        stage.look.pour = 1;
        gsap.to(stage.look, { pour: 0, duration: 0.8, delay: seconds * 0.6, overwrite: true });
      }
    };
    const setFace = (index: number) => {
      face = index;
      const id = STAGES[index].face;
      if (id === STAGES[0].face) delete title.dataset.face;
      else title.dataset.face = id;
    };
    const hide = (char: HTMLElement) => {
      char.dataset.morph = "hidden";
      walls(char, 0, 0.22);
    };
    const show = (char: HTMLElement) => {
      delete char.dataset.morph;
      const round = face;
      void standing.then(() => {
        if (face === round && !char.dataset.morph) walls(char, 1, 0.55);
      });
    };
    // The grains wear the letters' colours: the ink, a little of the sand
    // in it, and the extrusion's side colour for the shadow under each one.
    const colors = () => {
      const dark = document.documentElement.classList.contains("dark");
      const root = getComputedStyle(document.documentElement);
      const page = parseColor(root.getPropertyValue("--page"), dark ? [11, 13, 16] : [242, 239, 232]);
      const ink = parseColor(getComputedStyle(chars[0]).color, dark ? [236, 232, 223] : [17, 19, 23]);
      const sandTint = mix(page, dark ? [135, 144, 163] : [168, 147, 106], 0.62);
      const side = dark ? mix(ink, page, 0.38) : mix(ink, [0, 0, 0], 0.55);
      return {
        ink: css(ink),
        light: css(mix(ink, sandTint, 0.7)),
        dark: css(mix(ink, side, 0.75)),
        shadow: css(side, dark ? 0.85 : 0.35),
      };
    };
    const layoutKey = () => {
      const box = title.getBoundingClientRect();
      const origin = host.getBoundingClientRect();
      return [stage, budget(), box.left - origin.left, box.top - origin.top, box.width, box.height]
        .map(Math.round)
        .join(",");
    };

    const schedule = (ms: number) => {
      if (next) clearTimeout(next);
      next = setTimeout(tick, ms);
    };

    /** Move on to the next face, by the way the sand carries it. */
    const advance = () => {
      if (morph) return;
      if (next) clearTimeout(next);
      next = null;
      const target = (stage + 1) % STAGES.length;
      const mode = STAGES[target].enter;
      const step = grainStep(chars, budget());
      const origin = host.getBoundingClientRect();
      const source =
        cached && cached.key === layoutKey()
          ? cached.cloud
          : sampleLetters(chars, step, origin.left, origin.top);
      const size = parseFloat(getComputedStyle(chars[0]).fontSize) || 120;
      const finish = () => {
        stage = target;
        delete title.dataset.morphing;
        schedule(STAGES[target].hold);
      };
      title.dataset.morphing = "";
      try {
        morph = new SandMorph({
          mode,
          host,
          chars,
          source,
          step,
          size,
          colors: colors(),
          shadow: !software(),
          maxDpr: software() ? 1 : 2,
          swap: () => {
            setFace(target);
            standing = stand(target);
          },
          sampleTarget: () => {
            const box = host.getBoundingClientRect();
            return sampleLetters(chars, step, box.left, box.top);
          },
          hide,
          show,
          ripple: (x, y, strength) => triggerTectonicImpact(x, y, strength),
          done: (cloud) => {
            const heavy = (morph?.cost ?? 0) > FRAME_BUDGET_MS;
            morph = null;
            finish();
            if (heavy && maxGrains > 1500) {
              // Too slow for this device: fewer grains next time, resampled.
              maxGrains = Math.max(1500, Math.round(maxGrains * 0.6));
              cached = null;
            } else {
              cached = { cloud, key: layoutKey() };
            }
          },
        });
      } catch {
        // No 2D canvas: change face without the sand.
        morph = null;
        setFace(target);
        standing = stand(target);
        for (const char of chars) show(char);
        finish();
        return;
      }
      // The ball bursts on the sand.
      if (mode === "vortex") {
        const box = title.getBoundingClientRect();
        burst = setTimeout(() => {
          burst = null;
          if (morph)
            triggerTectonicImpact(box.left + box.width / 2, box.top + box.height / 2, 1.8);
        }, BURST_MS);
      }
    };

    /** Put the resting face back at once and drop whatever was under way. */
    const reset = () => {
      if (next) clearTimeout(next);
      if (burst) clearTimeout(burst);
      next = burst = null;
      const changed = stage !== 0 || morph !== null;
      morph?.cancel();
      morph = null;
      delete title.dataset.morphing;
      setFace(0);
      stage = 0;
      cached = null;
      if (changed) {
        standing = stand(0);
        for (const char of chars) show(char);
      }
    };

    function tick() {
      next = null;
      if (software() && !engaged) {
        // No GPU (old machines, VMs, the PageSpeed lab): every grain is drawn
        // by the CPU, so the cycle waits for a sign of a person first.
        schedule(800);
        return;
      }
      if (!atTop() || document.hidden) {
        // Off the top or tab hidden: the real name, and check back soon.
        if (stage !== 0 || morph) reset();
        schedule(600);
        return;
      }
      if (hovering || morph || isOverlayOpen()) {
        // A menu or dialog over the hero: wait, the name keeps its face.
        schedule(500);
        return;
      }
      advance();
    }
    schedule(FIRST_CHANGE_MS);

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "touch") hovering = true;
    };
    const onLeave = () => {
      hovering = false;
    };
    // A click or a tap: the next face, now.
    const onTap = () => {
      if (!morph && atTop()) advance();
    };
    const onScroll = () => {
      if (!atTop() && (stage !== 0 || morph)) {
        reset();
        schedule(600);
      }
    };
    let engaged = false;
    const engage = () => {
      engaged = true;
      for (const type of ENGAGE_EVENTS) removeEventListener(type, engage);
    };
    for (const type of ENGAGE_EVENTS) addEventListener(type, engage, { passive: true, once: true });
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
      for (const type of ENGAGE_EVENTS) removeEventListener(type, engage);
      title.removeEventListener("pointermove", onMove);
      title.removeEventListener("pointerleave", onLeave);
      title.removeEventListener("pointerup", onTap);
      removeEventListener("scroll", onScroll);
      reset();
    };
  }, [titleRef, enabled]);
}
