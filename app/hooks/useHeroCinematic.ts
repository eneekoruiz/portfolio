"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { triggerTectonicImpact, wakeSand } from "../lib/tectonic";
import {
  CRANE,
  groundFrom,
  GUST_AT,
  letterFrom,
  RISE_AT,
  RISE_SWEEP,
  addRise,
  clearRise,
} from "../lib/sand-rise";

const GUST_HITS = 7;
const SWEEP_S = RISE_SWEEP;

const sandName = (detail: {
  depth?: number;
  calm?: boolean;
  shadow?: number;
  instant?: boolean;
}) =>
  window.dispatchEvent(new CustomEvent("sand-name", { detail }));

/**
 * Hero shot, ≈ 2.9 s, played right after the "Bienvenido" overture fades:
 *
 *   crane — the camera, which starts looking across the sand towards the
 *           horizon (same framing the overture faded onto, set in CSS), tilts
 *           down onto the bed, where the name is engraved (SandField);
 *   gust  — a line of soft ripples sweeps across the sand, left to right,
 *           bending the engraving as it passes;
 *   rise  — following the wind, each letter stands up out of its mould: it
 *           unfolds from the baseline, gains depth (the extrusion grows from
 *           flush to full) and the sand slides off it, from sand colour to
 *           ink. A small ripple rings under every letter, and the engraving
 *           fills back in beneath them;
 *   ui    — the interface arrives.
 *
 * Any key, click, wheel or touch jumps to the final frame.
 */
export function useHeroCinematic(
  heroRef: RefObject<HTMLElement | null>,
  run: boolean,
  onDone: () => void,
) {
  useEffect(() => {
    const hero = heroRef.current;
    if (!run || !hero) return;
    const title = hero.querySelector<HTMLElement>("h1");
    const chars = Array.from(
      hero.querySelectorAll<HTMLElement>("h1 [data-kinetic-char]"),
    );
    const ui = hero.querySelectorAll<HTMLElement>("[data-cine-ui]");
    const camera = hero.querySelector<HTMLElement>("[data-hero-camera]");
    const ground = hero.querySelector<HTMLElement>("[data-hero-ground]");
    if (!title || chars.length === 0 || !camera || !ground) {
      onDone();
      return;
    }
    // The engraving is already there on the first frame of the crane.
    sandName({ depth: 1, calm: false, shadow: 0, instant: true });

    // Resting geometry, read before anything moves: the camera is at rest and
    // the letters are only hidden.
    const titleBox = title.getBoundingClientRect();
    const lineY = titleBox.top + titleBox.height * 0.5;
    const boxes = chars.map((char) => char.getBoundingClientRect());

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      onDone();
    };

    const tl = gsap.timeline({ onComplete: finish, onUpdate: wakeSand });
    // Same values as the CSS first frame, now owned by GSAP.
    tl.set(ground, groundFrom())
      .set(camera, { z: -60 })
      .set(ui, { opacity: 0, y: 14 })
      .set(chars, letterFrom());

    // Crane: the camera tilts down onto the sand.
    tl.to(ground, { rotationX: 0, scale: 1, duration: CRANE, ease: "power3.inOut" }, 0);

    // Gust: soft ripples sweep across the sand, just ahead of the letters.
    tl.add(() => {
      const left = titleBox.left - titleBox.width * 0.3;
      const span = titleBox.width * 1.6;
      for (let i = 0; i < GUST_HITS; i++)
        gsap.delayedCall(i * 0.07, () =>
          triggerTectonicImpact(
            left + (span * i) / (GUST_HITS - 1),
            lineY + Math.sin(i * 1.3) * 40,
            0.3,
          ),
        );
    }, GUST_AT);

    // Rise: every letter on its own clock, set by where the wind is (both
    // lines at once, left to right). A ripple rings in the sand under each.
    const RISE = RISE_AT;
    addRise(tl, chars, RISE, boxes, (_, b) =>
      triggerTectonicImpact(b.left + b.width / 2, b.bottom - b.height * 0.12, 0.26),
    );
    // The camera eases in as the name stands up; the mould fills back in.
    tl.to(camera, { z: 0, duration: 1.8, ease: "power2.out" }, RISE)
      .add(() => sandName({ shadow: 1 }), RISE + SWEEP_S * 0.4)
      .add(() => sandName({ depth: 0, calm: true }), RISE + SWEEP_S);

    // Interface. Inline styles are cleared in the cleanup, after the phase
    // change removes the hiding CSS, so nothing blinks for a frame.
    tl.to(ui, { opacity: 1, y: 0, duration: 0.55, ease: "expo.out", stagger: 0.06 }, RISE + SWEEP_S + 0.35);

    const skip = (event: Event) => {
      if (event instanceof KeyboardEvent && ["Tab", "Shift", "Alt", "Control", "Meta"].includes(event.key))
        return;
      // Jump without replaying every ripple at once.
      tl.progress(1, true);
      sandName({ depth: 0, calm: true, shadow: 1 });
      wakeSand();
      finish();
    };
    const skipEvents = ["keydown", "pointerdown", "wheel", "touchmove"] as const;
    for (const type of skipEvents) window.addEventListener(type, skip, { passive: true });

    return () => {
      for (const type of skipEvents) window.removeEventListener(type, skip);
      tl.kill();
      gsap.set([chars, ui, title, hero, camera, ground], {
        clearProps: "transform,opacity",
      });
      clearRise(chars);
      // If the shot was cut short, the engraving must not stay behind.
      sandName({ depth: 0, calm: true, shadow: 1 });
      wakeSand();
    };
  }, [heroRef, run, onDone]);
}
