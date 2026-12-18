"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { sandCrack, triggerTectonicImpact, wakeSand } from "../lib/tectonic";

const TREMOR_HITS = 5;

/**
 * Hero shot, ≈ 2.8 s, played right after the "Bienvenido" overture fades:
 *
 *   crane — the camera, which starts looking across the sand towards the
 *           horizon (same framing the overture faded onto, set in CSS), tilts
 *           down onto the bed while a tremor runs through it;
 *   breach — the sand splits along the title's line;
 *   name  — the letters fly in from depth as the camera pushes in;
 *   impact — shockwave, the breach seals, the interface arrives.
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

    // The breach runs along the title's line. Measure before any transform.
    const heroBox = hero.getBoundingClientRect();
    const titleBox = title.getBoundingClientRect();
    sandCrack.x = 0.5;
    sandCrack.y = (titleBox.top + titleBox.height * 0.52 - heroBox.top) / heroBox.height;
    sandCrack.open = 0;
    sandCrack.glow = 0;
    const centre = () => {
      const box = hero.getBoundingClientRect();
      return [box.left + box.width * sandCrack.x, box.top + box.height * sandCrack.y] as const;
    };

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

    // Tremor: grains jump, the frame shakes.
    tl.add(() => {
      for (let i = 0; i < TREMOR_HITS; i++)
        gsap.delayedCall(i * 0.09, () => {
          const [x, y] = centre();
          triggerTectonicImpact(
            x + (Math.random() - 0.5) * heroBox.width * 0.5,
            y + (Math.random() - 0.5) * 90,
            0.22 + Math.random() * 0.15,
          );
        });
    }, 0.3);
    tl.to(hero, { x: 3, y: -2, duration: 0.04, repeat: 9, yoyo: true, ease: "none" }, 0.3)
      .set(hero, { x: 0, y: 0 }, 0.72);

    // Breach: rips outward from the centre.
    tl.to(sandCrack, { open: 1, duration: 0.8, ease: "expo.out" }, 0.6)
      .to(sandCrack, { glow: 1, duration: 0.6, ease: "power2.out" }, 0.7);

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

    // Impact: shockwave, light surge, the breach seals into the bed.
    tl.add(() => {
      const [x, y] = centre();
      triggerTectonicImpact(x, y, 1.9);
    }, 1.75)
      .to(camera, { z: 0, duration: 0.7, ease: "expo.out" }, 1.75)
      .fromTo(title, { scale: 1.035 }, { scale: 1, duration: 0.6, ease: "expo.out" }, 1.75)
      .to(sandCrack, { glow: 1.7, duration: 0.12, ease: "power2.out" }, 1.75)
      .to(sandCrack, { glow: 0, duration: 1.1, ease: "power2.inOut" }, 1.87)
      .to(sandCrack, { open: 0, duration: 1.3, ease: "power2.inOut" }, 1.95);

    // Interface. Inline styles are cleared in the cleanup, after the phase
    // change removes the hiding CSS, so nothing blinks for a frame.
    tl.to(ui, { opacity: 1, y: 0, duration: 0.55, ease: "expo.out", stagger: 0.06 }, 1.95);

    const skip = (event: Event) => {
      if (event instanceof KeyboardEvent && ["Tab", "Shift", "Alt", "Control", "Meta"].includes(event.key))
        return;
      tl.progress(1);
      sandCrack.open = 0;
      sandCrack.glow = 0;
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
      sandCrack.open = 0;
      sandCrack.glow = 0;
      wakeSand();
    };
  }, [heroRef, run, onDone]);
}
