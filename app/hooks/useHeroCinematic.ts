"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { triggerTectonicImpact, wakeSand } from "../lib/tectonic";

const GUST_HITS = 7;

/**
 * Hero shot, ≈ 2.8 s, played right after the "Bienvenido" overture fades:
 *
 *   crane — the camera, which starts looking across the sand towards the
 *           horizon (same framing the overture faded onto, set in CSS), tilts
 *           down onto the bed;
 *   gust  — a line of soft ripples sweeps across the sand, left to right,
 *           as if the wind carried the name in;
 *   name  — the letters fly in from depth, following the gust, as the
 *           camera pushes in; one last ripple settles under the full stop;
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
    const chars = hero.querySelectorAll<HTMLElement>("h1 [data-kinetic-char]");
    const ui = hero.querySelectorAll<HTMLElement>("[data-cine-ui]");
    const camera = hero.querySelector<HTMLElement>("[data-hero-camera]");
    const ground = hero.querySelector<HTMLElement>("[data-hero-ground]");
    if (!title || chars.length === 0 || !camera || !ground) {
      onDone();
      return;
    }

    // The gust travels along the title's line. The title block wrapper is not
    // transformed by the camera, so its box is the resting position.
    const titleBox = (hero.querySelector<HTMLElement>("[data-sand-calm]") ?? title).getBoundingClientRect();
    const lineY = titleBox.top + titleBox.height * 0.55;

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      onDone();
    };

    const tl = gsap.timeline({ onComplete: finish, onUpdate: wakeSand });
    // Same values as the CSS first frame, now owned by GSAP.
    tl.set(chars, {
      opacity: 0,
      y: 60,
      z: -900,
      rotationX: -80,
      rotationY: (i: number) => (i % 2 ? 1 : -1) * 38,
      transformOrigin: "50% 100%",
    })
      .set(camera, { rotationX: 22, z: -420, transformOrigin: "50% 60%" })
      .set(ground, { rotationX: 62, scale: 1.9, transformOrigin: "50% 55%" })
      .set(ui, { opacity: 0, y: 14 });

    // Crane: the camera tilts down onto the sand.
    tl.to(ground, { rotationX: 0, scale: 1, duration: 1.3, ease: "power3.inOut" }, 0);

    // Gust: soft ripples sweep across the sand, ahead of the letters.
    tl.add(() => {
      const left = titleBox.left - titleBox.width * 0.35;
      const span = titleBox.width * 1.7;
      for (let i = 0; i < GUST_HITS; i++)
        gsap.delayedCall(i * 0.08, () =>
          triggerTectonicImpact(
            left + (span * i) / (GUST_HITS - 1),
            lineY + Math.sin(i * 1.3) * 40,
            0.32,
          ),
        );
    }, 0.55);

    // Name: letters fly in from depth while the camera pushes in.
    tl.to(camera, { rotationX: 0, z: 70, duration: 0.85, ease: "power3.out" }, 0.95)
      .to(chars, {
        opacity: 1,
        y: 0,
        z: 0,
        rotationX: 0,
        rotationY: 0,
        duration: 0.9,
        ease: "expo.out",
        stagger: 0.05,
      }, 1.0);

    // Settle: one soft ripple under the full stop, the camera comes to rest.
    tl.add(() => {
      const box = title.getBoundingClientRect();
      triggerTectonicImpact(box.right - box.width * 0.08, box.bottom - box.height * 0.2, 0.9);
    }, 1.75)
      .to(camera, { z: 0, duration: 0.7, ease: "expo.out" }, 1.75);

    // Interface. Inline styles are cleared in the cleanup, after the phase
    // change removes the hiding CSS, so nothing blinks for a frame.
    tl.to(ui, { opacity: 1, y: 0, duration: 0.55, ease: "expo.out", stagger: 0.06 }, 1.95);

    const skip = (event: Event) => {
      if (event instanceof KeyboardEvent && ["Tab", "Shift", "Alt", "Control", "Meta"].includes(event.key))
        return;
      tl.progress(1);
      wakeSand();
    };
    const skipEvents = ["keydown", "pointerdown", "wheel", "touchmove"] as const;
    for (const type of skipEvents) window.addEventListener(type, skip, { passive: true });

    return () => {
      for (const type of skipEvents) window.removeEventListener(type, skip);
      tl.kill();
      gsap.set([chars, ui, title, hero, camera, ground], {
        clearProps: "transform,opacity",
      });
      wakeSand();
    };
  }, [heroRef, run, onDone]);
}
